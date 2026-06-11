const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const transaksiController = require(
  "../controllers/transaksi.controller"
);

router.post(
  "/",
  upload.none(),
  transaksiController.create
);

router.get(
  "/",
  transaksiController.index
);

router.get(
  "/user/:userId",
  transaksiController.getByUser
);

router.get(
  "/:id",
  transaksiController.show
);

router.put(
  "/:id",
  upload.none(),
  transaksiController.updateStatus
);

router.delete(
  "/:id",
  transaksiController.destroy
);

module.exports = router;