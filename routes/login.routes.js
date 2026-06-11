const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const loginController = require("../controllers/login.controller");

router.post("/", upload.none(), loginController.login);
router.post("/register", upload.none(), loginController.register);

module.exports = router;
