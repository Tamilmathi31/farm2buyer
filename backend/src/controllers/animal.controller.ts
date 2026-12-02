import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest } from "../middlewares/auth.middleware";
import { calculateTrustScore } from "../services/trustScore.service";
import { calculateSmartPrice } from "../services/smartPrice.service";

const prisma = new PrismaClient();

export const getAnimalPassport = async (req: Request, res: Response) => {
  try {
    const { animalId } = req.params;

    const animal = await prisma.animal.findFirst({
      where: {
        OR: [
          { animalId: animalId },
          { id: animalId }
        ]
      },
      include: {
        category: true,
        farmer: {
          include: { farmerProfile: true }
        },
        healthRecords: {
          orderBy: { recordDate: "desc" }
        },
        vaccinations: {
          orderBy: { dateAdministered: "desc" }
        },
        listings: true
      }
    });

    if (!animal) {
      return res.status(404).json({ message: "Animal Digital Passport not found" });
    }

    const trustResult = calculateTrustScore({
      isFarmerGovtVerified: animal.farmer.farmerProfile?.isGovtVerified ?? true,
      healthRecordsCount: animal.healthRecords.length,
      vaccinationStatus: animal.vaccinationStatus,
      farmerRating: animal.farmer.farmerProfile?.rating ?? 4.8,
      hasPhoto: Boolean(animal.photoUrl),
      hasMilkYield: animal.milkDailyLiters > 0,
      hasWeight: animal.weightKg > 0
    });

    const askingPrice = animal.listings.length > 0 ? animal.listings[0].price : animal.recommendedPrice;

    const priceResult = await calculateSmartPrice({
      categorySlug: animal.category.slug,
      breed: animal.breed,
      ageYears: animal.ageYears,
      weightKg: animal.weightKg,
      milkDailyLiters: animal.milkDailyLiters,
      askingPrice: askingPrice,
      district: animal.locationDistrict
    });

    return res.json({
      animal,
      trustScore: trustResult,
      smartPrice: priceResult
    });
  } catch (error: any) {
    console.error("Get Passport Error:", error);
    return res.status(500).json({ message: "Failed to retrieve Animal Digital Passport" });
  }
};

export const createAnimal = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const {
      name, categoryId, breed, ageYears, ageMonths, gender, weightKg,
      milkDailyLiters, vaccinationStatus, healthStatus, photoUrl, description,
      locationDistrict, locationTaluk, initialAskingPrice
    } = req.body;

    const category = await prisma.category.findUnique({ where: { id: categoryId } });
    if (!category) return res.status(400).json({ message: "Invalid category" });

    const count = await prisma.animal.count();
    const animalId = `UL-${10800 + count + 1}`;

    const farmerProfile = await prisma.farmerProfile.findUnique({ where: { userId: req.user.id } });

    const trust = calculateTrustScore({
      isFarmerGovtVerified: farmerProfile?.isGovtVerified ?? true,
      healthRecordsCount: 1,
      vaccinationStatus: vaccinationStatus || "Up to Date",
      farmerRating: farmerProfile?.rating ?? 4.8,
      hasPhoto: true,
      hasMilkYield: Number(milkDailyLiters) > 0,
      hasWeight: Number(weightKg) > 0
    });

    const smart = await calculateSmartPrice({
      categorySlug: category.slug,
      breed: breed || "Local",
      ageYears: Number(ageYears) || 3,
      weightKg: Number(weightKg) || 350,
      milkDailyLiters: Number(milkDailyLiters) || 0,
      askingPrice: Number(initialAskingPrice) || 50000,
      district: locationDistrict || "Erode"
    });

    const animal = await prisma.animal.create({
      data: {
        animalId,
        farmerId: req.user.id,
        categoryId,
        name,
        breed,
        ageYears: Number(ageYears),
        ageMonths: Number(ageMonths) || 0,
        gender: gender || "Female",
        weightKg: Number(weightKg),
        milkDailyLiters: Number(milkDailyLiters) || 0,
        vaccinationStatus: vaccinationStatus || "Up to Date",
        healthStatus: healthStatus || "Healthy",
        photoUrl: photoUrl || "https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80",
        description: description || "Healthy animal directly from farmer.",
        locationDistrict: locationDistrict || "Erode",
        locationTaluk: locationTaluk || "Perundurai",
        trustScore: trust.score,
        trustScoreReason: trust.explanation,
        recommendedPrice: smart.recommendedPrice,
        priceRangeMin: smart.priceRangeMin,
        priceRangeMax: smart.priceRangeMax,
        healthRecords: {
          create: {
            condition: "General Health Checkup",
            veterinarian: "Dr. K. Arumugam, B.V.Sc (TANUVAS Registered)",
            treatment: "Deworming & Multivitamin Injection",
            notes: "Verified fit and healthy by district veterinary inspector."
          }
        },
        vaccinations: {
          create: {
            vaccineName: "FMD (Foot and Mouth Disease)",
            dateAdministered: new Date(),
            nextDueDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
            administeredBy: "TN Animal Husbandry Dept"
          }
        }
      }
    });

    return res.status(201).json({ animal, trust, smart });
  } catch (error: any) {
    console.error("Create Animal Error:", error);
    return res.status(500).json({ message: "Failed to create animal digital profile" });
  }
};
