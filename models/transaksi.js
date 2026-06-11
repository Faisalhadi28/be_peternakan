"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Transaksi extends Model {
    static associate(models) {
      Transaksi.belongsTo(models.User, {
        foreignKey: "user_id",
        as: "user",
      });

      Transaksi.belongsTo(models.Produk, {
        foreignKey: "produk_id",
        as: "produk",
      });
    }
  }

  Transaksi.init(
    {
      user_id: DataTypes.INTEGER,
      produk_id: DataTypes.INTEGER,
      jumlah: DataTypes.INTEGER,
      total_harga: DataTypes.INTEGER,
      nomor_hp: DataTypes.STRING,
      alamat: DataTypes.TEXT,
      status: DataTypes.STRING,
      nomor_wa: DataTypes.STRING,
      struk_pdf: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Transaksi",
    }
  );

  return Transaksi;
};