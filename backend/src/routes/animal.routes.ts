import { Router } from "express";
import { getAnimalPassport, createAnimal } from "../controllers/animal.controller";
import { authenticateToken, requireRole } from "../middlewares/auth.middleware";

const router = Router();

router.get("/passport/:animalId", getAnimalPassport);
router.post("/create", authenticateToken, requireRole(["FARMER", "ADMIN"]), createAnimal);

export default router;
