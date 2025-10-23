import { Request, Response } from "express";
import { AuthService } from "../services/auth.services.js";

export class AuthController {
    static async register(req: Request, res: Response) {
        try {
            const { name, email, password, role } = req.body;
            const user = await AuthService.register(name, email, password, role);
            res.status(201).json({ message: "Usuario registrado", user });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const data = await AuthService.login(email, password);
            res.status(200).json(data);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async refresh(req: Request, res: Response) {
        try {
            const { token } = req.body;
            const newToken = await AuthService.refreshToken(token);
            res.status(200).json(newToken);
        } catch (error: any) {
            res.status(401).json({ error: error.message });
        }
    }
}
