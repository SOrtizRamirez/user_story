import { Router } from "express";
import { AuthController } from "../controllers/auth.controller.js";
import { verifyJWT } from "../middlewares/verifyJWT.js";
import { verifyRole } from "../middlewares/verifyRole.js";

const router = Router();

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.post("/refresh", AuthController.refresh);
router.get("/admin", verifyJWT, verifyRole(["admin"]), (req, res) => {
    res.json({ msg: "Bienvenido, Admin" });
});

router.get("/vendedor", verifyJWT, verifyRole(["vendedor"]), (req, res) => {
    res.json({ msg: "Bienvenido, Vendedor" });
});

export default router;
