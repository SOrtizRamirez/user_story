import { Request, Response } from "express";
import { ProductService } from "../services/products.services.js";

export class ProductController {
    static async getAll(req: Request, res: Response) {
        const products = await ProductService.getAll();
        res.json(products);
    }

    static async getById(req: Request, res: Response) {
        try {
            const product = await ProductService.getById(Number(req.params.id));
            if (!product) return res.status(404).json({ error: "Producto no encontrado" });
            res.json(product);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async create(req: Request, res: Response) {
        try {
            const newProduct = await ProductService.create(req.body);
            res.status(201).json(newProduct);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const updated = await ProductService.update(Number(req.params.id), req.body);
            res.json(updated);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const result = await ProductService.delete(Number(req.params.id));
            res.json(result);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
