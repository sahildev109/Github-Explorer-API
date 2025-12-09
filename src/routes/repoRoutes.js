
const express = require("express");
const {
  getUserProfile,
  listUserRepos,
  getRepoDetails,
} = require("../controllers/repoController");

const router = express.Router();


router.get("/users/:username", getUserProfile);


// Supports filtering via query params: language, minStars, sort
router.get("/users/:username/repos", listUserRepos);


router.get("/users/:username/repos/:repoName", getRepoDetails);

module.exports = router;
