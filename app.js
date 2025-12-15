

const express = require("express");
const path = require("path");
const eczaneRoutes = require("./routes/eczaneRoutes");
const authRoutes = require("./routes/auths"); // 👈 EKLENDİ

const app = express();
const port = 3000;

// JSON body okumak için (LOGIN İÇİN ŞART)
app.use(express.json());

// Public klasörünü statik olarak kullan
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static("view"));

// Rotalar
app.use("/", eczaneRoutes);
app.use("/", authRoutes); // 👈 LOGIN ROUTE

app.listen(port, () => {
    console.log(`Sunucu çalışıyor: http://localhost:${port}`);
});
