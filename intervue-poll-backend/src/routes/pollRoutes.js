const express = require("express");
const router = express.Router();
const { getPolls } = require("../controllers/poll");

router.get("/polls/:teacherUsername", getPolls);

module.exports = router;
