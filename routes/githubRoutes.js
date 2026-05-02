const express = require("express");
const passport = require("passport");
const { fetchRepos } = require("../controllers/githubController");
const { generateToken } = require("../utils/jwt");

const router = express.Router();

// OAuth login
router.get(
  "/auth/github",
  passport.authenticate("github", { scope: ["user:email"] })
);

// OAuth callback → redirect to frontend
router.get(
  "/auth/github/callback",
  passport.authenticate("github", { session: false }),
  (req, res) => {
    const token = generateToken(req.user);

    // ✅ redirect instead of JSON
    res.redirect(`http://localhost:3000/dashboard?token=${token}`);
  }
);

// External API route
router.get("/repos/:username", fetchRepos);

module.exports = router;