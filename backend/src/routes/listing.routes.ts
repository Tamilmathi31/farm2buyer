import { Router } from "express";
import {
  getListings, getListingById, createListing, deleteListing,
  sendBookingRequest, acceptBookingRequest, rejectBookingRequest,
  cancelReservation, markAsSold
} from "../controllers/listing.controller";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", getListings);
router.get("/:id", getListingById);
router.post("/create", authenticateToken, createListing);
router.delete("/:id", authenticateToken, deleteListing);

// Booking & Availability Routes
router.post("/:id/book-request", authenticateToken, sendBookingRequest);
router.post("/:id/accept-booking", authenticateToken, acceptBookingRequest);
router.post("/:id/reject-booking", authenticateToken, rejectBookingRequest);
router.post("/:id/cancel-reservation", authenticateToken, cancelReservation);
router.post("/:id/mark-sold", authenticateToken, markAsSold);

export default router;
