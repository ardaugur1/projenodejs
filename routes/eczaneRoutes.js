const express = require("express");
const router = express.Router();
const path = require("path");
const { getNobetciEczane } = require("../controller/nobetciController");

// Ana sayfa
router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../view/index.html"));
});

// HTML sayfası
router.get("/eczaneler", (req, res) => {
    res.sendFile(path.join(__dirname, "../view/eczaneler.html"));
});

// JSON API
router.get("/api/nobetci", async (req, res) => {
    const data = await getNobetciEczane();
    if (data.length === 0) {
        return res.json({ hata: "Veri alınamadı" });
    }
    res.json(data);
});

module.exports = router;
