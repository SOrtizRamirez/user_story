import { Router } from "express";
import { ClientController } from "../controllers/clients.controllers.js";
import { verifyJWT } from "../middlewares/verifyJWT.js";
import { verifyRole } from "../middlewares/verifyRole.js";

const router = Router();

router.get("/", verifyJWT, verifyRole(["admin"]), ClientController.getAll);
router.get("/:id", verifyJWT, verifyRole(["admin"]), ClientController.getById);
router.post("/", verifyJWT, verifyRole(["admin"]), ClientController.create);
router.patch("/:id", verifyJWT, verifyRole(["admin"]), ClientController.update);
router.delete("/:id", verifyJWT, verifyRole(["admin"]), ClientController.delete);

export default router;
