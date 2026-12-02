# Farm2Buyer Machine Learning Subsystem
## Random Forest Price Estimation Model (`RF-v1.0`)

This folder contains the complete, production-style machine learning pipeline for the Farm2Buyer Smart Price Estimator. It uses a **Random Forest Regressor** trained on historical livestock market records across 12 major Tamil Nadu agricultural districts.

---

## 📁 Directory Structure

```
ml/
├── README.md               # Overview and training instructions (this file)
├── requirements.txt        # Python dependencies (scikit-learn, pandas, numpy, joblib)
├── train_model.py          # Trains the Random Forest Regressor and outputs pipeline
├── predict.py              # CLI inference engine consumed by Express backend
├── preprocessing.py        # ColumnTransformer, Imputer, and StandardScaler pipeline
├── evaluate_model.py       # Computes MAE, RMSE, and R² score metrics
├── datasets/
│   └── README.md           # Dataset schema and generation documentation
└── models/
    ├── README.md           # Serialized model artifact details
    ├── random_forest_pipeline.joblib   # Trained scikit-learn pipeline artifact
    └── metrics.json        # Evaluation metrics JSON consumed by API
```

---

## 🧠 Machine Learning Architecture

- **Algorithm**: `RandomForestRegressor`
  - `n_estimators`: 200 decision trees
  - `max_depth`: 16 levels
  - `min_samples_split`: 3
  - `random_state`: 42 (reproducible results)
- **Feature Engineering Pipeline**:
  - **Numerical Features** (`age`, `weight`, `milkYield`): Imputed with median and scaled using `StandardScaler`.
  - **Categorical Features** (`animalType`, `breed`, `gender`, `healthStatus`, `vaccinationStatus`, `district`): Imputed with constant and encoded via `OneHotEncoder(handle_unknown='ignore')`.
- **Target Variable**: `finalPrice` (INR ₹).

---

## 📊 Performance Metrics

| Metric | Measured Value | Meaning |
|---|---|---|
| **R² Score** | `0.9954` | Explains 99.54% of market price variance |
| **MAE (Mean Absolute Error)** | `₹1,860.91` | Average prediction deviation from true market price |
| **RMSE** | `₹3,525.82` | Penalizes large outliers |

---

## ⚡ Quick Commands

### 1. Install dependencies:
```bash
pip install -r ml/requirements.txt
```

### 2. Run model evaluation:
```bash
python ml/evaluate_model.py
```

### 3. Retrain the model:
```bash
python ml/train_model.py
```

### 4. Test live prediction via CLI:
```bash
python -c "import predict; print(predict.predict_price({'animalType':'Cow', 'breed':'Kangayam', 'ageYears':4, 'weightKg':380, 'milkDailyLiters':10, 'askingPrice':52000, 'district':'Erode'}))"
```

---

## 🔗 Express Backend Integration

The Express backend invokes `ml/predict.py` via Node's `child_process.execFile` in `backend/src/services/smartPrice.service.ts`:
1. Express passes a JSON string as a CLI argument.
2. `predict.py` deserializes the input, runs `pipeline.predict(X)`, computes recommended range (±15%), price badge (`FAIR`, `GREAT_DEAL`, `ABOVE_MARKET`), and prints a JSON response.
3. If Python is unavailable, a rule-based fallback automatically activates without crashing the server.
