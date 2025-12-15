const express = require("express");
const router = express.Router();// expressin yönolendrime sitemi isteklere cevap verir
const path = require("path");
const { getNobetciEczane } = require("../controller/nobetciController");

// Ana sayfa
router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../view/index.html"));// url istendiğinde html döndürür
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
//Bu dosya, bir web uygulamasının gelen HTTP isteklerini nasıl karşılayacağını ve onlara ne tür cevaplar vereceğini tanımlar. Başka bir deyişle, belirli URL yollarına yapılan istekler için hangi işlemlerin yapılacağını belirler.