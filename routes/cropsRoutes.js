const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/auth");
const validateCrop = require("../middleware/validateCrop");
const validateObjectId = require("../middleware/validateObjectId");
const { 
  getAllCrops, 
  createCrop, 
  getCropById, 
  updateCrop, 
  deleteCrop 
} = require("../controllers/cropController");

router.use(requireAuth);


router.get("/", getAllCrops);
router.get("/:id", validateObjectId, getCropById);
router.post("/", validateCrop, createCrop);
router.put("/:id", validateObjectId, updateCrop);
router.delete("/:id", validateObjectId, deleteCrop);

module.exports = router;