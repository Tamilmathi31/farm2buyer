import sys
import os
import json
import joblib
import pandas as pd
import numpy as np

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
PIPELINE_PATH = os.path.join(MODEL_DIR, "random_forest_pipeline.joblib")
METRICS_PATH = os.path.join(MODEL_DIR, "metrics.json")

def predict_price(input_data):
    if not os.path.exists(PIPELINE_PATH):
        # Auto train if model missing
        try:
            from train_model import train_random_forest
            train_random_forest()
        except Exception as e:
            return {
                "success": False,
                "error": f"ML Model missing and auto-train failed: {str(e)}"
            }

    try:
        pipeline = joblib.load(PIPELINE_PATH)
        metrics = {}
        if os.path.exists(METRICS_PATH):
            with open(METRICS_PATH, "r") as f:
                metrics = json.load(f)
    except Exception as e:
        return {"success": False, "error": f"Failed loading model: {str(e)}"}

    # Extract input fields with fallback defaults
    animal_type = str(input_data.get("animalType") or input_data.get("categorySlug") or "Cow").strip().title()
    if animal_type.lower() == "hen-chicken" or animal_type.lower() == "chicken":
        animal_type = "Hen & Chicken"
    elif animal_type.lower() == "country-dogs":
        animal_type = "Country Dogs"

    breed = str(input_data.get("breed") or "Native").strip()
    gender = str(input_data.get("gender") or ("Female" if animal_type in ["Cow", "Buffalo"] else "Male")).strip().title()
    
    try:
        age = float(input_data.get("ageYears") or input_data.get("age") or 3.0)
    except:
        age = 3.0

    try:
        weight = float(input_data.get("weightKg") or input_data.get("weight") or 300.0)
    except:
        weight = 300.0

    try:
        milk = float(input_data.get("milkDailyLiters") or input_data.get("milkYield") or 0.0)
    except:
        milk = 0.0

    health_status = str(input_data.get("healthStatus") or "Healthy").strip()
    vaccination_status = str(input_data.get("vaccinationStatus") or "Up to Date").strip()
    district = str(input_data.get("district") or input_data.get("locationDistrict") or "Erode").strip()

    asking_price = float(input_data.get("askingPrice") or input_data.get("price") or 0.0)

    # DataFrame matching training features order
    input_df = pd.DataFrame([{
        "animalType": animal_type,
        "breed": breed,
        "gender": gender,
        "healthStatus": health_status,
        "vaccinationStatus": vaccination_status,
        "district": district,
        "age": age,
        "weight": weight,
        "milkYield": milk
    }])

    # ML Inference
    predicted_val = float(pipeline.predict(input_df)[0])

    # Tree standard deviation spread calculation for prediction interval
    try:
        preprocessor = pipeline.named_steps['preprocessor']
        regressor = pipeline.named_steps['regressor']
        X_trans = preprocessor.transform(input_df)
        tree_preds = [float(tree.predict(X_trans)[0]) for tree in regressor.estimators_]
        std_dev = float(np.std(tree_preds))
    except Exception:
        std_dev = predicted_val * 0.06

    step = 50 if ("Hen" in animal_type or "Duck" in animal_type) else 500
    predicted_price = int(round(predicted_val / step) * step)

    # Error margin calculation
    mae = float(metrics.get("mae", 3500.0))
    margin = max(std_dev * 1.5, mae, predicted_price * 0.05)
    
    price_range_min = int(max(step * 5, round((predicted_price - margin) / step) * step))
    price_range_max = int(round((predicted_price + margin) / step) * step)

    # Determine status & seller insights based on asking price comparison
    price_rating = "FAIR"
    buyer_status = "FAIR MARKET PRICE"
    seller_insight = "Your asking price aligns well with current estimated market valuation."

    if asking_price > 0:
        if asking_price < price_range_min:
            price_rating = "GREAT_DEAL"
            buyer_status = "GREAT DEAL"
            seller_insight = f"Your asking price (₹{int(asking_price):,}) is below the estimated market range (₹{price_range_min:,} – ₹{price_range_max:,}). Consider reviewing your price."
        elif asking_price > price_range_max:
            price_rating = "ABOVE_MARKET"
            buyer_status = "ABOVE MARKET PRICE"
            seller_insight = f"Your asking price (₹{int(asking_price):,}) is above the estimated market range (₹{price_range_min:,} – ₹{price_range_max:,}) based on animal traits and market historical data."
        else:
            price_rating = "FAIR"
            buyer_status = "FAIR MARKET PRICE"
            seller_insight = f"Your asking price (₹{int(asking_price):,}) is within the estimated fair market range."

    return {
        "success": True,
        "predictedPrice": predicted_price,
        "priceRangeMin": price_range_min,
        "priceRangeMax": price_range_max,
        "priceRating": price_rating,
        "buyerStatus": buyer_status,
        "sellerInsight": seller_insight,
        "model": "Random Forest Regressor",
        "modelVersion": metrics.get("version", "RF-v1.0"),
        "metrics": {
            "mae": metrics.get("mae"),
            "rmse": metrics.get("rmse"),
            "r2": metrics.get("r2_score")
        },
        "dataSource": metrics.get("data_source_label", "SAMPLE/REFERENCE HISTORICAL DATA")
    }

if __name__ == "__main__":
    try:
        if len(sys.argv) > 1:
            raw_input = sys.argv[1]
        else:
            raw_input = sys.stdin.read()

        data = json.loads(raw_input) if raw_input.strip() else {}
        result = predict_price(data)
        print(json.dumps(result))
    except Exception as err:
        print(json.dumps({"success": False, "error": str(err)}))
