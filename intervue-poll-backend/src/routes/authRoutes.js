const express = require("express");
const router = express.Router();
const { TeacherLogin } = require("../controllers/login");

router.post("/teacher-login", TeacherLogin);

module.exports = router;
