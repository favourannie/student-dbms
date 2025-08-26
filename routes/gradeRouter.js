const express = require("express")

const {createGrade} = require("../controller/gradeController");

const router = express.Router();

router.post("/grade/:id", createGrade);

module.exports = router;
