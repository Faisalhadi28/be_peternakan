console.log("APP VERSI BARU");

const express = require("express");
const app = express();
const port = 8000;
const path = require("path");
const cors = require("cors");

const produkRoutes = require("./routes/produk.routes");
const db = require("./models");
const methodOverride = require("method-override");
const permintaanRoutes = require("./routes/permintaan.routes");
const loginRoutes = require("./routes/login.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const userRoutes = require("./routes/user.routes");
const kategoriRoutes = require("./routes/kategori.routes");
const transaksiRoutes = require("./routes/transaksi.routes");

db.sequelize
  .authenticate()
  .then(() => console.log("Database berhasil tersambung"))
  .catch((err) => console.log(err));

app.use(cors());

app.use(express.json());
app.use(methodOverride("_method"));

app.use("/produk", produkRoutes);
app.use("/permintaan", permintaanRoutes);
app.use("/login", loginRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/users", userRoutes);
app.use("/kategori", kategoriRoutes);
app.use("/transaksi", transaksiRoutes);
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/tes", (req, res) => {
  res.send("TES APP");
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
