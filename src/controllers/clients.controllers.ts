import { Request, Response } from "express";
import { ClientService } from "../services/clients.services.js";

export class ClientController {
    static async getAll(req: Request, res: Response) {
        const clients = await ClientService.getAll();
        res.json(clients);
    }

    static async getById(req: Request, res: Response) {
        try {
            const client = await ClientService.getById(Number(req.params.id));
            if (!client) return res.status(404).json({ error: "Cliente no encontrado" });
            res.json(client);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async create(req: Request, res: Response) {
        try {
            const newClient = await ClientService.create(req.body);
            res.status(201).json(newClient);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const updated = await ClientService.update(Number(req.params.id), req.body);
            res.json(updated);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const result = await ClientService.delete(Number(req.params.id));
            res.json(result);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
