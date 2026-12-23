import mongoose from "mongoose";

const sosSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    userName: {
      type: String,
     
    },
    phone: {
      type: String,
    },
    location: {
      lat: {
        type: Number,
        required: true,
      },
      lng: {
        type: Number,
        required: true,
      },
    },
    status: {
      type: String,
      enum: ["PENDING", "ACCEPTED", "CLOSED"],
      default: "PENDING",
    },
    acceptedBy: {
      type: String,
    },
    rejectedBy: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("SOS", sosSchema);