const express = require("express");
const router = express.Router();

const produkController = require("../controllers/produk.controller");
const upload = require("../middleware/upload");
const { verifyToken } = require("../middleware/auth");
const { isAdmin } = require("../middleware/admin");

router.post(
  "/",
  verifyToken,
  isAdmin,
  upload.single("foto"),
  produkController.create,
);
router.get("/", produkController.index);
router.get("/nonaktif", produkController.produkNonaktif);
router.get("/:id", produkController.show);

router.put(
  "/:id",
  verifyToken,
  isAdmin,
  upload.single("foto"),
  produkController.update,
);
router.delete("/:id", verifyToken, isAdmin, produkController.destroy);
router.patch(
  "/:id/nonaktif",
  verifyToken,
  isAdmin,
  produkController.nonaktifkan,
);
router.patch("/:id/aktif", verifyToken, isAdmin, produkController.aktifkan);
module.exports = router;
