import { connectAndSync, sequelize } from "../dbconfig/db.connection.js";
import { seedUsers } from "./users.seeders.js";
import { seedProducts } from "./products.seeders.js";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const loadModels = async () => {
    const usersPath = path.resolve(__dirname, "../models/users.models.js");
    const productsPath = path.resolve(__dirname, "../models/products.models.js");
    await import(usersPath);
    await import(productsPath);
    console.log("✅ Modelos cargados manualmente:", Object.keys(sequelize.models));
};
const runSeeders = async () => {
    try {
        await loadModels();
        await connectAndSync();
        console.log("🔍 Modelos registrados después del sync:", Object.keys(sequelize.models));
        await seedUsers();
        await seedProducts();
        console.log("🌱 Seeders ejecutados exitosamente.");
    }
    catch (error) {
        console.error("❌ Error ejecutando seeders:", error);
    }
    finally {
        await sequelize.close();
        console.log("🔌 Conexión cerrada.");
    }
};
runSeeders();
//# sourceMappingURL=seeders.index.js.map