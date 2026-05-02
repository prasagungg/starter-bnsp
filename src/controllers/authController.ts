import type { Request, Response } from "express";
import { AppDataSource } from "../config/database.js";
import { User } from "../models/userModel.js";
import bcrypt from "bcrypt";

declare module "express-session" {
  interface SessionData {
    user: { id: number; name: string; email: string; role: string };
  }
}

export const loginForm = (req: Request, res: Response) => {
  res.render("auth/login");
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const userRepository = AppDataSource.getRepository(User);

  try {
    const user = await userRepository.findOneBy({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      req.session.user = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      };
      res.redirect("/dashboard");
    } else {
      res.status(401).send("Invalid credentials");
    }
  } catch (error) {
    res.status(500).send("Error logging in");
  }
};

export const logout = (req: Request, res: Response) => {
  req.session.destroy(() => {
    res.redirect("/auth/login");
  });
};
