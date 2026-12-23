import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import sosRoutes from "./routers/sosRoutes.js";
import dotenv from "dotenv";

dotenv.config();


connectDB();

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/sos", sosRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server running on http://0.0.0.0:${PORT}`)
);
