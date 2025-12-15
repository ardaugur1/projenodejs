const { chromium } = require("playwright"); //web sayfasını gezen kütüphane

async function getNobetciEczane() {
    const browser = await chromium.launch({//yeni chrome sayfası arkada çalış
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });

    const page = await browser.newPage();// yeni sekme

    try {
        await page.goto("https://www.bucak.bel.tr/nobetci-eczane", {// web sayfasına git
            waitUntil: "networkidle"
        });

        await page.waitForSelector("#ContentPlaceHolder1_lblEczaneAdi", { timeout: 15000 });

        const eczaneler = await page.evaluate(() => {// verileri çek
            const list = [];

            function temizle(t) {
                return t?.replace(/\s+/g, " ").trim() || "";
            }

            const bugun = {
                ad: temizle(document.querySelector("#ContentPlaceHolder1_lblEczaneAdi")?.innerText),
                telefon: temizle(document.querySelector("#ContentPlaceHolder1_lblTel")?.innerText),
                adres: temizle(document.querySelector("#ContentPlaceHolder1_lblAdres")?.innerText),
            };

            if (bugun.ad) list.push(bugun);

            const yarin = {
                ad: temizle(document.querySelector("#ContentPlaceHolder1_lblYarinEczane")?.innerText),
                telefon: temizle(document.querySelector("#ContentPlaceHolder1_lblYarinTel")?.innerText),
                adres: temizle(document.querySelector("#ContentPlaceHolder1_lblYarinAdres")?.innerText),
            };

            if (yarin.ad) list.push(yarin);

            return list;
        });

        return eczaneler;

    } catch (e) {
        console.error("Hata:", e);
        return [];
    } finally {
        await browser.close();
    }
}

module.exports = { getNobetciEczane };