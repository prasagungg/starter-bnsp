import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Book {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar" })
    title!: string;

    @Column({ type: "text" })
    desc!: string;

    @Column({ type: "varchar", nullable: true })
    image!: string;

    @Column({ type: "varchar", unique: true })
    code!: string;

    @Column({ type: "int", default: 0 })
    stock!: number;
}
