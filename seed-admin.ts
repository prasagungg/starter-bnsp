import { AppDataSource } from "./src/config/database.js";
import { User, UserRole } from "./src/models/userModel.js";
import bcrypt from "bcrypt";

const seed = async () => {
  try {
    await AppDataSource.initialize();
    const userRepository = AppDataSource.getRepository(User);

    const existingAdmin = await userRepository.findOneBy({
      email: "adminganteng@yopmail.com",
    });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash("admin123", 10);
      const admin = new User();
      admin.name = "Admin Ganteng";
      admin.email = "adminganteng@yopmail.com";
      admin.password = passwordHash;
      admin.role = UserRole.ADMIN;

      await userRepository.save(admin);
      console.log("Admin account created successfully!");
    } else {
      console.log("Admin account already exists.");
    }
    process.exit(0);
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
};

seed();
