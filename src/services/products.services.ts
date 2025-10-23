import { Product } from "../models/products.models.js";

export class ProductService {
    static async getAll() {
        return Product.findAll();
    }

    static async getById(id: number) {
        return Product.findByPk(id);
    }

    static async create(data: any) {
        const existing = await Product.findOne({ where: { code: data.code } });
        if (existing) throw new Error("El código de producto ya existe");
        return Product.create(data);
    }

    static async update(id: number, data: any) {
        const product = await Product.findByPk(id);
        if (!product) throw new Error("Producto no encontrado");
        await product.update(data);
        return product;
    }

    static async delete(id: number) {
        const product = await Product.findByPk(id);
        if (!product) throw new Error("Producto no encontrado");
        await product.destroy();
        return { message: "Producto eliminado correctamente" };
    }
}
