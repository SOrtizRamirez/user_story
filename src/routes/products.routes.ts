import { Router } from "express";
import { ProductController } from "../controllers/products.controllers.js";
import { verifyJWT } from "../middlewares/verifyJWT.js";
import { verifyRole } from "../middlewares/verifyRole.js";

const router = Router();

router.get("/", verifyJWT, ProductController.getAll);
router.get("/:id", verifyJWT, ProductController.getById);
router.post("/", verifyJWT, verifyRole(["admin"]), ProductController.create);
router.patch("/:id", verifyJWT, verifyRole(["admin"]), ProductController.update);
router.delete("/:id", verifyJWT, verifyRole(["admin"]), ProductController.delete);

export default router;
