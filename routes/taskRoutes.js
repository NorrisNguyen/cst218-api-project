const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/auth");
const validateEntry = require("../middleware/validateEntry");

// Import controller functions (you will create these next)
const {
  getAllItems,
  createItem,
  updateItem,
  deleteItem
} = require("../controllers/taskController");

router.use(requireAuth);

// Example routes
router.get("/", getAllItems);
router.post("/", validateEntry, createItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

module.exports = router;