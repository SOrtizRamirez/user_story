// src/seeders/index.ts
import { sequelize } from "../dbconfig/db.connection.js";
import { seedUsers } from "./users.seeders.js";
import { seedProducts } from "./products.seeders.js";
import "../models/users.models.js";
import "../models/products.models.js";
const runSeeders = async () => {
    try {
        await sequelize.authenticate();
        console.log("🚀 Conexión establecida correctamente.");
        // ejecuta seeders en orden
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