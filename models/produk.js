"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Produk extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Produk.belongsTo(models.Kategori, {
        foreignKey: "kategori_id",
        as: "kategori",
      });

      Produk.hasOne(models.DetailHewan, {
        foreignKey: "produk_id",
        as: "detail_hewan",
      });

      Produk.hasOne(models.DetailStok, {
        foreignKey: "produk_id",
        as: "detail_stok",
      });

      Produk.hasMany(models.PermintaanPembelian, {
        foreignKey: "produk_id",
        as: "permintaan",
      });
      Produk.hasMany(models.Transaksi, {
        foreignKey: "produk_id",
        as: "transaksi",
      });
    }
  }
  Produk.init(
    {
      kategori_id: DataTypes.INTEGER,
      nama_produk: DataTypes.STRING,
      harga: DataTypes.BIGINT,
      stok: DataTypes.INTEGER,
      deskripsi: DataTypes.TEXT,
      foto: DataTypes.STRING,
      status: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Produk",
    },
  );
  return Produk;
};
