import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize(
    process.env.DB_NAME!,
    process.env.DB_USER!,
    process.env.DB_PASSWORD!,
    {
        host: process.env.DB_HOST!,
        dialect: "postgres",
        logging: false,
    }
);

export async function connectAndSync() {
    try {
        await sequelize.authenticate();
        console.log("✅ Conexión establecida con PostgreSQL");
        await sequelize.sync({ alter: true });
        console.log("✅ Modelos sincronizados");
    } catch (error) {
        console.error("❌ Error al conectar o sincronizar:", error);
    }
}

}
