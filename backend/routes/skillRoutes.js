const express = require("express");
const router = express.Router();
const {
  getAllSkills,
  getSkillsByCategory,
  createSkill,
  updateSkill,
  deleteSkill,
} = require("../controllers/skillController");

// Public routes
router.get("/", getAllSkills);
router.get("/category/:category", getSkillsByCategory);

// Admin routes
router.post("/", createSkill);
router.put("/:id", updateSkill);
router.delete("/:id", deleteSkill);

module.exports = router;
