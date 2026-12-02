import { Router } from "express";
import { getWishlist, toggleWishlist, addReview, getNotifications, markNotificationsRead, reportListing, updateProfile } from "../controllers/user.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/wishlist", authenticateToken, getWishlist);
router.post("/wishlist/toggle", authenticateToken, toggleWishlist);
router.post("/review", authenticateToken, addReview);
router.get("/notifications", authenticateToken, getNotifications);
router.put("/notifications/read", authenticateToken, markNotificationsRead);
router.post("/report", authenticateToken, reportListing);
router.put("/profile", authenticateToken, updateProfile);

export default router;
