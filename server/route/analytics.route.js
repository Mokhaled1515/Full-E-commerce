
import { Router } from "express";

import auth from "../middlewere/auth.js";
import { admin } from "../middlewere/Admin.js";

import {
  trackPageViewController,
  getWebsiteStatisticsController,
} from "../controllers/analytics.controller.js";

const analyticsRouter = Router();

analyticsRouter.post("/track", trackPageViewController);

analyticsRouter.get(
  "/overview",
  auth,
  admin,
  getWebsiteStatisticsController
);

export default analyticsRouter;
