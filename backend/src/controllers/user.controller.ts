import { Response } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest } from "../middlewares/auth.middleware";

const prisma = new PrismaClient();

// Wishlist
export const getWishlist = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const wishlistItems = await prisma.wishlist.findMany({
      where: { userId: req.user.id },
      include: {
        listing: {
          include: {
            category: true,
            farmer: { include: { farmerProfile: true } },
            animal: true
          }
        }
      }
    });

    return res.json({ wishlist: wishlistItems.map(w => w.listing) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch wishlist" });
  }
};

export const toggleWishlist = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { listingId } = req.body;

    const existing = await prisma.wishlist.findUnique({
      where: {
        userId_listingId: {
          userId: req.user.id,
          listingId
        }
      }
    });

    if (existing) {
      await prisma.wishlist.delete({ where: { id: existing.id } });
      return res.json({ message: "Removed from wishlist", inWishlist: false });
    } else {
      await prisma.wishlist.create({
        data: {
          userId: req.user.id,
          listingId
        }
      });
      return res.json({ message: "Added to wishlist", inWishlist: true });
    }
  } catch (error) {
    return res.status(500).json({ message: "Failed to update wishlist" });
  }
};

// Reviews
export const addReview = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { farmerId, listingId, rating, comment } = req.body;

    const review = await prisma.review.create({
      data: {
        reviewerId: req.user.id,
        farmerId,
        listingId,
        rating: Number(rating) || 5,
        comment
      }
    });

    // Update farmer average rating
    const allReviews = await prisma.review.findMany({ where: { farmerId } });
    const avgRating = allReviews.reduce((acc, curr) => acc + curr.rating, 0) / allReviews.length;

    await prisma.farmerProfile.updateMany({
      where: { userId: farmerId },
      data: {
        rating: Math.round(avgRating * 10) / 10,
        totalReviews: allReviews.length
      }
    });

    return res.status(201).json({ review });
  } catch (error) {
    return res.status(500).json({ message: "Failed to add review" });
  }
};

// Notifications
export const getNotifications = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const notifications = await prisma.notification.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" }
    });

    return res.json({ notifications });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch notifications" });
  }
};

export const markNotificationsRead = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    await prisma.notification.updateMany({
      where: { userId: req.user.id, read: false },
      data: { read: true }
    });

    return res.json({ message: "Notifications marked as read" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update notifications" });
  }
};

// Report Listing
export const reportListing = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { listingId, reason } = req.body;

    const report = await prisma.report.create({
      data: {
        reporterId: req.user.id,
        listingId,
        reason
      }
    });

    return res.status(201).json({ message: "Listing reported to admin for review", report });
  } catch (error) {
    return res.status(500).json({ message: "Failed to submit report" });
  }
};

// Edit Profile & Bio Data
export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const { name, phone, district, village, avatar, bio, farmName, experienceYears, totalLandAcres } = req.body;

    const updateData: any = {};
    if (name) updateData.name = name.trim();
    if (phone) updateData.phone = phone.trim();
    if (district) updateData.district = district;
    if (village) updateData.village = village;
    if (avatar !== undefined) updateData.avatar = avatar;
    if (bio !== undefined) updateData.bio = bio;

    await prisma.user.update({
      where: { id: req.user.id },
      data: updateData
    });

    if (req.user.role === 'FARMER') {
      const profileData: any = {};
      if (farmName) profileData.farmName = farmName;
      if (experienceYears !== undefined) profileData.experienceYears = Number(experienceYears);
      if (totalLandAcres !== undefined) profileData.totalLandAcres = Number(totalLandAcres);
      if (bio !== undefined) profileData.bio = bio;

      if (Object.keys(profileData).length > 0) {
        await prisma.farmerProfile.upsert({
          where: { userId: req.user.id },
          update: profileData,
          create: {
            userId: req.user.id,
            farmName: farmName || `${name || req.user.name}'s Farm`,
            experienceYears: Number(experienceYears) || 5,
            totalLandAcres: Number(totalLandAcres) || 2.5,
            bio: bio || undefined
          }
        });
      }
    }

    const finalUser = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { farmerProfile: true }
    });

    return res.json({ message: "Profile and bio data updated successfully", user: finalUser });
  } catch (error: any) {
    console.error("Update profile error:", error);
    return res.status(500).json({ message: error.message || "Failed to update profile bio" });
  }
};
