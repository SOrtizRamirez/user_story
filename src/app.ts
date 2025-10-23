import express from "express";
import dotenv from "dotenv";
import {connectAndSync} from "./dbconfig/db.connection.js";

dotenv.config();
const app = express();
app.use(express.json());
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