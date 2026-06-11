const { User } = require("../models");
const jwt = require("jsonwebtoken");
const response = require("../helpers/response.formatter");
const config = require("../config/base.config");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      where: {
        email,
      },
    });

    if (!user) {
      return res
        .status(404)
        .json(response.response(false, "User tidak ditemukan"));
    }

    if (user.password !== password) {
      return res
        .status(401)
        .json(response.response(false, "Password salah"));
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      config.auth_secret,
      {
        expiresIn: "1d",
      }
    );

    return res.status(200).json(
      response.response(true, "Login berhasil", {
        token,
        user: {
          id: user.id,
          nama: user.nama,
          email: user.email,
          role: user.role,
        },
      })
    );
  } catch (error) {
    return res
      .status(500)
      .json(response.response(false, error.message));
  }
};

exports.register = async (req, res) => {
  try {
    const { nama, email, password } =
      req.body;

    const cekUser =
      await User.findOne({
        where: { email },
      });

    if (cekUser) {
      return res.status(400).json(
        response.response(
          false,
          "Email sudah digunakan"
        )
      );
    }

    const user = await User.create({
      nama,
      email,
      password,
      role: "user",
    });

    return res.status(201).json(
      response.response(
        true,
        "Register berhasil",
        user
      )
    );
  } catch (error) {
    return res.status(500).json(
      response.response(
        false,
        error.message
      )
    );
  }
};