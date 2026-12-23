import express from "express";
import {
  createSOS,
  getPendingSOS,
  acceptSOS,
  rejectSOS,
  updateStatus,
  getAllSOS,
  userlocation,
  updateLiveLocation
} from "../controllers/SOScontrollers.js";

const router = express.Router();

router.post("/create", createSOS);
router.get("/pending", getPendingSOS);
router.post("/accept/:id", acceptSOS);
router.post("/reject/:id", rejectSOS);
router.put("/:id/status", updateStatus);
router.get("/", getAllSOS);
router.get("/location/:id", userlocation);
router.post("/live-location/:id", updateLiveLocation);


export default router;
