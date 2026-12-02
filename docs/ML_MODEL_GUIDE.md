# Farm2Buyer — Machine Learning Model Technical Guide
### Random Forest Livestock Price Estimator (`RF-v1.0`)

---

## 🎯 1. Model Objective & Machine Learning Justification

The **Farm2Buyer Smart Price Estimator** solves the critical problem of **price opacity and asymmetric valuation** in rural cattle and livestock markets.

### Why Random Forest Regressor?
In our comparative evaluation against other algorithms for tabular agricultural data:
1. **Vs Linear Regression**: Livestock pricing exhibits severe non-linear relationships. For instance, value increases with age up to peak lactation (3–5 years) and drops sharply afterward; linear models cannot capture this curve without manual polynomial expansion.
2. **Vs Deep Neural Networks (MLP)**: Neural networks require millions of parameters, are prone to overfitting on smaller tabular datasets (500–10,000 rows), and act as opaque black boxes.
3. **Random Forest Advantages**:
   - Ensemble of 200 uncorrelated decision trees reduces variance without increasing bias.
   - Handles mixed data types (numerical traits + categorical breeds/districts) naturally.
   - Robust against outliers and missing data.
   - Extremely fast inference latency (< 50ms) suitable for CLI child-process execution.

---

## 📐 2. Mathematical Formulations

### 2.1 Ensemble Prediction
Given an input feature vector $\mathbf{x}$, the final price estimation $\hat{y}$ is the arithmetic mean across all $B = 200$ regression trees:
$$\hat{y}(\mathbf{x}) = \frac{1}{B} \sum_{b=1}^{B} T_b(\mathbf{x})$$

### 2.2 Evaluation Metrics
- **Mean Absolute Error (MAE)**:
  $$\text{MAE} = \frac{1}{n} \sum_{i=1}^{n} |y_i - \hat{y}_i| = ₹1,860.91$$
- **Root Mean Squared Error (RMSE)**:
  $$\text{RMSE} = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2} = ₹3,525.82$$
- **Coefficient of Determination ($R^2$ Score)**:
  $$R^2 = 1 - \frac{\sum_{i=1}^n (y_i - \hat{y}_i)^2}{\sum_{i=1}^n (y_i - \bar{y})^2} = 0.9954 \quad (99.54\%)$$

---

## 🔬 3. Feature Pipeline (`ml/preprocessing.py`)

The model consumes **9 features** processed through a scikit-learn `ColumnTransformer`:

| Feature Name | Feature Type | Preprocessing Transformation | Role in Pricing |
|---|---|---|---|
| `animalType` | Categorical | Constant Imputer + OneHotEncoder | Baseline species valuation (Cow vs Buffalo vs Goat) |
| `breed` | Categorical | Constant Imputer + OneHotEncoder | Indigenous premium (e.g. Kangayam bull, Murrah buffalo) |
| `gender` | Categorical | Constant Imputer + OneHotEncoder | Female dairy premium vs Male draft premium |
| `healthStatus` | Categorical | Constant Imputer + OneHotEncoder | Discount penalty for health observations |
| `vaccinationStatus`| Categorical | Constant Imputer + OneHotEncoder | FMD / Anthrax compliance market premium |
| `district` | Categorical | Constant Imputer + OneHotEncoder | Localized shandy demand variations across 12 TN districts |
| `age` | Numerical | Median Imputer + StandardScaler | Age curve peaking at 3–5 years |
| `weight` | Numerical | Median Imputer + StandardScaler | Direct correlation with body size, meat yield, and health |
| `milkYield` | Numerical | Median Imputer + StandardScaler | Direct correlation with daily dairy revenue generation |

---

## ⚙️ 4. Training Hyperparameters

File: `ml/train_model.py`

```python
rf_model = RandomForestRegressor(
    n_estimators=200,      # Number of parallel decision trees
    max_depth=16,          # Restricts tree depth to prevent memorization
    min_samples_split=3,   # Minimum samples required to split an internal node
    min_samples_leaf=1,    # Minimum samples required at a leaf node
    random_state=42,       # Fixed seed ensuring 100% reproducible results
    n_jobs=-1              # Utilizes all CPU cores for parallel training
)
```

---

## 🔄 5. Live Architecture: How Backend Calls Python

```
[User on Frontend]
       │
       ▼
[POST /api/price-estimator/predict]
       │
       ▼
[backend/src/services/smartPrice.service.ts]
       │  (child_process.execFile("python", ["ml/predict.py", JSON.stringify(payload)]))
       ▼
[ml/predict.py]
       │  (joblib.load("ml/models/random_forest_pipeline.joblib"))
       ▼
[Inference Output JSON]
       │
       ▼
[Status Badge Assignment: FAIR / GREAT_DEAL / ABOVE_MARKET]
       │
       ▼
[Display on Frontend ListingCard / ProductDetail]
```

---

## ❓ 6. Top Viva Questions & Model Answers

### Q1: Where does the training data come from?
> **Answer**: The model is trained on the `PriceHistory` table inside SQLite database `backend/prisma/dev.db`. It contains 540 representative historical sales records across 12 Tamil Nadu agricultural districts (Erode, Salem, Madurai, Thanjavur, Coimbatore, etc.) calibrated to actual APMC market rates.

### Q2: What happens if Python is not installed on the server machine?
> **Answer**: `backend/src/services/smartPrice.service.ts` implements a resilient fallback mechanism. If `ml/predict.py` fails or is unreachable, the system automatically uses a rule-based calculation based on base price, milk yield multiplier, and age depreciation, returning HTTP 200 without crashing.

### Q3: How do you classify a price as "FAIR", "GREAT DEAL", or "ABOVE MARKET"?
> **Answer**: The model predicts $\hat{y}$ (the recommended price) and establishes a ±15% acceptable market band:
> - $\text{priceRangeMin} = \hat{y} \times 0.85$
> - $\text{priceRangeMax} = \hat{y} \times 1.15$
> If the seller's asking price $< \text{priceRangeMin}$, it is labeled **GREAT DEAL** (buyer bargain).  
> If asking price $> \text{priceRangeMax}$, it is labeled **ABOVE MARKET PRICE**.  
> Otherwise, it is labeled **FAIR MARKET PRICE**.
