import { Response } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest } from "../middlewares/auth.middleware";

const prisma = new PrismaClient();

export const getAdminStats = async (req: AuthRequest, res: Response) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalFarmers = await prisma.user.count({ where: { role: "FARMER" } });
    const totalBuyers = await prisma.user.count({ where: { role: "BUYER" } });
    const totalListings = await prisma.listing.count();
    const activeListings = await prisma.listing.count({ where: { status: "ACTIVE" } });
    const totalAnimals = await prisma.animal.count();
    const totalReports = await prisma.report.count({ where: { status: "PENDING" } });

    const recentListings = await prisma.listing.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { farmer: true, category: true }
    });

    const recentUsers = await prisma.user.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, email: true, role: true, isVerified: true, district: true, createdAt: true }
    });

    return res.json({
      stats: {
        totalUsers,
        totalFarmers,
        totalBuyers,
        totalListings,
        activeListings,
        totalAnimals,
        totalReports
      },
      recentListings,
      recentUsers
    });
  } catch (error: any) {
    return res.status(500).json({ message: "Failed to fetch admin stats" });
  }
};

export const verifyFarmer = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;
    const { isVerified } = req.body;

    const user = await prisma.user.update({
      where: { id: userId },
      data: { isVerified: Boolean(isVerified) }
    });

    await prisma.farmerProfile.updateMany({
      where: { userId: userId },
      data: { isGovtVerified: Boolean(isVerified), verifiedBadge: Boolean(isVerified) }
    });

    return res.json({ message: `Farmer verification updated to ${isVerified}`, user });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update farmer verification" });
  }
};

export const updateListingStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { listingId } = req.params;
    const { status, isFeatured } = req.body;

    const updateData: any = {};
    if (status) updateData.status = status;
    if (isFeatured !== undefined) updateData.isFeatured = Boolean(isFeatured);

    const listing = await prisma.listing.update({
      where: { id: listingId },
      data: updateData
    });

    return res.json({ message: "Listing status updated", listing });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update listing" });
  }
};

export const deleteListing = async (req: AuthRequest, res: Response) => {
  try {
    const { listingId } = req.params;
    await prisma.listing.delete({
      where: { id: listingId }
    });
    return res.json({ message: "Listing deleted successfully by Admin" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete listing" });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    // Prevent admin from deleting themselves
    if (req.user?.id === userId) {
      return res.status(400).json({ message: "Admin cannot delete their own account." });
    }

    // Find all listings belonging to this user
    const userListings = await prisma.listing.findMany({ where: { farmerId: userId }, select: { id: true } });
    const listingIds = userListings.map(l => l.id);

    // Delete dependent records for user's listings
    if (listingIds.length > 0) {
      await prisma.report.deleteMany({ where: { listingId: { in: listingIds } } });
      await prisma.wishlist.deleteMany({ where: { listingId: { in: listingIds } } });
      await prisma.review.deleteMany({ where: { listingId: { in: listingIds } } });
      await prisma.message.deleteMany({ where: { listingId: { in: listingIds } } });
    }

    // Find all animals belonging to this user
    const userAnimals = await prisma.animal.findMany({ where: { farmerId: userId }, select: { id: true } });
    const animalIds = userAnimals.map(a => a.id);

    if (animalIds.length > 0) {
      await prisma.healthRecord.deleteMany({ where: { animalId: { in: animalIds } } });
      await prisma.vaccinationRecord.deleteMany({ where: { animalId: { in: animalIds } } });
    }

    // Clean up user's own relations
    await prisma.review.deleteMany({ where: { OR: [{ reviewerId: userId }, { farmerId: userId }] } });
    await prisma.message.deleteMany({ where: { OR: [{ senderId: userId }, { receiverId: userId }] } });
    await prisma.wishlist.deleteMany({ where: { userId } });
    await prisma.notification.deleteMany({ where: { userId } });
    await prisma.report.deleteMany({ where: { reporterId: userId } });
    await prisma.listing.deleteMany({ where: { farmerId: userId } });
    await prisma.animal.deleteMany({ where: { farmerId: userId } });
    await prisma.farmerProfile.deleteMany({ where: { userId } });

    await prisma.user.delete({
      where: { id: userId }
    });

    return res.json({ message: "User removed successfully by Admin" });
  } catch (error: any) {
    console.error("Delete user error:", error);
    return res.status(500).json({ message: error.message || "Failed to remove user" });
  }
};


