import type { MigrationInterface, QueryRunner } from "typeorm";
import bcrypt from "bcrypt";

export class SeedAdmin1714650000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const passwordHash = await bcrypt.hash("admin123", 10);
    await queryRunner.query(
      `INSERT INTO user (name, email, password, role) VALUES ('Admin Ganteng', 'adminganteng@yopmail.com', '${passwordHash}', 'admin')`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM user WHERE email = 'adminganteng@yopmail.com'`,
    );
  }
}
