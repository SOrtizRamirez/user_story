// src/models/product.model.ts
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../dbconfig/db.connection.js";
import { User } from "./users.models.js";
export class Product extends Model {
    id;
    code;
    name;
    description;
    price;
    stock;
    created_by;
    created_at;
}
Product.init({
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
}, {
    sequelize,
    modelName: "Product",
    tableName: "products",
    timestamps: false,
});
Product.belongsTo(User, { foreignKey: "created_by" });
User.hasMany(Product, { foreignKey: "created_by" });
//# sourceMappingURL=products.models.js.map