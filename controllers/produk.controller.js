const fs = require("fs");
const path = require("path");
const { Produk, Transaksi } = require("../models");
const { Op } = require("sequelize");
const Validator = require("fastest-validator");
const response = require("../helpers/response.formatter");

const v = new Validator();

exports.create = async (req, res) => {
  const schema = {
    kategori_id: { type: "number", convert: true },
    nama_produk: { type: "string", empty: false },
    harga: { type: "number", convert: true },
    stok: { type: "number", convert: true },
    deskripsi: { type: "string", optional: true },
    status: { type: "string", empty: false },
  };

  const validate = v.validate(req.body, schema);

  if (validate !== true) {
    return res
      .status(400)
      .json(response.response(false, "Validasi gagal", validate));
  }

  try {
    const produk = await Produk.create({
      kategori_id: req.body.kategori_id,
      nama_produk: req.body.nama_produk,
      harga: req.body.harga,
      stok: req.body.stok,
      deskripsi: req.body.deskripsi,
      status: req.body.status,
      foto: req.file ? req.file.filename : null,
    });

    return res
      .status(201)
      .json(response.response(true, "Produk berhasil ditambahkan", produk));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.index = async (req, res) => {
  try {
    const { nama_produk, kategori_id, sortBy, order } = req.query;
    const produk = await Produk.findAll({
      where: {
        ...(nama_produk
          ? {
              nama_produk: {
                [Op.like]: `%${nama_produk}%`,
              },
            }
          : {}),

        ...(kategori_id
          ? {
              kategori_id,
            }
          : {}),
      },
      order: [
        ["status", "ASC"],
        ["id", "DESC"],
      ],
    });

    return res
      .status(200)
      .json(response.response(true, "Data produk berhasil diambil", produk));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.show = async (req, res) => {
  try {
    const produk = await Produk.findByPk(req.params.id);

    if (!produk) {
      return res
        .status(404)
        .json(response.response(false, "Produk tidak ditemukan"));
    }

    return res
      .status(200)
      .json(response.response(true, "Detail produk berhasil diambil", produk));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.update = async (req, res) => {
  const schema = {
    kategori_id: { type: "number", convert: true },
    nama_produk: { type: "string", empty: false },
    harga: { type: "number", convert: true },
    stok: { type: "number", convert: true },
    deskripsi: { type: "string", optional: true },
    status: { type: "string", empty: false },
  };
  const validate = v.validate(req.body, schema);

  if (validate !== true) {
    return res
      .status(400)
      .json(response.response(false, "Validasi gagal", validate));
  }

  try {
    const produk = await Produk.findByPk(req.params.id);

    if (!produk) {
      return res
        .status(404)
        .json(response.response(false, "Produk tidak ditemukan"));
    }

    let foto = produk.foto;

    if (req.file) {
      if (produk.foto) {
        const oldImage = path.join(__dirname, "../uploads", produk.foto);

        if (fs.existsSync(oldImage)) {
          fs.unlinkSync(oldImage);
        }
      }

      foto = req.file.filename;
    }

    await produk.update({
      kategori_id: req.body.kategori_id,
      nama_produk: req.body.nama_produk,
      harga: req.body.harga,
      stok: req.body.stok,
      deskripsi: req.body.deskripsi,
      status: req.body.status,
      foto: foto,
    });

    return res
      .status(200)
      .json(response.response(true, "Produk berhasil diupdate", produk));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.destroy = async (req, res) => {
  try {
    const produk = await Produk.findByPk(req.params.id);

    if (!produk) {
      return res
        .status(404)
        .json(response.response(false, "Produk tidak ditemukan"));
    }

    const jumlahTransaksi = await Transaksi.count({
      where: {
        produk_id: req.params.id,
      },
    });

    if (jumlahTransaksi > 0) {
      return res
        .status(400)
        .json(
          response.response(
            false,
            "Produk memiliki riwayat transaksi dan tidak dapat dihapus",
          ),
        );
    }
    await produk.destroy();

    return res
      .status(200)
      .json(response.response(true, "Produk berhasil dihapus permanen"));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
exports.nonaktifkan = async (req, res) => {
  try {
    const produk = await Produk.findByPk(req.params.id);

    if (!produk) {
      return res
        .status(404)
        .json(response.response(false, "Produk tidak ditemukan"));
    }

    await produk.update({
      status: "nonaktif",
    });

    return res.json(response.response(true, "Produk berhasil dinonaktifkan"));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
exports.aktifkan = async (req, res) => {
  try {
    const produk = await Produk.findByPk(req.params.id);

    if (!produk) {
      return res
        .status(404)
        .json(response.response(false, "Produk tidak ditemukan"));
    }

    await produk.update({
      status: "tersedia",
    });

    return res.json(
      response.response(true, "Produk berhasil diaktifkan kembali"),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
exports.produkNonaktif = async (req, res) => {
  try {
    const data = await Produk.findAll({
      where: {
        status: "nonaktif",
      },
    });

    return res.json(response.response(true, "Produk nonaktif", data));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
