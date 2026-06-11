const response = require("../helpers/response.formatter");

exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res
      .status(403)
      .json(response.response(false, "Akses ditolak"));
  }

  next();
};