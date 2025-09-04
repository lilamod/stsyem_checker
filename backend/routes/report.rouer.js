const router = require('express').Router();
const { ReportCreationValidation } = require('../utils/validation');
const report = require("../controller/report.controller");
const { default: mongoose } = require('mongoose');
const validateMiddleware = require('../middleware/validation.middleware');

router.post('/create', ReportCreationValidation, validateMiddleware,report.createReport );
router.post('/csv', report.getReportsCSV);
router.post('/get', report.getReports)
router.get("/health", (req, res, next) => {
    const dbStatus = mongoose.connection.readyState === 1 ? "UP" : "DOWN";

    res.status(HTTP_STATUS.OK).json({
        status: "UP",
        database: dbStatus,
        timestamp: new Date().toISOString(),
    });
})

module.exports = router;