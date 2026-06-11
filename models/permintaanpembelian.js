"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class PermintaanPembelian extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      PermintaanPembelian.belongsTo(models.User, {
        foreignKey: "user_id",
        as: "user",
      });

      PermintaanPembelian.belongsTo(models.Produk, {
        foreignKey: "produk_id",
        as: "produk",
      });
    }
  }
  PermintaanPembelian.init(
    {
      user_id: DataTypes.INTEGER,
      produk_id: DataTypes.INTEGER,
      jumlah: DataTypes.INTEGER,
      status: DataTypes.STRING,
      nomor_wa: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "PermintaanPembelian",
    },
  );
  return PermintaanPembelian;
};
