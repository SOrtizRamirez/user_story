import { DataTypes, Model } from "sequelize";
import { sequelize } from "../dbconfig/db.connection.js";
import { User } from "./users.models.js";
import type { ClientAttributes } from "../interfaces/clients.interface.js";


export class Client extends Model<ClientAttributes>
    implements ClientAttributes {
    public id!: number;
    public full_name!: string;
    public email?: string;
    public phone?: string;
    public address?: string;
    public user_id?: number;
    public readonly created_at!: Date;
}

Client.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        full_name: {
            type: DataTypes.STRING(150),
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING(120),
        },
        phone: {
            type: DataTypes.STRING(20),
        },
        address: {
            type: DataTypes.TEXT,
        },
        user_id: {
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
        modelName: "Client",
        tableName: "clients",
        timestamps: false,
    }
);

Client.belongsTo(User, { foreignKey: "user_id" });
User.hasMany(Client, { foreignKey: "user_id" });
