import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/users.models.js";

export class AuthService {
    static async register(name: string, email: string, password: string, role: string) {
        const userExists = await User.findOne({ where: { email } });
        if (userExists) throw new Error("El usuario ya existe");

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({ name, email, password: hashedPassword, role });
        return newUser;
    }

    static async login(email: string, password: string) {
        const user = await User.findOne({ where: { email } });
        if (!user) throw new Error("Usuario no encontrado");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new Error("Contraseña incorrecta");

        const accessToken = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET!,
            { expiresIn: "15m" }
        );

        const refreshToken = jwt.sign(
            { id: user.id },
            process.env.JWT_REFRESH_SECRET!,
            { expiresIn: "7d" }
        );

        return { user, accessToken, refreshToken };
    }

    static async refreshToken(oldToken: string) {
        try {
            const decoded: any = jwt.verify(oldToken, process.env.JWT_REFRESH_SECRET!);
            const user = await User.findByPk(decoded.id);
            if (!user) throw new Error("Usuario no encontrado");

            const newAccessToken = jwt.sign(
                { id: user.id, role: user.role },
                process.env.JWT_SECRET!,
                { expiresIn: "15m" }
            );

            return { accessToken: newAccessToken };
        } catch (error) {
            throw new Error("Token inválido o expirado");
        }
    }
}
