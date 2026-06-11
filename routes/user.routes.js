const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const userController = require(
  "../controllers/user.controller"
);

router.get("/", userController.index);

router.get(
  "/:id",
  userController.show
);

router.post(
  "/",
  upload.none(),
  userController.create
);

router.put(
  "/:id",
  upload.none(),
  userController.update
);

router.delete(
  "/:id",
  userController.destroy
);

module.exports = router;