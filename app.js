const express = require("express");
const path = require("path");
const eczaneRoutes = require("./routes/eczaneRoutes");

const app = express();
const port = 3000;

// Public klasörünü statik olarak kullan
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static("view"));


// Rotalar
app.use("/", eczaneRoutes);

app.listen(port, () => {
    console.log(`Sunucu çalışıyor: http://localhost:${port}`);
});
