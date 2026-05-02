import type { Request, Response } from "express";
import { AppDataSource } from "../config/database.js";
import { Transaction, TransactionStatus } from "../models/transactionModel.js";
import { Member } from "../models/memberModel.js";
import { Book } from "../models/bookModel.js";

export const getAllTransactions = async (req: Request, res: Response) => {
  try {
    const transactionRepository = AppDataSource.getRepository(Transaction);
    const transactions = await transactionRepository.find({
      relations: ["member", "book"],
      order: { id: "DESC" },
    });
    res.render("transactions/index", {
      transactions,
      user: req.session.user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching transactions");
  }
};

export const createBorrowForm = async (req: Request, res: Response) => {
  try {
    const memberRepository = AppDataSource.getRepository(Member);
    const bookRepository = AppDataSource.getRepository(Book);

    const members = await memberRepository.find();
    const books = await bookRepository.find();

    res.render("transactions/borrow", {
      user: req.session.user,
      members,
      books,
    });
  } catch (error) {
    res.status(500).send("Error loading borrow form");
  }
};

export const processBorrow = async (req: Request, res: Response) => {
  try {
    const { memberId, bookId, return_deadline } = req.body;
    const transactionRepository = AppDataSource.getRepository(Transaction);
    const bookRepository = AppDataSource.getRepository(Book);
    const memberRepository = AppDataSource.getRepository(Member);

    const book = await bookRepository.findOneBy({ id: parseInt(bookId) });
    const member = await memberRepository.findOneBy({ id: parseInt(memberId) });

    if (!book || book.stock <= 0) {
      return res.status(400).send("Book out of stock");
    }

    if (!member) return res.status(404).send("Member not found");

    const transaction = new Transaction();
    transaction.member = member;
    transaction.book = book;
    transaction.borrow_date = new Date();
    transaction.return_deadline = new Date(return_deadline);
    transaction.status = TransactionStatus.BORROWED;

    book.stock -= 1;

    await AppDataSource.manager.transaction(
      async (transactionalEntityManager) => {
        await transactionalEntityManager.save(transaction);
        await transactionalEntityManager.save(book);
      },
    );

    res.redirect("/transactions");
  } catch (error) {
    res.status(500).send("Error processing borrow");
  }
};

export const processReturn = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const transactionRepository = AppDataSource.getRepository(Transaction);

    const transaction = await transactionRepository.findOne({
      where: { id: parseInt(id! as string) },
      relations: ["book"],
    });

    if (!transaction || transaction.status === TransactionStatus.RETURNED) {
      return res.status(400).send("Transaction not found or already returned");
    }

    transaction.status = TransactionStatus.RETURNED;
    transaction.return_actual_date = new Date();

    const book = transaction.book;
    book.stock += 1;

    await AppDataSource.manager.transaction(
      async (transactionalEntityManager) => {
        await transactionalEntityManager.save(transaction);
        await transactionalEntityManager.save(book);
      },
    );

    res.redirect("/transactions");
  } catch (error) {
    res.status(500).send("Error processing return");
  }
};
