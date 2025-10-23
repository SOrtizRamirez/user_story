import { Model, type Optional } from "sequelize";
import type { ProductAttributes } from '../interfaces/products.interface.js';
type ProductCreationAttributes = Optional<ProductAttributes, "id" | "created_at">;
export declare class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
    id: number;
    code: string;
    name: string;
    description?: string;
    price: number;
    stock: number;
    created_by?: number;
    readonly created_at: Date;
}
export {};
//# sourceMappingURL=products.models.d.ts.map