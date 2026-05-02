import type { Request, Response } from "express";
import { AppDataSource } from "../config/database.js";
import { User } from "../models/userModel.js";
import bcrypt from "bcrypt";

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const userRepository = AppDataSource.getRepository(User);
    const [users, total] = await userRepository.findAndCount({
      skip: skip,
      take: limit,
      order: { id: "DESC" },
    });

    const totalPages = Math.ceil(total / limit);

    res.render("users/index", {
      users,
      user: req.session.user,
      currentPage: page,
      totalPages: totalPages,
    });
  } catch (error) {
    res.status(500).send("Error fetching users");
  }
};

export const createUserForm = (req: Request, res: Response) => {
  res.render("users/create", { user: req.session.user });
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    const userRepository = AppDataSource.getRepository(User);
    const user = new User();
    user.name = name;
    user.email = email;
    user.password = await bcrypt.hash(password, 10);
    user.role = role;
    await userRepository.save(user);
    res.redirect("/users");
  } catch (error) {
    res.status(500).send("Error creating user");
  }
};

export const editUserForm = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userRepository = AppDataSource.getRepository(User);
    const targetUser = await userRepository.findOneBy({
      id: parseInt(id! as string),
    });

    if (!targetUser) return res.status(404).send("User not found");

    res.render("users/edit", {
      user: req.session.user,
      targetUser,
    });
  } catch (error) {
    res.status(500).send("Error loading edit form");
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, role, password } = req.body;
    const userRepository = AppDataSource.getRepository(User);
    const user = await userRepository.findOneBy({
      id: parseInt(id! as string),
    });

    if (!user) return res.status(404).send("User not found");

    user.name = name;
    user.email = email;
    user.role = role;

    if (password && password.trim() !== "") {
      user.password = await bcrypt.hash(password, 10);
    }

    await userRepository.save(user);
    res.redirect("/users");
  } catch (error) {
    res.status(500).send("Error updating user");
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userRepository = AppDataSource.getRepository(User);
    await userRepository.delete(id!);
    res.redirect("/users");
  } catch (error) {
    res.status(500).send("Error deleting user");
  }
};
