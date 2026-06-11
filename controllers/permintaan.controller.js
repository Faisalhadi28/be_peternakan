const { PermintaanPembelian, Produk, User } = require("../models");

const Validator = require("fastest-validator");
const response = require("../helpers/response.formatter");

const v = new Validator();

exports.create = async (req, res) => {
  const schema = {
    user_id: { type: "number", convert: true },
    produk_id: { type: "number", convert: true },
    jumlah: { type: "number", convert: true },
  };

  const validate = v.validate(req.body, schema);

  if (validate !== true) {
    return res
      .status(400)
      .json(response.response(false, "Validasi gagal", validate));
  }

  try {
    const user = await User.findByPk(req.body.user_id);

    if (!user) {
      return res
        .status(404)
        .json(response.response(false, "User tidak ditemukan"));
    }

    const produk = await Produk.findByPk(req.body.produk_id);

    if (!produk) {
      return res
        .status(404)
        .json(response.response(false, "Produk tidak ditemukan"));
    }

    const permintaan = await PermintaanPembelian.create({
      user_id: req.body.user_id,
      produk_id: req.body.produk_id,
      jumlah: req.body.jumlah,
      status: "menunggu",
    });

    return res
      .status(201)
      .json(response.response(true, "Permintaan berhasil dibuat", permintaan));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.index = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const offset = (page - 1) * limit;

    const data = await PermintaanPembelian.findAndCountAll({
      include: [
        {
          model: User,
          as: "user",
          attributes: {
            exclude: ["password"],
          },
        },
        {
          model: Produk,
          as: "produk",
        },
      ],
      limit,
      offset,
      order: [["id", "DESC"]],
    });

    return res.status(200).json(
      response.response(true, "Data permintaan berhasil diambil", {
        totalData: data.count,
        totalPage: Math.ceil(data.count / limit),
        currentPage: page,
        limit: limit,
        data: data.rows,
      }),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const permintaan = await PermintaanPembelian.findByPk(req.params.id);

    if (!permintaan) {
      return res
        .status(404)
        .json(response.response(false, "Permintaan tidak ditemukan"));
    }

    if (req.body.status === "disetujui" && permintaan.status !== "disetujui") {
      const produk = await Produk.findByPk(permintaan.produk_id);

      if (produk.stok < permintaan.jumlah) {
        return res
          .status(400)
          .json(response.response(false, "Stok tidak mencukupi"));
      }

      const stokBaru = produk.stok - permintaan.jumlah;

      await produk.update({
        stok: stokBaru,
        status: stokBaru <= 0 ? "nonaktif" : "tersedia",
      });
    }

    await permintaan.update({
      status: req.body.status,
      nomor_wa: req.body.nomor_wa || null,
    });

    return res.json(
      response.response(true, "Status berhasil diubah", permintaan),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
exports.show = async (req, res) => {
  try {
    const data = await PermintaanPembelian.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: "user",
        },
        {
          model: Produk,
          as: "produk",
        },
      ],
    });

    return res.json(response.response(true, "Detail berhasil diambil", data));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.destroy = async (req, res) => {
  try {
    const data = await PermintaanPembelian.findByPk(req.params.id);

    if (!data) {
      return res
        .status(404)
        .json(response.response(false, "Data tidak ditemukan"));
    }

    await data.destroy();

    return res.json(response.response(true, "Permintaan berhasil dihapus"));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.getByUser = async (req, res) => {
  try {
    const data = await PermintaanPembelian.findAll({
      where: {
        user_id: req.params.userId,
      },
      include: [
        {
          model: Produk,
          as: "produk",
        },
      ],
    });

    return res.json(
      response.response(true, "Permintaan user berhasil diambil", data),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
