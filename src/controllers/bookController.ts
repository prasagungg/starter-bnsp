import type { Request, Response } from "express";
import { AppDataSource } from "../config/database.js";
import { Book } from "../models/bookModel.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getAllBooks = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = 6; // 6 books per page (2 rows of 3)
    const skip = (page - 1) * limit;

    const bookRepository = AppDataSource.getRepository(Book);
    const [books, total] = await bookRepository.findAndCount({
      skip: skip,
      take: limit,
      order: { id: "DESC" },
    });

    const totalPages = Math.ceil(total / limit);

    res.render("books/index", {
      books,
      user: req.session.user,
      currentPage: page,
      totalPages: totalPages,
    });
  } catch (error) {
    res.status(500).send("Error fetching books");
  }
};

export const createBookForm = (req: Request, res: Response) => {
  res.render("books/create", { user: req.session.user });
};

export const createBook = async (req: Request, res: Response) => {
  try {
    const { title, desc, stock } = req.body;
    const bookRepository = AppDataSource.getRepository(Book);

    const count = await bookRepository.count();
    const nextId = count + 1;
    const autoCode = "BOK-" + nextId.toString().padStart(5, "0");

    const book = new Book();
    book.title = title;
    book.desc = desc;
    book.code = autoCode;
    book.stock = parseInt(stock);

    if (req.file) {
      book.image = "/uploads/" + req.file.filename;
    }

    await bookRepository.save(book);
    res.redirect("/books");
  } catch (error) {
    res.status(500).send("Error creating book");
  }
};

export const editBookForm = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const bookRepository = AppDataSource.getRepository(Book);
    const book = await bookRepository.findOneBy({
      id: parseInt(id! as string),
    });

    if (!book) return res.status(404).send("Book not found");

    res.render("books/edit", {
      user: req.session.user,
      book,
    });
  } catch (error) {
    res.status(500).send("Error loading edit form");
  }
};

export const updateBook = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, desc, stock } = req.body;
    const bookRepository = AppDataSource.getRepository(Book);
    const book = await bookRepository.findOneBy({
      id: parseInt(id! as string),
    });

    if (!book) return res.status(404).send("Book not found");

    book.title = title;
    book.desc = desc;
    book.stock = parseInt(stock);

    if (req.file) {
      if (book.image) {
        const oldImagePath = path.join(__dirname, "../public", book.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      book.image = "/uploads/" + req.file.filename;
    }

    await bookRepository.save(book);
    res.redirect("/books");
  } catch (error) {
    res.status(500).send("Error updating book");
  }
};

export const deleteBook = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const bookRepository = AppDataSource.getRepository(Book);
    const book = await bookRepository.findOneBy({
      id: parseInt(id! as string),
    });

    if (book && book.image) {
      const imagePath = path.join(__dirname, "../public", book.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await bookRepository.delete(id!);
    res.redirect("/books");
  } catch (error) {
    res.status(500).send("Error deleting book");
  }
};
