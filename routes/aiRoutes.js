import express from "express";
import protect from "../middllewares/authMiddleware.js";

import { enhanceContent, enhanceProfessionalSummary, uploadResume } from "../controllers/aiController.js";

const aiRouter=express.Router();

aiRouter.post('/enhance-pro-sum',protect,enhanceProfessionalSummary);
aiRouter.post('/enhance-content',protect,enhanceContent);

aiRouter.post('/upload-resume',protect,uploadResume);

export default aiRouter