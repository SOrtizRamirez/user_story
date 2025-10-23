import express from "express";
import dotenv from "dotenv";
import {connectAndSync} from "./dbconfig/db.connection.js";
import authRoutes from "./routes/auth.routes.js";
import clientRoutes from "./routes/clients.routes.js";
import productsRoutes from "./routes/products.routes.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use(authRoutes);
app.use(clientRoutes);
app.use(productsRoutes);
const port = process.env.PORT || 5433;
(async () => {
    try {
        await connectAndSync();
        app.listen(port, () => {
            console.log(`🚀 Servidor iniciado en http://localhost:${port}`);
        });
    } catch (error) {
        console.log('Error al conectar');
    }
})();