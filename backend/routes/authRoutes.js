const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  register,
  login,
  getEmployees
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.get("/employees", authMiddleware, getEmployees);

module.exports = router;