/* ============================================================
   routes/contact.js
   ============================================================ */

const express     = require("express");
const { body, validationResult } = require("express-validator");
const verifyRecaptcha            = require("../middleware/recaptcha");
const { submitContact, getSubmissions } = require("../controllers/contactController");

const router = express.Router();

/* ── Validation rules ───────────────────────────────────────── */
const contactValidation = [
  body("name")
    .trim().notEmpty().withMessage("Name is required.")
    .isLength({ max: 100 }).withMessage("Name too long."),

  body("email")
    .trim().notEmpty().withMessage("Email is required.")
    .isEmail().withMessage("Enter a valid email.")
    .normalizeEmail(),

  body("phone")
    .optional({ checkFalsy: true })
    .trim(),

  body("message")
    .trim().notEmpty().withMessage("Message is required.")
    .isLength({ min: 10 }).withMessage("Message too short (min 10 chars)."),
];

/* ── Error handler ──────────────────────────────────────────── */
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: "Validation failed.",
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

/* ── Routes ─────────────────────────────────────────────────── */
router.post("/", contactValidation, handleValidation, verifyRecaptcha, submitContact);
router.get("/",  getSubmissions);

module.exports = router;
