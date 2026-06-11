const { User } = require("../models");
const response = require("../helpers/response.formatter");
const Validator = require("fastest-validator");

const v = new Validator();

exports.index = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: {
        exclude: ["password"],
      },
    });

    return res
      .status(200)
      .json(response.response(true, "Data user berhasil diambil", users));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.show = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: {
        exclude: ["password"],
      },
    });

    if (!user) {
      return res
        .status(404)
        .json(response.response(false, "User tidak ditemukan"));
    }

    return res
      .status(200)
      .json(response.response(true, "Detail user berhasil diambil", user));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.create = async (req, res) => {
  const schema = {
    nama: "string",
    email: "email",
    password: "string",
    role: {
      type: "string",
      optional: true,
      default: "user",
    },
  };

  const validate = v.validate(req.body, schema);

  if (validate !== true) {
    return res
      .status(400)
      .json(response.response(false, "Validasi gagal", validate));
  }

  try {
    const cekEmail = await User.findOne({
      where: {
        email: req.body.email,
      },
    });

    if (cekEmail) {
      return res
        .status(400)
        .json(response.response(false, "Email sudah digunakan"));
    }

    const user = await User.create({
      nama: req.body.nama,
      email: req.body.email,
      password: req.body.password,
      role: req.body.role || "user",
    });

    return res
      .status(201)
      .json(response.response(true, "User berhasil dibuat", user));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.update = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res
        .status(404)
        .json(response.response(false, "User tidak ditemukan"));
    }

    await user.update({
      nama: req.body.nama || user.nama,
      email: req.body.email || user.email,
      password: req.body.password || user.password,
      role: req.body.role || user.role,
    });

    return res
      .status(200)
      .json(response.response(true, "User berhasil diupdate", user));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.destroy = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res
        .status(404)
        .json(response.response(false, "User tidak ditemukan"));
    }

    await user.destroy();

    return res
      .status(200)
      .json(response.response(true, "User berhasil dihapus"));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
