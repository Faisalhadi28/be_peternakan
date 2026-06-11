const { Kategori } = require("../models");
const response = require("../helpers/response.formatter");

exports.index = async (req, res) => {
  try {
    const data = await Kategori.findAll();

    return res.json(
      response.response(
        true,
        "Data kategori berhasil diambil",
        data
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