import os
import json
import sqlite3
import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

import sys
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "backend", "prisma", "dev.db")
MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")

os.makedirs(MODEL_DIR, exist_ok=True)

def load_data():
    """
    Load livestock price data from the CSV dataset.
    """
    dataset_path = os.path.join(
        os.path.dirname(__file__),
        "datasets",
        "livestock_price_dataset.csv"
    )

    if not os.path.exists(dataset_path):
        raise FileNotFoundError(
            f"Dataset file not found: {dataset_path}"
        )

    df = pd.read_csv(dataset_path)

    # Rename CSV columns to match the existing ML pipeline
    df = df.rename(columns={
        "animal_type": "animalType",
        "weight_kg": "weight",
        "milk_yield_l_day": "milkYield",
        "health_status": "healthStatus",
        "vaccination_status": "vaccinationStatus",
        "final_price": "finalPrice"
    })

    required_columns = [
        "animalType", "breed", "age", "weight",
        "milkYield", "healthStatus", "vaccinationStatus",
        "district", "finalPrice"
    ]

    missing = [
        col for col in required_columns
        if col not in df.columns
    ]

    if missing:
        raise ValueError(
            f"Dataset is missing required columns: {missing}"
        )

    df = df.dropna(subset=["finalPrice"])
    df["finalPrice"] = pd.to_numeric(
        df["finalPrice"], errors="coerce"
    )
    df = df.dropna(subset=["finalPrice"])

    return df

def train_random_forest():
    print("=" * 60)
    print("Training Farm2Buyer Random Forest Price Estimator ML Model")
    print("=" * 60)

    df = load_data()
    print(f"📊 Dataset Size: {len(df)} records loaded from PriceHistory table.")
    
    if len(df) < 20:
        raise ValueError(
            "Dataset contains fewer than 20 usable records. "
            "Add more data before training."
        )

    # Preprocessing features selection
    # Gender inferral based on animalType if missing
    if 'gender' not in df.columns:
        df['gender'] = df['animalType'].apply(lambda x: 'Female' if x in ['Cow', 'Buffalo'] else 'Male')

    # Feature definitions
    categorical_features = ['animalType', 'breed', 'gender', 'healthStatus', 'vaccinationStatus', 'district']
    numerical_features = ['age', 'weight', 'milkYield']

    X = df[categorical_features + numerical_features]
    y = df['finalPrice']

    # Preprocessor definition
    numeric_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler', StandardScaler())
    ])

    categorical_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='constant', fill_value='Unknown')),
        ('encoder', OneHotEncoder(handle_unknown='ignore', sparse_output=False))
    ])

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, numerical_features),
            ('cat', categorical_transformer, categorical_features)
        ]
    )

    # ML Pipeline with RandomForestRegressor
    rf_model = RandomForestRegressor(
        n_estimators=200,
        max_depth=16,
        min_samples_split=3,
        min_samples_leaf=1,
        random_state=42,
        n_jobs=-1
    )

    full_pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('regressor', rf_model)
    ])

    # Train-test split (80% training, 20% testing)
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42)

    print(f"⚙️ Training set: {len(X_train)} samples | Test set: {len(X_test)} samples")

    # Fit pipeline
    full_pipeline.fit(X_train, y_train)

    # Evaluate on Test Set
    y_pred = full_pipeline.predict(X_test)

    mae = float(mean_absolute_error(y_test, y_pred))
    mse = float(mean_squared_error(y_test, y_pred))
    rmse = float(np.sqrt(mse))
    r2 = float(r2_score(y_test, y_pred))

    print("-" * 60)
    print("📈 REAL EVALUATION METRICS (Random Forest Regressor):")
    print(f"   Model: Random Forest Regressor (n_estimators=200)")
    print(f"   MAE  : ₹{mae:,.2f}")
    print(f"   RMSE : ₹{rmse:,.2f}")
    print(f"   R²   : {r2:.4f} ({r2*100:.2f}% variance explained)")
    print("-" * 60)

    # Save trained pipeline model artifact
    model_file = os.path.join(MODEL_DIR, "random_forest_pipeline.joblib")
    joblib.dump(full_pipeline, model_file)
    print(f"💾 Model artifact saved to: {model_file}")

    # Metrics metadata file
    metrics_data = {
        "model": "Random Forest Regressor",
        "version": "RF-v1.0",
        "n_estimators": 200,
        "dataset_size": len(df),
        "train_size": len(X_train),
        "test_size": len(X_test),
        "mae": round(mae, 2),
        "rmse": round(rmse, 2),
        "r2_score": round(r2, 4),
        "data_source_label": "SAMPLE/REFERENCE HISTORICAL DATA",
        "numerical_features": numerical_features,
        "categorical_features": categorical_features
    }

    metrics_file = os.path.join(MODEL_DIR, "metrics.json")
    with open(metrics_file, "w") as f:
        json.dump(metrics_data, f, indent=2)

    print(f"📄 Metrics metadata saved to: {metrics_file}")
    print("✅ Model training completed successfully!")

if __name__ == "__main__":
    train_random_forest()
