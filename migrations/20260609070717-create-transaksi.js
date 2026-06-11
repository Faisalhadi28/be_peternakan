"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Transaksis", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      produk_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      jumlah: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      total_harga: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      nomor_hp: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      alamat: {
        type: Sequelize.TEXT,
        allowNull: false,
      },

      status: {
        type: Sequelize.STRING,
        defaultValue: "pending",
      },

      nomor_wa: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      struk_pdf: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },

      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Transaksis");
  },
};