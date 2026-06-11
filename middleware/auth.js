const jwt = require("jsonwebtoken");
const response = require("../helpers/response.formatter");
const config = require("../config/base.config");

exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res
      .status(401)
      .json(response.response(false, "Token tidak ditemukan"));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      config.auth_secret
    );

    req.user = decoded;

    next();
  } catch (error) {
    return res
      .status(401)
      .json(response.response(false, "Token tidak valid"));
  }
};