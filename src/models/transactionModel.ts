import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Member } from "./memberModel.js";
import { Book } from "./bookModel.js";

export enum TransactionStatus {
    BORROWED = "borrowed",
    RETURNED = "returned"
}

@Entity()
export class Transaction {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Member)
    member!: Member;

    @ManyToOne(() => Book)
    book!: Book;

    @Column({ type: "date" })
    borrow_date!: Date;

    @Column({ type: "date" })
    return_deadline!: Date;

    @Column({ type: "date", nullable: true })
    return_actual_date!: Date | null;

    @Column({
        type: "enum",
        enum: TransactionStatus,
        default: TransactionStatus.BORROWED
    })
    status!: TransactionStatus;
}
