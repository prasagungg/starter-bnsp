import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Member {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar" })
    name!: string;

    @Column({ type: "varchar", unique: true })
    member_code!: string;

    @Column({ type: "text", nullable: true })
    address!: string;

    @Column({ type: "varchar", nullable: true })
    phone!: string;
}
