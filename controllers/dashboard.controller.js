const { User, Produk, PermintaanPembelian } = require("../models");

const response = require("../helpers/response.formatter");

exports.index = async (req, res) => {
  try {
    const totalUser = await User.count();

    const totalProduk = await Produk.count();

    const totalPermintaan = await PermintaanPembelian.count();

    return res.json(
      response.response(true, "Dashboard berhasil diambil", {
        totalUser,
        totalProduk,
        totalPermintaan,
      }),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.chart = async (req, res) => {
  try {
    const data = await PermintaanPembelian.findAll({
      include: [
        {
          model: Produk,
          as: "produk",
        },
      ],
    });

    const hasil = {};

    data.forEach((item) => {
      const nama = item.produk.nama_produk;

      hasil[nama] = (hasil[nama] || 0) + 1;
    });

    return res.json(
      response.response(true, "Data chart berhasil diambil", hasil),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.chartStatus = async (req, res) => {
  try {
    const menunggu = await PermintaanPembelian.count({
      where: {
        status: "menunggu",
      },
    });

    const disetujui = await PermintaanPembelian.count({
      where: {
        status: "disetujui",
      },
    });

    const ditolak = await PermintaanPembelian.count({
      where: {
        status: "ditolak",
      },
    });

    return res.json(
      response.response(true, "Data chart status berhasil diambil", {
        menunggu,
        disetujui,
        ditolak,
      }),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
