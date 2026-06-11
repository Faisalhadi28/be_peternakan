const { Transaksi, User, Produk } = require("../models");

const response = require("../helpers/response.formatter");
const Validator = require("fastest-validator");
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const v = new Validator();

exports.create = async (req, res) => {
  const schema = {
    user_id: { type: "number", convert: true },
    produk_id: { type: "number", convert: true },
    jumlah: { type: "number", convert: true },
    nomor_hp: { type: "string", empty: false },
    alamat: { type: "string", empty: false },
  };

  const validate = v.validate(req.body, schema);

  if (validate !== true) {
    return res
      .status(400)
      .json(response.response(false, "Validasi gagal", validate));
  }

  try {
    const produk = await Produk.findByPk(req.body.produk_id);

    if (!produk) {
      return res
        .status(404)
        .json(response.response(false, "Produk tidak ditemukan"));
    }

    const total_harga = produk.harga * req.body.jumlah;

    const transaksi = await Transaksi.create({
      user_id: req.body.user_id,
      produk_id: req.body.produk_id,
      jumlah: req.body.jumlah,
      nomor_hp: req.body.nomor_hp,
      alamat: req.body.alamat,
      total_harga,
      status: "pending",
    });

    const user = await User.findByPk(req.body.user_id);

    const folderPath = path.join(__dirname, "../uploads/pdf");

    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, {
        recursive: true,
      });
    }

    const fileName = `transaksi-${transaksi.id}.pdf`;

    const filePath = path.join(folderPath, fileName);

    const doc = new PDFDocument();

    doc.pipe(fs.createWriteStream(filePath));

    doc.fontSize(20).text("PESALFARM", {
      align: "center",
    });

    doc.moveDown();

    doc.fontSize(12);

    doc.text(`No Transaksi : TRX-${transaksi.id}`);
    doc.text(`Nama Pembeli : ${user.nama}`);
    doc.text(`Produk : ${produk.nama_produk}`);
    doc.text(`Jumlah : ${transaksi.jumlah}`);
    doc.text(`Harga : Rp ${Number(produk.harga).toLocaleString("id-ID")}`);
    doc.text(
      `Total : Rp ${Number(transaksi.total_harga).toLocaleString("id-ID")}`,
    );
    doc.text(`Nomor HP : ${transaksi.nomor_hp}`);
    doc.text(`Alamat : ${transaksi.alamat}`);

    doc.moveDown();

    doc.text("Status : PENDING");

    doc.moveDown();

    doc.text("Terima kasih telah bertransaksi di PesalFarm", {
      align: "center",
    });

    doc.end();

    await transaksi.update({
      struk_pdf: fileName,
    });

    return res
      .status(201)
      .json(response.response(true, "Transaksi berhasil dibuat", transaksi));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.index = async (req, res) => {
  try {
    const data = await Transaksi.findAll({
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
      order: [["id", "DESC"]],
    });

    return res.json(
      response.response(true, "Data transaksi berhasil diambil", data),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.show = async (req, res) => {
  try {
    const data = await Transaksi.findByPk(req.params.id, {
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

    if (!data) {
      return res
        .status(404)
        .json(response.response(false, "Transaksi tidak ditemukan"));
    }

    return res.json(response.response(true, "Detail transaksi", data));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.getByUser = async (req, res) => {
  try {
    const data = await Transaksi.findAll({
      where: {
        user_id: req.params.userId,
      },
      include: [
        {
          model: Produk,
          as: "produk",
        },
      ],
      order: [["id", "DESC"]],
    });

    return res.json(
      response.response(true, "Transaksi user berhasil diambil", data),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const transaksi = await Transaksi.findByPk(req.params.id);

    if (!transaksi) {
      return res
        .status(404)
        .json(response.response(false, "Transaksi tidak ditemukan"));
    }

    if (req.body.status === "disetujui" && transaksi.status !== "disetujui") {
      const produk = await Produk.findByPk(transaksi.produk_id);

      if (produk.stok < transaksi.jumlah) {
        return res
          .status(400)
          .json(response.response(false, "Stok tidak mencukupi"));
      }

      const stokBaru = produk.stok - transaksi.jumlah;

      await produk.update({
        stok: stokBaru,
        status: stokBaru <= 0 ? "nonaktif" : "tersedia",
      });
    }

    await transaksi.update({
      status: req.body.status || transaksi.status,
      nomor_wa: req.body.nomor_wa || transaksi.nomor_wa,
    });
    const transaksiBaru = await Transaksi.findByPk(req.params.id);

    return res.json(
      response.response(true, "Status berhasil diubah", transaksiBaru),
    );
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
exports.destroy = async (req, res) => {
  try {
    const transaksi = await Transaksi.findByPk(req.params.id);

    if (!transaksi) {
      return res
        .status(404)
        .json(response.response(false, "Transaksi tidak ditemukan"));
    }

    await transaksi.destroy();

    return res.json(response.response(true, "Transaksi berhasil dihapus"));
  } catch (error) {
    return res.status(500).json(response.response(false, error.message));
  }
};
