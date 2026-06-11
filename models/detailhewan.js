"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class DetailHewan extends Model {
    static associate(models) {
      DetailHewan.belongsTo(models.Produk, {
        foreignKey: "produk_id",
        as: "produk",
      });
    }
  }
  DetailHewan.init(
    {
      produk_id: DataTypes.INTEGER,
      umur: DataTypes.STRING,
      berat: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "DetailHewan",
    },
  );
  return DetailHewan;
};
