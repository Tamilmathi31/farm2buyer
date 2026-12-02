# Farm2Buyer Historical Livestock Dataset

The training dataset is maintained in SQLite table `PriceHistory` inside `backend/prisma/dev.db`.

## Schema Attributes

| Column | Type | Description |
|---|---|---|
| `id` | String (UUID) | Unique record identifier |
| `animalType` | String | Animal species (Cow, Buffalo, Goat, Bull, Horse, Hen & Chicken, Duck, etc.) |
| `breed` | String | Specific Tamil Nadu breed (Kangayam, Murrah, Jamnapari, Umblachery, etc.) |
| `gender` | String | Biological gender (Female / Male) |
| `age` | Float | Age in years |
| `weight` | Float | Body mass in kilograms |
| `milkYield` | Float | Milk production in Liters / Day (Cow & Buffalo only) |
| `healthStatus` | String | Medical assessment (Healthy, Minor Observation) |
| `vaccinationStatus` | String | Vaccination state (Up to Date, Partially Vaccinated) |
| `district` | String | Tamil Nadu agricultural market location (Erode, Salem, Madurai, etc.) |
| `finalPrice` | Float | Verified historical transaction sale price in INR (₹) |
| `sourceLabel` | String | Audit tag: `SAMPLE/REFERENCE HISTORICAL DATA` |

## Regenerating Data
To regenerate the reference historical sales dataset, run:
```bash
python ml/dataset_generator.py
```
This inserts realistic records matching Tamil Nadu APMC / shandy benchmark rates.
