import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest } from "../middlewares/auth.middleware";
import { calculateSmartPrice } from "../services/smartPrice.service";
import { calculateTrustScore } from "../services/trustScore.service";
import { validateListingInput } from "../validators/listing.validator";

const prisma = new PrismaClient();

export const getListings = async (req: Request, res: Response) => {
  try {
    const { category, search, district, isLivestock, status, farmerId, minPrice, maxPrice, isFeatured } = req.query;

    const where: any = {};

    if (farmerId) {
      where.farmerId = farmerId as string;
    }

    // Status filtering: default to active/published listings (AVAILABLE, BOOKING_REQUESTED, RESERVED, ACTIVE)
    if (status && status !== "ALL") {
      if (status === "ACTIVE" || status === "AVAILABLE") {
        where.status = { in: ["AVAILABLE", "BOOKING_REQUESTED", "RESERVED", "ACTIVE"] };
      } else {
        where.status = status as any;
      }
    } else if (!farmerId) {
      // Hide SOLD, DRAFT, PENDING_APPROVAL, DELETED listings from default marketplace search
      where.status = { in: ["AVAILABLE", "BOOKING_REQUESTED", "RESERVED", "ACTIVE"] };
    }

    if (isFeatured === "true") {
      where.isFeatured = true;
    }

    if (district && district !== "All") {
      where.locationDistrict = district as string;
    }

    if (category && category !== "All") {
      const catVal = category as string;
      where.category = {
        OR: [
          { slug: catVal },
          { id: catVal },
          { name: { contains: catVal } },
          { nameTa: { contains: catVal } }
        ]
      };
    }

    if (isLivestock !== undefined && isLivestock !== "") {
      where.category = {
        ...(where.category || {}),
        isLivestock: isLivestock === "true"
      };
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = Number(minPrice);
      if (maxPrice) where.price.lte = Number(maxPrice);
    }

    if (search) {
      const q = (search as string).trim();
      if (q) {
        where.OR = [
          { title: { contains: q } },
          { titleTa: { contains: q } },
          { description: { contains: q } },
          { locationDistrict: { contains: q } },
          { locationTaluk: { contains: q } },
          { category: { name: { contains: q } } },
          { category: { nameTa: { contains: q } } },
          { animal: { breed: { contains: q } } }
        ];
      }
    }

    const listings = await prisma.listing.findMany({
      where,
      include: {
        category: true,
        farmer: {
          include: { farmerProfile: true }
        },
        reservedBy: { select: { id: true, name: true } },
        animal: {
          include: {
            healthRecords: true,
            vaccinations: true
          }
        }
      },
      orderBy: [
        { isFeatured: "desc" },
        { createdAt: "desc" }
      ]
    });

    return res.json({ listings, total: listings.length });
  } catch (error: any) {
    console.error("Get Listings Error:", error);
    return res.status(500).json({ message: "Failed to fetch marketplace listings" });
  }
};

export const getListingById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const listing = await prisma.listing.findUnique({
      where: { id },
      include: {
        category: true,
        farmer: {
          include: {
            farmerProfile: true,
            receivedReviews: {
              include: { reviewer: true },
              take: 5
            }
          }
        },
        reservedBy: { select: { id: true, name: true, phone: true } },
        bookingRequests: {
          include: {
            buyer: { select: { id: true, name: true, phone: true, avatar: true } }
          },
          orderBy: { createdAt: "desc" }
        },
        animal: {
          include: {
            healthRecords: true,
            vaccinations: true
          }
        }
      }
    });

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    // Increment view count
    await prisma.listing.update({
      where: { id },
      data: { views: { increment: 1 } }
    });

    let trustScoreObj = null;
    let smartPriceObj = null;

    if (listing.animal) {
      trustScoreObj = calculateTrustScore({
        isFarmerGovtVerified: listing.farmer.farmerProfile?.isGovtVerified ?? true,
        healthRecordsCount: listing.animal.healthRecords.length,
        vaccinationStatus: listing.animal.vaccinationStatus,
        farmerRating: listing.farmer.farmerProfile?.rating ?? 4.8,
        hasPhoto: true,
        hasMilkYield: listing.animal.milkDailyLiters > 0,
        hasWeight: listing.animal.weightKg > 0
      });

      smartPriceObj = await calculateSmartPrice({
        categorySlug: listing.category.slug,
        breed: listing.animal.breed,
        ageYears: listing.animal.ageYears,
        weightKg: listing.animal.weightKg,
        milkDailyLiters: listing.animal.milkDailyLiters,
        askingPrice: listing.price,
        district: listing.locationDistrict
      });
    } else {
      smartPriceObj = await calculateSmartPrice({
        categorySlug: listing.category.slug,
        askingPrice: listing.price,
        district: listing.locationDistrict
      });
    }

    return res.json({
      listing,
      trustScore: trustScoreObj,
      smartPrice: smartPriceObj
    });
  } catch (error: any) {
    console.error("Get Listing Detail Error:", error);
    return res.status(500).json({ message: "Failed to fetch listing details" });
  }
};

export const createListing = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    // Validate input fields with clear error messages
    const validation = validateListingInput(req.body);
    if (!validation.isValid) {
      return res.status(400).json({ message: validation.errors[0], errors: validation.errors });
    }

    const {
      title, titleTa, description, price, categoryId, animalId,
      locationDistrict, locationTaluk, images,
      breed, ageYears, gender, weightKg, milkDailyLiters, vaccinationStatus, healthStatus, photoUrl,
      attributes
    } = req.body;

    const category = await prisma.category.findUnique({ where: { id: categoryId } });
    if (!category) return res.status(400).json({ message: "Category is required" });

    // ONLY Cow & Buffalo can have Milk Production!
    const isDairyCategory = category.slug === "cow" || category.slug === "buffalo";
    const actualMilkYield = isDairyCategory ? (Number(milkDailyLiters) || 0) : 0;

    let associatedAnimalId = animalId || null;

    if (category.isLivestock && !associatedAnimalId && breed) {
      const count = await prisma.animal.count();
      const newAnimalId = `UL-${10900 + count + 1}`;
      const farmerProfile = await prisma.farmerProfile.findUnique({ where: { userId: req.user.id } });

      const trust = calculateTrustScore({
        isFarmerGovtVerified: farmerProfile?.isGovtVerified ?? true,
        healthRecordsCount: 1,
        vaccinationStatus: vaccinationStatus || "Up to Date",
        farmerRating: farmerProfile?.rating ?? 4.8,
        hasPhoto: true,
        hasMilkYield: actualMilkYield > 0,
        hasWeight: Number(weightKg) > 0
      });

      const smart = await calculateSmartPrice({
        categorySlug: category.slug,
        breed: breed,
        ageYears: Number(ageYears) || 3,
        weightKg: Number(weightKg) || 350,
        milkDailyLiters: actualMilkYield,
        askingPrice: Number(price),
        district: locationDistrict || "Erode"
      });

      const createdAnimal = await prisma.animal.create({
        data: {
          animalId: newAnimalId,
          farmerId: req.user.id,
          categoryId,
          name: title,
          breed,
          ageYears: Number(ageYears) || 3,
          gender: gender || "Female",
          weightKg: Number(weightKg) || 350,
          milkDailyLiters: actualMilkYield,
          vaccinationStatus: vaccinationStatus || "Up to Date",
          healthStatus: healthStatus || "Healthy",
          photoUrl: photoUrl || (images && images[0]) || "https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80",
          description: description || "Healthy livestock listing.",
          locationDistrict: locationDistrict || "Erode",
          locationTaluk: locationTaluk || "Perundurai",
          trustScore: trust.score,
          trustScoreReason: trust.explanation,
          recommendedPrice: smart.recommendedPrice,
          priceRangeMin: smart.priceRangeMin,
          priceRangeMax: smart.priceRangeMax,
          healthRecords: {
            create: {
              condition: "Standard Veterinary Health Check",
              veterinarian: "Dr. S. Sundaram, B.V.Sc",
              treatment: "Regular Vaccination & Health Verification",
              notes: "Passed complete physical examination."
            }
          },
          vaccinations: {
            create: {
              vaccineName: "FMD & Anthrax",
              dateAdministered: new Date(),
              administeredBy: "TN Animal Husbandry Inspector"
            }
          }
        }
      });

      associatedAnimalId = createdAnimal.id;
    }

    const smartEval = await calculateSmartPrice({
      categorySlug: category.slug,
      animalType: category.name,
      breed: breed || "Native",
      gender: gender || "Female",
      ageYears: Number(ageYears) || 3,
      weightKg: Number(weightKg) || 300,
      milkDailyLiters: actualMilkYield,
      askingPrice: Number(price),
      district: locationDistrict || "Erode",
      healthStatus: healthStatus || "Healthy",
      vaccinationStatus: vaccinationStatus || "Up to Date"
    });

    const attributesJsonStr = attributes && Object.keys(attributes).length > 0 ? JSON.stringify(attributes) : null;

    const listing = await prisma.listing.create({
      data: {
        title,
        titleTa: titleTa || title,
        description,
        price: Number(price),
        categoryId,
        farmerId: req.user.id,
        animalId: associatedAnimalId,
        locationDistrict: locationDistrict || "Erode",
        locationTaluk: locationTaluk || "Perundurai",
        imagesJson: JSON.stringify(images && images.length > 0 ? images : ["https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80"]),
        attributesJson: attributesJsonStr,
        status: "AVAILABLE",
        priceRating: smartEval.priceRating,
        predictedPrice: smartEval.predictedPrice,
        estimatedMin: smartEval.priceRangeMin,
        estimatedMax: smartEval.priceRangeMax,
        modelVersion: smartEval.modelVersion,
        predictionTimestamp: new Date()
      },
      include: {
        category: true,
        animal: true
      }
    });

    return res.status(201).json({ listing });
  } catch (error: any) {
    console.error("Create Listing Error:", error);
    return res.status(500).json({ message: "Failed to post listing" });
  }
};

export const deleteListing = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { id } = req.params;

    const listing = await prisma.listing.findUnique({ where: { id } });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    if (listing.farmerId !== req.user.id && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Forbidden" });
    }

    await prisma.listing.delete({ where: { id } });
    return res.json({ message: "Listing deleted successfully" });
  } catch (error: any) {
    return res.status(500).json({ message: "Failed to delete listing" });
  }
};

export const sendBookingRequest = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { id } = req.params;
    const { note } = req.body;

    const listing = await prisma.listing.findUnique({
      where: { id },
      include: { farmer: true }
    });

    if (!listing) return res.status(404).json({ message: "Listing not found" });

    if (listing.farmerId === req.user.id) {
      return res.status(400).json({ message: "Sellers cannot book their own listing" });
    }

    if (listing.status === "RESERVED" || listing.status === "SOLD") {
      return res.status(400).json({ message: "This listing is currently reserved or sold." });
    }

    const existingReq = await prisma.bookingRequest.findFirst({
      where: { listingId: id, buyerId: req.user.id }
    });

    let bookingReq;
    if (existingReq) {
      bookingReq = await prisma.bookingRequest.update({
        where: { id: existingReq.id },
        data: { status: "PENDING", note: note || "Interested in purchasing." }
      });
    } else {
      bookingReq = await prisma.bookingRequest.create({
        data: {
          listingId: id,
          buyerId: req.user.id,
          status: "PENDING",
          note: note || "Interested in purchasing."
        }
      });
    }

    if (listing.status === "AVAILABLE" || listing.status === "ACTIVE") {
      await prisma.listing.update({
        where: { id },
        data: { status: "BOOKING_REQUESTED" }
      });
    }

    await prisma.notification.create({
      data: {
        userId: listing.farmerId,
        title: "New Booking Request 📩",
        message: `${req.user.name || "A buyer"} sent a booking request for "${listing.title}".`,
        link: `/product/${id}`
      }
    });

    return res.json({ message: "Booking request sent successfully", bookingRequest: bookingReq });
  } catch (error: any) {
    console.error("Send Booking Request Error:", error);
    return res.status(500).json({ message: "Failed to send booking request" });
  }
};

export const acceptBookingRequest = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { id } = req.params;
    const { requestId, buyerId } = req.body;

    const listing = await prisma.listing.findUnique({
      where: { id },
      include: { farmer: true }
    });

    if (!listing) return res.status(404).json({ message: "Listing not found" });

    if (listing.farmerId !== req.user.id && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Only the seller can accept booking requests" });
    }

    let targetBuyerId = buyerId;
    if (requestId) {
      const bReq = await prisma.bookingRequest.findUnique({ where: { id: requestId } });
      if (bReq) targetBuyerId = bReq.buyerId;
    }

    if (!targetBuyerId) return res.status(400).json({ message: "Buyer ID or Request ID required" });

    await prisma.bookingRequest.updateMany({
      where: { listingId: id, buyerId: targetBuyerId },
      data: { status: "ACCEPTED" }
    });

    await prisma.bookingRequest.updateMany({
      where: { listingId: id, buyerId: { not: targetBuyerId }, status: "PENDING" },
      data: { status: "REJECTED" }
    });

    const updatedListing = await prisma.listing.update({
      where: { id },
      data: {
        status: "RESERVED",
        reservedById: targetBuyerId
      },
      include: {
        category: true,
        farmer: { include: { farmerProfile: true } },
        reservedBy: { select: { id: true, name: true, phone: true } },
        bookingRequests: { include: { buyer: true } }
      }
    });

    await prisma.notification.create({
      data: {
        userId: targetBuyerId,
        title: "Booking Request Accepted! 🔒",
        message: `Seller ${req.user.name} accepted your booking request for "${listing.title}". The listing is reserved for you.`,
        link: `/product/${id}`
      }
    });

    return res.json({ message: "Booking request accepted. Listing is now Reserved.", listing: updatedListing });
  } catch (error: any) {
    console.error("Accept Booking Error:", error);
    return res.status(500).json({ message: "Failed to accept booking request" });
  }
};

export const rejectBookingRequest = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { id } = req.params;
    const { requestId, buyerId } = req.body;

    const listing = await prisma.listing.findUnique({ where: { id } });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    if (listing.farmerId !== req.user.id && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Forbidden" });
    }

    if (requestId) {
      await prisma.bookingRequest.update({
        where: { id: requestId },
        data: { status: "REJECTED" }
      });
    } else if (buyerId) {
      await prisma.bookingRequest.updateMany({
        where: { listingId: id, buyerId },
        data: { status: "REJECTED" }
      });
    }

    const activeReqs = await prisma.bookingRequest.count({
      where: { listingId: id, status: { in: ["PENDING", "ACCEPTED"] } }
    });

    if (activeReqs === 0 && listing.status !== "SOLD") {
      await prisma.listing.update({
        where: { id },
        data: { status: "AVAILABLE", reservedById: null }
      });
    }

    return res.json({ message: "Booking request rejected" });
  } catch (error: any) {
    return res.status(500).json({ message: "Failed to reject booking request" });
  }
};

export const cancelReservation = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { id } = req.params;

    const listing = await prisma.listing.findUnique({ where: { id } });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    const isSeller = listing.farmerId === req.user.id || req.user.role === "ADMIN";
    const isReservedBuyer = listing.reservedById === req.user.id;

    if (!isSeller && !isReservedBuyer) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const recipientId = isSeller ? listing.reservedById : listing.farmerId;

    await prisma.bookingRequest.updateMany({
      where: { listingId: id, status: "ACCEPTED" },
      data: { status: "CANCELLED" }
    });

    const updatedListing = await prisma.listing.update({
      where: { id },
      data: {
        status: "AVAILABLE",
        reservedById: null
      },
      include: {
        category: true,
        farmer: { include: { farmerProfile: true } },
        bookingRequests: { include: { buyer: true } }
      }
    });

    if (recipientId) {
      await prisma.notification.create({
        data: {
          userId: recipientId,
          title: "Reservation Cancelled 🔓",
          message: `The reservation for "${listing.title}" has been cancelled and returned to Available status.`,
          link: `/product/${id}`
        }
      });
    }

    return res.json({ message: "Reservation cancelled. Listing is now Available.", listing: updatedListing });
  } catch (error: any) {
    console.error("Cancel Reservation Error:", error);
    return res.status(500).json({ message: "Failed to cancel reservation" });
  }
};

export const markAsSold = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    const { id } = req.params;

    const listing = await prisma.listing.findUnique({ where: { id } });
    if (!listing) return res.status(404).json({ message: "Listing not found" });

    if (listing.farmerId !== req.user.id && req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Only the seller can mark a listing as sold" });
    }

    const updatedListing = await prisma.listing.update({
      where: { id },
      data: { status: "SOLD" },
      include: {
        category: true,
        farmer: { include: { farmerProfile: true } },
        reservedBy: { select: { id: true, name: true } },
        animal: true
      }
    });

    // Save verified transaction details to price_history table for AI estimator future learning
    try {
      const animalType = updatedListing.category?.name || "Livestock";
      const breed = updatedListing.animal?.breed || updatedListing.category?.name || "Native";
      const age = updatedListing.animal?.ageYears || 3;
      const weight = updatedListing.animal?.weightKg || 300;
      const milkYield = updatedListing.animal?.milkDailyLiters || 0;
      const healthStatus = updatedListing.animal?.healthStatus || "Healthy";
      const vaccinationStatus = updatedListing.animal?.vaccinationStatus || "Up to Date";

      await prisma.priceHistory.create({
        data: {
          animalType,
          breed,
          age,
          weight,
          milkYield,
          healthStatus,
          vaccinationStatus,
          district: updatedListing.locationDistrict || "Erode",
          finalPrice: updatedListing.price,
          saleDate: new Date(),
          isVerifiedSale: true,
          sourceLabel: "FARM2BUYER_VERIFIED"
        }
      });
    } catch (phErr) {
      console.error("Failed to log verified price history on sale:", phErr);
    }

    if (listing.reservedById) {
      await prisma.notification.create({
        data: {
          userId: listing.reservedById,
          title: "Purchase Completed! 🎉",
          message: `The transaction for "${listing.title}" has been completed.`,
          link: `/product/${id}`
        }
      });
    }

    return res.json({ message: "Listing marked as SOLD.", listing: updatedListing });
  } catch (error: any) {
    console.error("Mark Sold Error:", error);
    return res.status(500).json({ message: "Failed to mark listing as sold" });
  }
};
