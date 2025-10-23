// src/seeders/product.seeder.ts
import { Product } from "../models/products.models.js";
export const seedProducts = async () => {
    try {
        const existingProducts = await Product.count();
        if (existingProducts > 0) {
            console.log("⚠️ Productos ya existen, se omite la creación.");
            return;
        }
        await Product.bulkCreate([
            {
                code: "P001",
                name: "Laptop Lenovo",
                description: "Laptop profesional de alto rendimiento",
                price: 2500000,
                stock: 15,
                created_by: 1 // ID del admin
            },
            {
                code: "P002",
                name: "Mouse Logitech",
                description: "Mouse inalámbrico ergonómico",
                price: 120000,
                stock: 30,
                created_by: 1
            },
            {
                code: "P003",
                name: "Teclado Mecánico",
                description: "Teclado RGB para programadores",
                price: 350000,
                stock: 20,
                created_by: 1
            }
        ]);
        console.log("✅ Productos de ejemplo insertados correctamente.");
    }
    catch (error) {
        console.error("❌ Error en seedProducts:", error);
    }
};
//# sourceMappingURL=products.seeders.js.map