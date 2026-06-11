const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const permintaanController = require("../controllers/permintaan.controller");

router.post("/", upload.none(), permintaanController.create);
router.get("/", permintaanController.index);
router.put("/:id", upload.none(), permintaanController.updateStatus);
router.get("/user/:userId", permintaanController.getByUser);
router.get("/:id", permintaanController.show);
router.delete("/:id", permintaanController.destroy);

module.exports = router;
