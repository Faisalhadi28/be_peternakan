"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class DetailStok extends Model {
    static associate(models) {
      DetailStok.belongsTo(models.Produk, {
        foreignKey: "produk_id",
        as: "produk",
      });
    }
  }
  DetailStok.init(
    {
      produk_id: DataTypes.INTEGER,
      stok: DataTypes.INTEGER,
      satuan: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "DetailStok",
    },
  );
  return DetailStok;
};
