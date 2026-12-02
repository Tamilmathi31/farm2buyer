import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Farm2Buyer Tamil Nadu Marketplace database...");

  // Clean existing data
  await prisma.review.deleteMany();
  await prisma.message.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.report.deleteMany();
  await prisma.bookingRequest.deleteMany();
  await prisma.priceHistory.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.vaccinationRecord.deleteMany();
  await prisma.healthRecord.deleteMany();
  await prisma.animal.deleteMany();
  await prisma.category.deleteMany();
  await prisma.farmerProfile.deleteMany();
  await prisma.user.deleteMany();

  // Create Categories (Livestock & Farm & Agriculture)
  const categories = await Promise.all([
    // Livestock
    prisma.category.create({ data: { name: "Buffalo", nameTa: "எருமை", slug: "buffalo", icon: "🐃", isLivestock: true } }),
    prisma.category.create({ data: { name: "Bull", nameTa: "காளை", slug: "bull", icon: "🐂", isLivestock: true } }),
    prisma.category.create({ data: { name: "Cow", nameTa: "பசு மாடு", slug: "cow", icon: "🐄", isLivestock: true } }),
    prisma.category.create({ data: { name: "Goat", nameTa: "ஆடு", slug: "goat", icon: "🐐", isLivestock: true } }),
    prisma.category.create({ data: { name: "Sheep", nameTa: "செம்மறி ஆடு", slug: "sheep", icon: "🐑", isLivestock: true } }),
    prisma.category.create({ data: { name: "Horse", nameTa: "குதிரை", slug: "horse", icon: "🐎", isLivestock: true } }),
    prisma.category.create({ data: { name: "Pig", nameTa: "பன்றி", slug: "pig", icon: "🐖", isLivestock: true } }),
    prisma.category.create({ data: { name: "Country Dogs", nameTa: "நாட்டு நாய்கள்", slug: "country-dogs", icon: "🐕", isLivestock: true } }),
    prisma.category.create({ data: { name: "Hen & Chicken", nameTa: "நாட்டுக்கோழி", slug: "hen-chicken", icon: "🐓", isLivestock: true } }),
    prisma.category.create({ data: { name: "Duck", nameTa: "வாத்து", slug: "duck", icon: "🦆", isLivestock: true } }),

    // Farm & Agriculture
    prisma.category.create({ data: { name: "Crops & Produce", nameTa: "விளைபொருட்கள்", slug: "crops-produce", icon: "🌾", isLivestock: false } }),
    prisma.category.create({ data: { name: "Seeds", nameTa: "விதை நெல் / விதைகள்", slug: "seeds", icon: "🌱", isLivestock: false } }),
    prisma.category.create({ data: { name: "Green Fodder", nameTa: "பச்சைத் தீவனம்", slug: "green-fodder", icon: "🌿", isLivestock: false } }),
    prisma.category.create({ data: { name: "Dry Fodder", nameTa: "உலர் தீவனம்", slug: "dry-fodder", icon: "🍂", isLivestock: false } }),
    prisma.category.create({ data: { name: "Paddy Straw", nameTa: "வைக்கோல்", slug: "paddy-straw", icon: "🌾", isLivestock: false } }),
    prisma.category.create({ data: { name: "Farm Equipment", nameTa: "பண்ணைக் கருவிகள்", slug: "farm-equipment", icon: "🛠️", isLivestock: false } }),
    prisma.category.create({ data: { name: "Farm Machinery", nameTa: "வேளாண் இயந்திரங்கள்", slug: "farm-machinery", icon: "🚜", isLivestock: false } }),
    prisma.category.create({ data: { name: "Plants & Saplings", nameTa: "செடிகள் & கன்றுகள்", slug: "plants-saplings", icon: "🪴", isLivestock: false } }),
  ]);

  const catMap = new Map(categories.map(c => [c.slug, c.id]));

  const hashedPw = await bcrypt.hash("farmer123", 10);
  const adminPw = await bcrypt.hash("admin123", 10);

  // Users
  const farmer1 = await prisma.user.create({
    data: {
      email: "muthusamy@farm2buyer.tn",
      password: hashedPw,
      name: "Muthusamy K",
      phone: "9876543210",
      role: "FARMER",
      district: "Erode",
      village: "Perundurai",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      bio: "Native breed Kangayam cattle breeder & organic paddy farmer in Erode district with over 18 years of farming experience.",
      isVerified: true,
      farmerProfile: {
        create: {
          farmName: "Muthusamy Kangayam Cattle & Green Farm",
          experienceYears: 18,
          totalLandAcres: 6.5,
          isGovtVerified: true,
          verifiedBadge: true,
          bio: "Native breed Kangayam cattle breeder & organic paddy farmer in Erode district.",
          rating: 4.9,
          totalReviews: 24
        }
      }
    }
  });

  const farmer2 = await prisma.user.create({
    data: {
      email: "selvam@farm2buyer.tn",
      password: hashedPw,
      name: "Selvam R",
      phone: "9876543211",
      role: "FARMER",
      district: "Thanjavur",
      village: "Orathanadu",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      bio: "Murrah buffalo and high milk yield dairy cow specialist in Thanjavur district.",
      isVerified: true,
      farmerProfile: {
        create: {
          farmName: "Cauvery Delta Livestock Farm",
          experienceYears: 12,
          totalLandAcres: 4.0,
          isGovtVerified: true,
          verifiedBadge: true,
          bio: "Murrah buffalo and high milk yield dairy cow specialist in Thanjavur.",
          rating: 4.8,
          totalReviews: 19
        }
      }
    }
  });

  const farmer3 = await prisma.user.create({
    data: {
      email: "kaliappan@farm2buyer.tn",
      password: hashedPw,
      name: "Kaliappan M",
      phone: "9876543212",
      role: "FARMER",
      district: "Madurai",
      village: "Usilampatti",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
      bio: "Jamnapari & Kanni goat breeder with country guard dogs and native farm livestock.",
      isVerified: true,
      farmerProfile: {
        create: {
          farmName: "Madurai Country Livestock & Guard Dogs",
          experienceYears: 15,
          totalLandAcres: 5.0,
          isGovtVerified: true,
          verifiedBadge: true,
          bio: "Jamnapari & Kanni goat farm with Rajapalayam & Chippiparai country dogs.",
          rating: 4.7,
          totalReviews: 15
        }
      }
    }
  });

  const buyer1 = await prisma.user.create({
    data: {
      email: "ramesh@gmail.com",
      password: hashedPw,
      name: "Ramesh Kumar",
      phone: "9876543213",
      role: "BUYER",
      district: "Coimbatore",
      village: "Pollachi",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      bio: "Organic farm enthusiast and buyer looking for high-quality native TN cattle and green fodder.",
      isVerified: true
    }
  });

  const admin1 = await prisma.user.create({
    data: {
      email: "admin@farm2buyer.tn",
      password: adminPw,
      name: "Farm2Buyer Administrator",
      phone: "9876543214",
      role: "ADMIN",
      district: "Chennai",
      village: "Nungambakkam",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      bio: "Official Farm2Buyer Marketplace Admin Overseeing Farmer Digital Passports & Verifications.",
      isVerified: true
    }
  });

  // Livestock Animals & Passports
  const animal1 = await prisma.animal.create({
    data: {
      animalId: "F2B-10842",
      farmerId: farmer1.id,
      categoryId: catMap.get("cow")!,
      name: "Purebred Kangayam Cow",
      breed: "Kangayam Native",
      ageYears: 4,
      ageMonths: 2,
      gender: "Female",
      weightKg: 420,
      milkDailyLiters: 8.5,
      vaccinationStatus: "Up to Date",
      healthStatus: "Healthy & Verified",
      photoUrl: "https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80",
      description: "Authentic Kangayam native cow. Calm temperament, high fat milk content (4.8%), zero health complaints. Ideal for organic dairy farming.",
      locationDistrict: "Erode",
      locationTaluk: "Perundurai",
      trustScore: 94,
      trustScoreReason: "Verified government record, 3 veterinary checkups logged, 100% vaccination compliance.",
      recommendedPrice: 66000,
      priceRangeMin: 62000,
      priceRangeMax: 70000,
      healthRecords: {
        create: [
          {
            recordDate: new Date("2026-06-15"),
            condition: "Routine Pregnancy & General Health Check",
            veterinarian: "Dr. K. Arumugam, B.V.Sc (TANUVAS Inspector)",
            treatment: "Multivitamin & Calcium Syrup",
            notes: "Clear lung sounds, active rumination, excelente condition."
          },
          {
            recordDate: new Date("2026-01-10"),
            condition: "Post-Calving Deworming",
            veterinarian: "Dr. P. Manikandan, TANUVAS",
            treatment: "Albendazole Oral Suspension",
            notes: "Successfully dewormed, healthy milk recovery."
          }
        ]
      },
      vaccinations: {
        create: [
          {
            vaccineName: "FMD (Foot & Mouth Disease)",
            dateAdministered: new Date("2026-03-12"),
            nextDueDate: new Date("2026-09-12"),
            administeredBy: "Erode Veterinary Dispensary"
          },
          {
            vaccineName: "Black Quarter (BQ)",
            dateAdministered: new Date("2025-11-20"),
            nextDueDate: new Date("2026-11-20"),
            administeredBy: "Erode Veterinary Dispensary"
          }
        ]
      }
    }
  });

  const animal2 = await prisma.animal.create({
    data: {
      animalId: "F2B-10843",
      farmerId: farmer2.id,
      categoryId: catMap.get("buffalo")!,
      name: "High Yield Murrah Buffalo",
      breed: "Murrah Cross",
      ageYears: 5,
      ageMonths: 0,
      gender: "Female",
      weightKg: 540,
      milkDailyLiters: 12.0,
      vaccinationStatus: "Up to Date",
      healthStatus: "Healthy & Verified",
      photoUrl: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80",
      description: "High milk yield Murrah buffalo in peak lactation period. 12 Liters/day guaranteed. Gentle disposition and eats normal green fodder.",
      locationDistrict: "Thanjavur",
      locationTaluk: "Orathanadu",
      trustScore: 91,
      trustScoreReason: "Farmer rating 4.8, TANUVAS medical record attached, 2 calves delivered smoothly.",
      recommendedPrice: 78000,
      priceRangeMin: 72000,
      priceRangeMax: 83000,
      healthRecords: {
        create: [
          {
            recordDate: new Date("2026-05-20"),
            condition: "Lactation Peak Assessment",
            veterinarian: "Dr. S. Sundaram, B.V.Sc",
            treatment: "Mineral Mixture Supplementation",
            notes: "Milk fat test result: 7.2%. Excellent milk output."
          }
        ]
      },
      vaccinations: {
        create: [
          {
            vaccineName: "Haemorrhagic Septicaemia (HS)",
            dateAdministered: new Date("2026-02-15"),
            administeredBy: "Thanjavur Animal Husbandry Department"
          }
        ]
      }
    }
  });

  const animal3 = await prisma.animal.create({
    data: {
      animalId: "F2B-10844",
      farmerId: farmer3.id,
      categoryId: catMap.get("goat")!,
      name: "Jamnapari Breeder Goat Pair",
      breed: "Jamnapari",
      ageYears: 2,
      ageMonths: 6,
      gender: "Male & Female Pair",
      weightKg: 65,
      milkDailyLiters: 2.5,
      vaccinationStatus: "Up to Date",
      healthStatus: "Healthy",
      photoUrl: "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=800&q=80",
      description: "Pair of premium Jamnapari goats. Male weighs 40kg, Female weighs 25kg. Excellent for meat and breeding farm setup.",
      locationDistrict: "Madurai",
      locationTaluk: "Usilampatti",
      trustScore: 88,
      trustScoreReason: "Fully vaccinated, clear growth records, verified farmer profile.",
      recommendedPrice: 24000,
      priceRangeMin: 22000,
      priceRangeMax: 26500,
      healthRecords: {
        create: [
          {
            recordDate: new Date("2026-04-10"),
            condition: "General Growth Check",
            veterinarian: "Dr. M. Rajan, B.V.Sc",
            treatment: "PPR Vaccine & Deworming",
            notes: "Healthy appetite and weight progression."
          }
        ]
      },
      vaccinations: {
        create: [
          {
            vaccineName: "PPR (Peste des Petits Ruminants)",
            dateAdministered: new Date("2026-01-18"),
            administeredBy: "Madurai Veterinary Hospital"
          }
        ]
      }
    }
  });

  // Create Listings
  await prisma.listing.create({
    data: {
      title: "Kangayam Milk Cow (4th Year, 8.5L/day)",
      titleTa: "காங்கேயம் கரவை பசு மாடு (4வது வயது, 8.5 லிட்டர்/நாள்)",
      description: "Pure Kangayam breed cow for sale. Very docile, easy to milk, healthy calf alongside. Located in Perundurai, Erode.",
      price: 68000,
      categoryId: catMap.get("cow")!,
      farmerId: farmer1.id,
      animalId: animal1.id,
      locationDistrict: "Erode",
      locationTaluk: "Perundurai",
      imagesJson: JSON.stringify(["https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80"]),
      status: "ACTIVE",
      isFeatured: true,
      priceRating: "FAIR",
      views: 142
    }
  });

  await prisma.listing.create({
    data: {
      title: "Murrah Buffalo - 12 Liters Milk Guarantee",
      titleTa: "முர்ரா எருமை - 12 லிட்டர் பால் உத்தரவாதம்",
      description: "Healthy 5 year old Murrah cross buffalo. 2nd lactation, 12L daily yield. High fat content.",
      price: 78000,
      categoryId: catMap.get("buffalo")!,
      farmerId: farmer2.id,
      animalId: animal2.id,
      locationDistrict: "Thanjavur",
      locationTaluk: "Orathanadu",
      imagesJson: JSON.stringify(["https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80"]),
      status: "ACTIVE",
      isFeatured: true,
      priceRating: "FAIR",
      views: 98
    }
  });

  await prisma.listing.create({
    data: {
      title: "Jamnapari Breeding Goat Pair (Madurai)",
      titleTa: "ஜமுனாபாரி வளர்ப்பு ஆடு ஜோடி (மதுரை)",
      description: "Healthy 2.5 year old Jamnapari breeding pair. High weight gain potential for goat farming.",
      price: 23500,
      categoryId: catMap.get("goat")!,
      farmerId: farmer3.id,
      animalId: animal3.id,
      locationDistrict: "Madurai",
      locationTaluk: "Usilampatti",
      imagesJson: JSON.stringify(["https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=800&q=80"]),
      status: "ACTIVE",
      isFeatured: false,
      priceRating: "LOW",
      views: 75
    }
  });

  await prisma.listing.create({
    data: {
      title: "Fresh Baled Paddy Straw (100 Bales Bundle)",
      titleTa: "இயற்கை வைக்கோல் கட்டுகள் (100 கட்டுகள்)",
      description: "Tractor compressed dry paddy straw bales from Thanjavur paddy fields. Moisture free, golden quality.",
      price: 3200,
      categoryId: catMap.get("paddy-straw")!,
      farmerId: farmer2.id,
      locationDistrict: "Thanjavur",
      locationTaluk: "Orathanadu",
      imagesJson: JSON.stringify(["https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"]),
      status: "ACTIVE",
      isFeatured: false,
      priceRating: "FAIR",
      views: 64
    }
  });

  await prisma.listing.create({
    data: {
      title: "Rajapalayam Pure Native Hound Dog",
      titleTa: "ராஜபாளையம் தூய நாட்டு நாய்",
      description: "Purebred Rajapalayam hound puppy. Excellent guard dog for farm & family, loyal, highly vigilant and healthy.",
      price: 12000,
      categoryId: catMap.get("country-dogs")!,
      farmerId: farmer3.id,
      locationDistrict: "Madurai",
      locationTaluk: "Usilampatti",
      imagesJson: JSON.stringify(["https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"]),
      status: "ACTIVE",
      isFeatured: true,
      priceRating: "FAIR",
      views: 180
    }
  });

  await prisma.listing.create({
    data: {
      title: "Super Napier Hybrid Grass Slips (1000 Sticks)",
      titleTa: "சூப்பர் நேப்பியர் புல் கரணைகள் (1000 குச்சிகள்)",
      description: "High protein (16-18%) fodder grass slips. 8 to 10 feet growth within 45 days. Fast shipping across TN.",
      price: 1800,
      categoryId: catMap.get("green-fodder")!,
      farmerId: farmer1.id,
      locationDistrict: "Erode",
      locationTaluk: "Perundurai",
      imagesJson: JSON.stringify(["https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80"]),
      status: "ACTIVE",
      isFeatured: false,
      priceRating: "FAIR",
      views: 55
    }
  });

  // Sample Chat Messages
  await prisma.message.create({
    data: {
      senderId: buyer1.id,
      receiverId: farmer1.id,
      text: "Vanakkam Muthusamy sir, is the Kangayam cow available for inspection this Sunday?",
      read: true
    }
  });

  await prisma.message.create({
    data: {
      senderId: farmer1.id,
      receiverId: buyer1.id,
      text: "Amam Ramesh, you are welcome to visit our farm in Perundurai. Animal Digital Passport F2B-10842 is verified.",
      read: true
    }
  });

  // Sample Review
  await prisma.review.create({
    data: {
      reviewerId: buyer1.id,
      farmerId: farmer1.id,
      rating: 5,
      comment: "Very honest farmer. The Digital Passport records matched the vet records 100%. Highly recommended!"
    }
  });

  // Seed Reference Historical Livestock Price Records for AI Estimator
  await prisma.priceHistory.createMany({
    data: [
      // COW
      { animalType: "Cow", breed: "Kangayam Native", age: 4, weight: 420, milkYield: 8.5, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Erode", finalPrice: 65000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Cow", breed: "Kangayam Native", age: 3, weight: 390, milkYield: 7.0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Namakkal", finalPrice: 58000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Cow", breed: "HF Cross", age: 5, weight: 480, milkYield: 14.0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Salem", finalPrice: 78000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Cow", breed: "Jersey Cross", age: 4, weight: 410, milkYield: 11.0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Coimbatore", finalPrice: 68000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Cow", breed: "Umblachery", age: 4, weight: 350, milkYield: 6.0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Thanjavur", finalPrice: 48000, isVerifiedSale: false, sourceLabel: "REFERENCE" },

      // BUFFALO
      { animalType: "Buffalo", breed: "Murrah Cross", age: 5, weight: 540, milkYield: 12.0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Thanjavur", finalPrice: 78000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Buffalo", breed: "Murrah Cross", age: 4, weight: 510, milkYield: 10.5, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Erode", finalPrice: 72000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Buffalo", breed: "Surti", age: 6, weight: 490, milkYield: 9.0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Dindigul", finalPrice: 62000, isVerifiedSale: false, sourceLabel: "REFERENCE" },

      // BULL
      { animalType: "Bull", breed: "Kangayam Native", age: 4, weight: 550, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Erode", finalPrice: 85000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Bull", breed: "Pulikulam Jallikattu", age: 3, weight: 420, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Madurai", finalPrice: 110000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Bull", breed: "Alambadi", age: 5, weight: 500, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Dharmapuri", finalPrice: 75000, isVerifiedSale: false, sourceLabel: "REFERENCE" },

      // GOAT
      { animalType: "Goat", breed: "Jamnapari", age: 2, weight: 65, milkYield: 2.5, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Madurai", finalPrice: 24000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Goat", breed: "Kanni Aadu", age: 2, weight: 35, milkYield: 1.5, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Tirunelveli", finalPrice: 14500, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Goat", breed: "Tellicherry", age: 1, weight: 28, milkYield: 1.0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Coimbatore", finalPrice: 12000, isVerifiedSale: false, sourceLabel: "REFERENCE" },

      // SHEEP
      { animalType: "Sheep", breed: "Mecheri", age: 2, weight: 38, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Salem", finalPrice: 16500, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Sheep", breed: "Ramanathapuram White", age: 2, weight: 34, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Madurai", finalPrice: 14000, isVerifiedSale: false, sourceLabel: "REFERENCE" },

      // HORSE
      { animalType: "Horse", breed: "Marwari Cross", age: 4, weight: 380, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Tiruppur", finalPrice: 125000, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Horse", breed: "Native TN Pony", age: 5, weight: 320, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Pudukkottai", finalPrice: 85000, isVerifiedSale: false, sourceLabel: "REFERENCE" },

      // PIG
      { animalType: "Pig", breed: "Large White Yorkshire", age: 1, weight: 90, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Erode", finalPrice: 14500, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Pig", breed: "Landrace Cross", age: 2, weight: 120, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Salem", finalPrice: 18000, isVerifiedSale: false, sourceLabel: "REFERENCE" },

      // HEN / CHICKEN
      { animalType: "Hen & Chicken", breed: "Country Naattu Kozhi", age: 1, weight: 2.2, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Namakkal", finalPrice: 850, isVerifiedSale: false, sourceLabel: "REFERENCE" },
      { animalType: "Hen & Chicken", breed: "Aseel Peruvidai", age: 1, weight: 3.5, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Erode", finalPrice: 2400, isVerifiedSale: false, sourceLabel: "REFERENCE" },

      // DUCK
      { animalType: "Duck", breed: "Kuttanad Native", age: 1, weight: 2.5, milkYield: 0, healthStatus: "Healthy", vaccinationStatus: "Up to Date", district: "Thanjavur", finalPrice: 650, isVerifiedSale: false, sourceLabel: "REFERENCE" }
    ]
  });

  console.log("✅ Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
