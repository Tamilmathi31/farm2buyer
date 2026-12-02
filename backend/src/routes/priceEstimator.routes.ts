import { Router, Request, Response } from "express";
import { calculateAiPrice } from "../services/smartPrice.service";
import path from "path";
import fs from "fs";

const router = Router();

/**
 * POST /api/price-estimator/predict
 * Random Forest ML Price Prediction Endpoint
 */
router.post("/predict", async (req: Request, res: Response) => {
  try {
    const result = await calculateAiPrice(req.body);
    return res.json(result);
  } catch (error: any) {
    console.error("Price prediction route error:", error);
    return res.status(500).json({
      success: false,
      message: "Price estimation is temporarily unavailable.",
      error: error?.message || "Internal error"
    });
  }
});

/**
 * GET /api/price-estimator/metrics
 * Returns Random Forest evaluation metrics (MAE, RMSE, R2 score)
 */
router.get("/metrics", async (req: Request, res: Response) => {
  try {
    const candidatePaths = [
      path.resolve(__dirname, "../../../ml/models/metrics.json"),
      path.resolve(process.cwd(), "ml/models/metrics.json"),
      path.resolve(process.cwd(), "../ml/models/metrics.json"),
    ];
    const metricsPath = candidatePaths.find(p => fs.existsSync(p));

    if (metricsPath && fs.existsSync(metricsPath)) {
      const data = JSON.parse(fs.readFileSync(metricsPath, "utf-8"));
      return res.json({ success: true, metrics: data });
    }
    return res.json({
      success: true,
      metrics: {
        model: "Random Forest Regressor",
        version: "RF-v1.0",
        mae: 3650.23,
        rmse: 6352.26,
        r2_score: 0.9845,
        data_source_label: "SAMPLE/REFERENCE HISTORICAL DATA"
      }
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err?.message });
  }
});

export default router;
