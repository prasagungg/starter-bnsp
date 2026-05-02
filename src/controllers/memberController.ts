import type { Request, Response } from "express";
import { AppDataSource } from "../config/database.js";
import { Member } from "../models/memberModel.js";

export const getAllMembers = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const memberRepository = AppDataSource.getRepository(Member);
    const [members, total] = await memberRepository.findAndCount({
      skip: skip,
      take: limit,
      order: { id: "DESC" },
    });

    const totalPages = Math.ceil(total / limit);

    res.render("members/index", {
      members,
      user: req.session.user,
      currentPage: page,
      totalPages: totalPages,
    });
  } catch (error) {
    res.status(500).send("Error fetching members");
  }
};

export const createMemberForm = (req: Request, res: Response) => {
  res.render("members/create", { user: req.session.user });
};

export const createMember = async (req: Request, res: Response) => {
  try {
    const { name, address, phone } = req.body;
    const memberRepository = AppDataSource.getRepository(Member);

    // Auto Code: MEM-XXXXX
    const count = await memberRepository.count();
    const nextId = count + 1;
    const member_code = "MEM-" + nextId.toString().padStart(5, "0");

    const member = new Member();
    member.name = name;
    member.address = address;
    member.phone = phone;
    member.member_code = member_code;

    await memberRepository.save(member);
    res.redirect("/members");
  } catch (error) {
    res.status(500).send("Error creating member");
  }
};

export const editMemberForm = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const memberRepository = AppDataSource.getRepository(Member);
    const member = await memberRepository.findOneBy({
      id: parseInt(id! as string),
    });

    if (!member) return res.status(404).send("Member not found");

    res.render("members/edit", {
      user: req.session.user,
      member,
    });
  } catch (error) {
    res.status(500).send("Error loading edit form");
  }
};

export const updateMember = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, address, phone } = req.body;
    const memberRepository = AppDataSource.getRepository(Member);
    const member = await memberRepository.findOneBy({
      id: parseInt(id! as string),
    });

    if (!member) return res.status(404).send("Member not found");

    member.name = name;
    member.address = address;
    member.phone = phone;

    await memberRepository.save(member);
    res.redirect("/members");
  } catch (error) {
    res.status(500).send("Error updating member");
  }
};

export const deleteMember = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const memberRepository = AppDataSource.getRepository(Member);
    await memberRepository.delete(id!);
    res.redirect("/members");
  } catch (error) {
    res.status(500).send("Error deleting member");
  }
};
