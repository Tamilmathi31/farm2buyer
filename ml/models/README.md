# Farm2Buyer Serialized ML Model Artifacts

This folder stores the exported machine learning model artifacts generated during training.

## Files

1. **`random_forest_pipeline.joblib`**
   - Binary serialization of the trained `sklearn.pipeline.Pipeline` object.
   - Combines preprocessing (`ColumnTransformer`, `StandardScaler`, `OneHotEncoder`) and `RandomForestRegressor(n_estimators=200)`.
   - Loaded by `ml/predict.py` and `ml/evaluate_model.py` using `joblib.load()`.

2. **`metrics.json`**
   - High-level evaluation metrics exported in JSON format.
   - Consumed directly by Express backend endpoint `GET /api/price-estimator/metrics` to display model transparency statistics to the user in the frontend.

### Sample `metrics.json`:
```json
{
  "model": "Random Forest Regressor",
  "version": "RF-v1.0",
  "n_estimators": 200,
  "mae": 3650.23,
  "rmse": 6352.26,
  "r2_score": 0.9845,
  "data_source_label": "SAMPLE/REFERENCE HISTORICAL DATA"
}
```
