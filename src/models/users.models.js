import { DataTypes, Model } from "sequelize";
import { sequelize } from "../dbconfig/db.connection.js";
export class User extends Model {
    id;
    name;
    email;
    password;
    role;
}
User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING(120),
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    role: {
        type: DataTypes.STRING(50),
        defaultValue: "user",
    }
}, {
    sequelize,
    modelName: "User",
    tableName: "users",
    timestamps: false,
});
//# sourceMappingURL=users.models.js.map