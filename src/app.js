import express from "express";
import { initDB } from "./dbconfig/db.connection.js";
const app = express();
app.use(express.json());
(async () => {
    try {
        await initDB();
        app.listen(3000, () => {
            console.log(`🚀 Servidor iniciado en http://localhost:${3000}`);
        });
    }
    catch (error) {
        console.log('Error al conectar');
    }
})();
//# sourceMappingURL=app.js.map