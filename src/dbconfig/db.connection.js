import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();
export const sequelize = new Sequelize(process.env.DB_NAME || "user_story_db", process.env.DB_USER || "sharon", process.env.DB_PASSWORD, {
    host: process.env.DB_HOST || "localhost",
    dialect: "postgres",
    port: Number(process.env.DB_PORT) || 5432,
    logging: false,
});
export const initDB = async () => {
    try {
        await sequelize.authenticate({});
        console.log("Conectado a PostgresSQL database");
    }
    catch (error) {
        console.log('Error al conectar');
    }
};
//# sourceMappingURL=db.connection.js.map