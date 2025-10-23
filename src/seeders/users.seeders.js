import { User } from "../models/users.models.js";
import bcrypt from "bcrypt";
export const seedUsers = async () => {
    try {
        const existingAdmin = await User.findOne({ where: { email: "admin@example.com" } });
        if (existingAdmin) {
            console.log("⚠️ El usuario admin ya existe, se omite la creación.");
            return;
        }
        const hashedPassword = await bcrypt.hash("admin123", 10);
        await User.create({
            name: "Administrador",
            email: "admin@example.com",
            password: hashedPassword,
            role: "admin"
        });
        console.log("✅ Usuario admin creado correctamente.");
    }
    catch (error) {
        console.error("❌ Error en seedUsers:", error);
    }
};
//# sourceMappingURL=users.seeders.js.map