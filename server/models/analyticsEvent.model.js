
import mongoose from "mongoose";

const analyticsEventSchema = new mongoose.Schema(
  {
    visitorId: {
      type: String,
      required: true,
      index: true,
    },

    eventType: {
      type: String,
      enum: ["page_view"],
      default: "page_view",
      index: true,
    },

    page: {
      type: String,
      required: true,
      maxlength: 300,
    },
  },
  {
    timestamps: true,
  }
);


analyticsEventSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 400 * 24 * 60 * 60 }
);

const AnalyticsEventModel = mongoose.model(
  "AnalyticsEvent",
  analyticsEventSchema
);

export default AnalyticsEventModel;
