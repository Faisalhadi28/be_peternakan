const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboard.controller");

router.get("/", dashboardController.index);
router.get("/chart", dashboardController.chart);
router.get("/chart-status", dashboardController.chartStatus);

module.exports = router;
