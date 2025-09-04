const Report = require("../models/report.model");
const fs = require("fs");
const path = require("path");
const { Parser } = require("json2csv");

const createReport = async (req, res, next) => {
    const report = await Report.create(req.body);
    res.status(201).json({ message: "Report has been created successfully"});
};

const getReports = async (req, res, next) => {
    console.log("Request Body:", req.body);

    try {
        const {
            os_type,
            machine_id,
            disk_encryption,
            os_update,
            antivirus,
            sleep_settings,
            from,
            to
        } = req.body;

        const limit = parseInt(req.body.limit) || 10;
        const skip = parseInt(req.body.skip) || 0;
        const sortBy = req.body.sortBy || "createdAt";
        const sortOrder = req.body.sortOrder || "asc";

        const sortCondition = {};
        sortCondition[sortBy] = sortOrder === "asc" ? 1 : -1;

        const filter = {};
        if (os_type) filter.os_type = os_type;
        if (machine_id) filter.machine_id = machine_id;
        if (disk_encryption !== undefined) filter.disk_encryption = disk_encryption === "true";
        if (os_update !== undefined) filter.os_update = os_update === "true";
        if (antivirus !== undefined) filter.antivirus = antivirus === "true";
        if (sleep_settings !== undefined) filter.sleep_settings = sleep_settings === "true";

        if (from || to) {
            filter.createdAt = {};
            if (from) filter.createdAt.$gte = new Date(from);
            if (to) filter.createdAt.$lte = new Date(to);
        }

        console.log("Final Filter:", filter);
        console.log("Sort Condition:", sortCondition);

        const reports = await Report.find(filter)
            .sort(sortCondition)
            .skip(skip)
            .limit(limit);

        res.status(200).json({
            success: true,
            reports
        });

    } catch (error) {
        next(error);
    }
};



const getReportsCSV = async (req, res, next) => {
    try {
        const { os_type, machine_id, disk_encryption, os_update, antivirus, sleep_settings, from, to } = req.body;

        const limit = parseInt(req.body.limit) || 10;
        const skip = parseInt(req.body.skip) || 0;
        const sortBy = req.body.sortBy || "created_at";
        const sortOrder = req.body.sortOrder || "asc";

        const sortCondition = {};
        sortCondition[sortBy] = sortOrder === "asc" ? 1 : -1;

        const filter = {};
        if (os_type) filter.os_type = os_type;
        if (machine_id) filter.machine_id = machine_id;
        if (disk_encryption !== undefined) filter.disk_encryption = disk_encryption === "true";
        if (os_update !== undefined) filter.os_update = os_update === "true";
        if (antivirus !== undefined) filter.antivirus = antivirus === "true";
        if (sleep_settings !== undefined) filter.sleep_settings = sleep_settings === "true";

        if (from || to) {
            filter.createdAt = {};
            if (from) filter.createdAt.$gte = new Date(from);
            if (to) filter.createdAt.$lte = new Date(to);
        }

        const reports = await Report.find(filter)
            .sort(sortCondition)
            .skip(skip)
            .limit(limit);

        const fields = Object.keys(reports[0] ? reports[0].toObject() : {});
        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(reports.map(r => r.toObject()));

        const timestamp = Date.now();
        const fileName = `reports_${timestamp}.csv`;
        const filePath = path.join(__dirname, "../csv", fileName);

        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, csv);

        res.status(200).json({
            success: true,
            reports,
            csvFilePath: filePath
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createReport,
    getReports,
    getReportsCSV
};
