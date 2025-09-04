const express = require("express")
const router = express.Router();

router.use("/auth", require("./auth.router"));
router.use("/report", require("./report.rouer"));

module.exports= router;