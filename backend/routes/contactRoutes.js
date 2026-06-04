const express = require("express");
const router = express.Router();
const {
  createContact,
  getAllContacts,
  updateContactStatus,
  deleteContact,
} = require("../controllers/contactController");

// Public route
router.post("/", createContact);

// Admin routes
router.get("/", getAllContacts);
router.put("/:id", updateContactStatus);
router.delete("/:id", deleteContact);

module.exports = router;
