import sqlite3
import os
import random
import datetime

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "backend", "prisma", "dev.db")

DISTRICTS = ["Erode", "Namakkal", "Salem", "Coimbatore", "Thanjavur", "Madurai", "Dindigul", "Tirunelveli", "Dharmapuri", "Tiruppur", "Pudukkottai"]

LIVESTOCK_CONFIG = {
    "Cow": {
        "breeds": ["Kangayam Native", "HF Cross", "Jersey Cross", "Umblachery", "Gir Cross", "Sahiwal Cross"],
        "genders": ["Female"],
        "age_range": (2, 8),
        "weight_range": (320, 520),
        "milk_range": (4.0, 18.0),
        "base_price": 45000,
        "milk_factor": 3200,
        "weight_factor": 45,
        "age_penalty": 1500
    },
    "Buffalo": {
        "breeds": ["Murrah Cross", "Surti", "Toda Native", "Bhadawari"],
        "genders": ["Female"],
        "age_range": (3, 9),
        "weight_range": (450, 650),
        "milk_range": (6.0, 16.0),
        "base_price": 52000,
        "milk_factor": 3800,
        "weight_factor": 50,
        "age_penalty": 1800
    },
    "Bull": {
        "breeds": ["Kangayam Native", "Pulikulam Jallikattu", "Alambadi", "Bargur Native", "Brahma Cross"],
        "genders": ["Male"],
        "age_range": (2, 7),
        "weight_range": (400, 650),
        "milk_range": (0.0, 0.0),
        "base_price": 60000,
        "milk_factor": 0,
        "weight_factor": 75,
        "age_penalty": 1200
    },
    "Goat": {
        "breeds": ["Kanni Aadu", "Jamnapari", "Tellicherry", "Kodi Aadu", "Salem Black"],
        "genders": ["Male", "Female"],
        "age_range": (1, 4),
        "weight_range": (25, 75),
        "milk_range": (0.5, 3.0),
        "base_price": 7000,
        "milk_factor": 1200,
        "weight_factor": 260,
        "age_penalty": 400
    },
    "Sheep": {
        "breeds": ["Mecheri", "Ramanathapuram White", "Vembur", "Kilakarsal"],
        "genders": ["Male", "Female"],
        "age_range": (1, 4),
        "weight_range": (25, 60),
        "milk_range": (0.0, 0.0),
        "base_price": 7500,
        "milk_factor": 0,
        "weight_factor": 270,
        "age_penalty": 350
    },
    "Horse": {
        "breeds": ["Marwari Cross", "Native TN Pony", "Kathiawari Cross"],
        "genders": ["Male", "Female"],
        "age_range": (2, 9),
        "weight_range": (280, 450),
        "milk_range": (0.0, 0.0),
        "base_price": 70000,
        "milk_factor": 0,
        "weight_factor": 180,
        "age_penalty": 2500
    },
    "Pig": {
        "breeds": ["Large White Yorkshire", "Landrace Cross", "Duroc Cross"],
        "genders": ["Male", "Female"],
        "age_range": (1, 3),
        "weight_range": (60, 150),
        "milk_range": (0.0, 0.0),
        "base_price": 6000,
        "milk_factor": 0,
        "weight_factor": 120,
        "age_penalty": 300
    },
    "Hen & Chicken": {
        "breeds": ["Country Naattu Kozhi", "Aseel Peruvidai", "Kadaknath", "Gramapriya"],
        "genders": ["Male", "Female"],
        "age_range": (1, 2),
        "weight_range": (1.5, 4.5),
        "milk_range": (0.0, 0.0),
        "base_price": 500,
        "milk_factor": 0,
        "weight_factor": 450,
        "age_penalty": 50
    },
    "Duck": {
        "breeds": ["Kuttanad Native", "Vigova", "Khaki Campbell"],
        "genders": ["Male", "Female"],
        "age_range": (1, 2),
        "weight_range": (1.8, 3.8),
        "milk_range": (0.0, 0.0),
        "base_price": 400,
        "milk_factor": 0,
        "weight_factor": 180,
        "age_penalty": 30
    }
}

HEALTH_STATUSES = ["Healthy", "Healthy", "Healthy", "Under Treatment", "Recovered"]
VACCINATION_STATUSES = ["Up to Date", "Up to Date", "Partial", "Pending"]

def generate_historical_data(records_per_type=60):
    """
    Generates realistic historical price records for Tamil Nadu agricultural market.
    """
    if not os.path.exists(DB_PATH):
        print(f"Error: Database file not found at {DB_PATH}")
        return

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # Check existing count
    cursor.execute("SELECT COUNT(*) FROM PriceHistory")
    existing_count = cursor.fetchone()[0]
    print(f"Existing records in PriceHistory: {existing_count}")

    inserted = 0
    records = []

    for animal_type, config in LIVESTOCK_CONFIG.items():
        for _ in range(records_per_type):
            breed = random.choice(config["breeds"])
            gender = random.choice(config["genders"])
            age = random.randint(config["age_range"][0], config["age_range"][1])
            weight = round(random.uniform(config["weight_range"][0], config["weight_range"][1]), 1)
            milk = round(random.uniform(config["milk_range"][0], config["milk_range"][1]), 1) if config["milk_range"][1] > 0 else 0.0
            district = random.choice(DISTRICTS)
            health = random.choice(HEALTH_STATUSES)
            vac = random.choice(VACCINATION_STATUSES)

            # Realistic pricing model with random variance for ML training target
            base = config["base_price"]
            price = base + (milk * config["milk_factor"]) + (weight * config["weight_factor"]) - (age * config["age_penalty"])
            
            # Premium for special breeds
            if "Kangayam" in breed or "Jallikattu" in breed or "Marwari" in breed:
                price *= 1.25
            elif "HF" in breed or "Murrah" in breed:
                price *= 1.15
            elif "Kadaknath" in breed or "Aseel" in breed:
                price *= 1.4

            if health == "Under Treatment":
                price *= 0.85

            # Noise / market fluctuation (+- 8%)
            fluctuation = random.uniform(0.92, 1.08)
            final_price = round(price * fluctuation)
            
            # Step rounding
            step = 50 if "Hen" in animal_type or "Duck" in animal_type else 500
            final_price = int(round(final_price / step) * step)
            final_price = max(step * 5, final_price)

            # Random ID
            record_id = f"ph-{random.randint(100000, 999999)}"
            is_verified = random.choice([True, False, True]) # 66% verified sales
            source = "FARM2BUYER_VERIFIED" if is_verified else "SAMPLE/REFERENCE DATA"

            records.append((
                record_id, animal_type, breed, age, weight, milk,
                health, vac, district, final_price,
                datetime.datetime.now().isoformat(),
                1 if is_verified else 0,
                source,
                datetime.datetime.now().isoformat()
            ))

    cursor.executemany("""
        INSERT INTO PriceHistory (
            id, animalType, breed, age, weight, milkYield,
            healthStatus, vaccinationStatus, district, finalPrice,
            saleDate, isVerifiedSale, sourceLabel, createdAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, records)

    conn.commit()
    cursor.execute("SELECT COUNT(*) FROM PriceHistory")
    new_count = cursor.fetchone()[0]
    conn.close()

    print(f"Successfully generated {len(records)} realistic training records.")
    print(f"Total PriceHistory records in database now: {new_count}")

if __name__ == "__main__":
    generate_historical_data()
