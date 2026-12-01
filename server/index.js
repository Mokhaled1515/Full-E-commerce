import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import morgan from "morgan";
import helmet from "helmet";
import connectDB from "./config/connectDB.js";
import userRouter from "./route/user.route.js";
import CategoryRouter from "./route/category.route.js";
import uploadRouter from "./route/upload.route.js";
import subCategoryRouter from "./route/SubCategoryRoute.js";
import productRouter from "./route/product.model.js";
import cartRouter from "./route/cart.route.js";
import addressRouter from "./route/address.route.js";
import orderRouter from "./route/order.route.js";
import analyticsRouter from "./route/analytics.route.js";

console.log(
  "SECRET_KEY_ACCESS_TOKEN exists:",
  !!process.env.SECRET_KEY_ACCESS_TOKEN
);


const app = express();
app.use(
  cors({
    credentials: true,
    origin: process.env.FRONTEND_URL,
  }),
);
// Stripe Webhook must receive the raw request body
app.use(
  "/api/order/webhook",
  express.raw({ type: "application/json" })
);
app.use(express.json());
app.use(cookieParser());
app.use(morgan());

app.use(
  helmet({
    crossOriginResourcePolicy: false,
    // contentSecurityPolicy: false,
  }),
);


const PORT = process.env.PORT || 8080;

app.get("/", (request, response) => {
  ///server to client
  response.json({
    message: "Server is running " + PORT,
  });
});

app.use("/api/user", userRouter);
app.use("/api/category", CategoryRouter);
app.use("/api/file", uploadRouter);
app.use("/api/subcategory", subCategoryRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/address", addressRouter);
app.use("/api/order", orderRouter);
app.use("/api/analytics", analyticsRouter);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is running", PORT);
  });
});
