// src/models/product.model.ts
import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../dbconfig/db.connection.js";
import { User } from "./users.models.js";
import type {ProductAttributes} from '../interfaces/products.interface.js';


type ProductCreationAttributes = Optional<ProductAttributes, "id" | "created_at">;
export class Product extends Model<ProductAttributes, ProductCreationAttributes>
    implements ProductAttributes {
    public id!: number;
    public code!: string;
    public name!: string;
    public description?: string;
    public price!: number;
    public stock!: number;
    public created_by?: number;
    public readonly created_at!: Date;
}

Product.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        code: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true,
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        stock: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        created_by: {
            type: DataTypes.INTEGER,
            references: { model: "users", key: "id" },
        },
        created_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        modelName: "Product",
        tableName: "products",
        timestamps: false,
    }
);

Product.belongsTo(User, { foreignKey: "created_by" });
User.hasMany(Product, { foreignKey: "created_by" });
