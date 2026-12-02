import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { AuthRequest } from "../middlewares/auth.middleware";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "farm2buyer_secret_key_tn_2026_super_secure";

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, name, phone, role, district, village, farmName, experienceYears, totalLandAcres, avatar, bio } = req.body;

    if (!password || !name || !phone) {
      return res.status(400).json({ message: "Name, Phone number, and Password are required" });
    }

    const cleanPhone = phone.trim();
    const cleanPhoneDigits = cleanPhone.replace(/\D/g, "");
    const cleanEmail = email && email.trim() ? email.trim().toLowerCase() : `${cleanPhoneDigits || cleanPhone}@farm2buyer.tn`;

    const regOrConditions: any[] = [
      { email: cleanEmail },
      { phone: cleanPhone }
    ];
    if (cleanPhoneDigits.length > 0) {
      regOrConditions.push({ phone: cleanPhoneDigits });
      regOrConditions.push({ email: `${cleanPhoneDigits}@farm2buyer.tn` });
      if (cleanPhoneDigits.length >= 7) {
        regOrConditions.push({ phone: { contains: cleanPhoneDigits.slice(-10) } });
      }
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: regOrConditions
      },
      include: { farmerProfile: true }
    });

    if (existingUser) {
      // If password matches existing user, automatically log them in seamlessly!
      const isMatch = await bcrypt.compare(password.trim(), existingUser.password);
      if (isMatch) {
        const token = jwt.sign({ id: existingUser.id, email: existingUser.email, role: existingUser.role, name: existingUser.name }, JWT_SECRET, {
          expiresIn: "30d"
        });
        return res.json({
          token,
          user: {
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            phone: existingUser.phone,
            role: existingUser.role,
            district: existingUser.district,
            village: existingUser.village,
            avatar: existingUser.avatar,
            bio: existingUser.bio,
            farmerProfile: existingUser.farmerProfile
          }
        });
      }
      return res.status(400).json({ message: "An account with this phone number or email already exists. Please login with your password." });
    }

    if (role === "ADMIN") {
      return res.status(403).json({ message: "Admin registration is disabled. Please log in using Admin credentials." });
    }

    const hashedPassword = await bcrypt.hash(password.trim(), 10);
    const userRole = role === "FARMER" ? "FARMER" : "BUYER";

    const user = await prisma.user.create({
      data: {
        email: cleanEmail,
        password: hashedPassword,
        name: name.trim(),
        phone: cleanPhone,
        role: userRole,
        district: district || "Erode",
        village: village || "Perundurai",
        avatar: avatar || undefined,
        bio: bio || undefined,
        isVerified: userRole === "FARMER" ? true : false,
        farmerProfile: userRole === "FARMER" ? {
          create: {
            farmName: farmName || `${name}'s Farm`,
            experienceYears: Number(experienceYears) || 5,
            totalLandAcres: Number(totalLandAcres) || 3,
            isGovtVerified: true,
            verifiedBadge: true,
            bio: bio || `Farmer based in ${district || "Erode"}, Tamil Nadu.`
          }
        } : undefined
      },
      include: { farmerProfile: true }
    });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, {
      expiresIn: "30d"
    });

    return res.status(201).json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        district: user.district,
        village: user.village,
        avatar: user.avatar,
        bio: user.bio,
        farmerProfile: user.farmerProfile
      }
    });
  } catch (error: any) {
    console.error("Register Error:", error);
    return res.status(500).json({ message: error.message || "Registration failed" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { emailOrPhone, password } = req.body;

    if (!emailOrPhone || !password) {
      return res.status(400).json({ message: "Please provide email/phone and password" });
    }

    const cleanInput = emailOrPhone.trim();
    const cleanEmail = cleanInput.toLowerCase();
    const phoneDigits = cleanInput.replace(/\D/g, "");

    const orConditions: any[] = [
      { email: cleanEmail },
      { email: cleanInput },
      { phone: cleanInput }
    ];

    if (phoneDigits.length > 0) {
      orConditions.push({ phone: phoneDigits });
      orConditions.push({ email: `${phoneDigits}@farm2buyer.tn` });
      if (phoneDigits.length >= 7) {
        const lastDigits = phoneDigits.slice(-10);
        orConditions.push({ phone: { contains: lastDigits } });
        orConditions.push({ email: { contains: lastDigits } });
      }
    }

    const user = await prisma.user.findFirst({
      where: {
        OR: orConditions
      },
      include: { farmerProfile: true }
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials. User with this email/phone not found." });
    }

    const isMatch = await bcrypt.compare(password.trim(), user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials. Incorrect password." });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, {
      expiresIn: "30d"
    });

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        district: user.district,
        village: user.village,
        avatar: user.avatar,
        bio: user.bio,
        farmerProfile: user.farmerProfile
      }
    });
  } catch (error: any) {
    console.error("Login Error:", error);
    return res.status(500).json({ message: "Login failed" });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { farmerProfile: true }
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    return res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        district: user.district,
        village: user.village,
        avatar: user.avatar,
        bio: user.bio,
        isVerified: user.isVerified,
        farmerProfile: user.farmerProfile
      }
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch profile" });
  }
};
