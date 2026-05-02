import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../models/userModel.js";
import { Book } from "../models/bookModel.js";
import { Transaction } from "../models/transactionModel.js";
import { Member } from "../models/memberModel.js";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
    type: "mysql",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "3306"),
    username: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "starter_bnsp",
    synchronize: true,
    logging: true,
    entities: [User, Book, Transaction, Member],
    subscribers: [],
    migrations: ["src/migrations/*.ts"],
});
