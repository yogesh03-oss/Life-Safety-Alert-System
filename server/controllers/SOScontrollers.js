import SOS from "../models/SOS.js";




//  Get All SOS
export const getAllSOS = async (req, res) => {
  try {
    const sosList = await SOS.find().sort({ createdAt: -1 });
    res.json(sosList);
  } catch (error) {
    res.status(500).json({ message: "Error fetching SOS" });
  }
};

//  Update Status
export const updateStatus = async (req, res) => {
  try {
    const updated = await SOS.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "SOS not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating status" });
  }
}



// Get pending SOS
export const getPendingSOS = async (req, res) => {
  const sosList = await SOS.find({ status: "PENDING" });
  res.json(sosList);
};

// Accept SOS
export const acceptSOS = async (req, res) => {
  const { adminId } = req.body;

  const sos = await SOS.findById(req.params.id);
  if (sos.status !== "PENDING")
    return res.status(400).json({ message: "Already handled" });

  sos.status = "ACCEPTED";
  sos.acceptedBy = adminId;
  await sos.save();

  res.json({ message: "SOS accepted", sos });
};

// Reject SOS
export const rejectSOS = async (req, res) => {
  const { adminId } = req.body;

  const sos = await SOS.findById(req.params.id);
  sos.rejectedBy.push(adminId);
  await sos.save();

  res.json({ message: "SOS rejected" });
};


export const userlocation = async (req, res) => {
  try {
    const sos = await SOS.findById(req.params.id);

    if (!sos) {
      return res.status(404).json({ message: "SOS not found" });
    }

    res.json(sos);
  } catch (error) {
    res.status(500).json({ message: "Error fetching location" });
  }
};

// export const createSOS = async (req, res) => {
//   const { userId, lat, lng } = req.body;

//   const sos = await SOS.create({
//     userId,
//     userName: userName || "Unknown User",
//     phone: phone || "N/A",
//     location: { lat, lng },
//   });

//   res.status(201).json({
//     message: "SOS sent successfully",
//     sos,
//   });
// };

export const createSOS = async (req, res) => {
  try {
    const { userId, userName, phone, lat, lng } = req.body;

    // Validation
    if (!userId || !lat || !lng) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const sos = await SOS.create({
      userId,
      userName: userName || "Unknown User",
      phone: phone || "N/A",
      location: {
        lat: Number(lat),
        lng: Number(lng),
      },
      status: "PENDING",
    });

    res.status(201).json({
      message: "SOS created successfully",
      sos,
    });

  } catch (error) {
    console.error("CREATE SOS ERROR:", error);
    res.status(500).json({
      message: "Server error while creating SOS",
      error: error.message,
    });
  }
};

/* ================================
   LIVE LOCATION UPDATE
================================ */
export const updateLiveLocation = async (req, res) => {
  try {
    const { lat, lng } = req.body;

    const sos = await SOS.findByIdAndUpdate(
      req.params.id,
      {
        location: {
          lat: Number(lat),
          lng: Number(lng),
        },
      },
      { new: true }
    );

    const io = req.app.get("io");
    io.emit("locationUpdate", sos);

    res.json(sos);
  } catch (error) {
    res.status(500).json({ message: "Live update failed" });
  }
};