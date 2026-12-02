import { Router } from "express";
import { getAdminStats, verifyFarmer, updateListingStatus, deleteListing, deleteUser } from "../controllers/admin.controller";
import { authenticateToken, requireRole } from "../middlewares/auth.middleware";

const router = Router();

router.use(authenticateToken);
router.use(requireRole(["ADMIN"]));

router.get("/stats", getAdminStats);
router.put("/verify-farmer/:userId", verifyFarmer);
router.put("/listing/:listingId", updateListingStatus);
router.delete("/listing/:listingId", deleteListing);
router.delete("/user/:userId", deleteUser);

export default router;
