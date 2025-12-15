const bcrypt = require("bcrypt");
const db = require("./db");

(async () => {
  try {
    const hash = await bcrypt.hash("1234", 10);

    db.query(
      "INSERT INTO users (username, password) VALUES (?, ?)",
      ["admin", hash],
      (err) => {
        if (err) {
          console.log("Hata:", err);
        } else {
          console.log("Admin kullanıcı eklendi");
        }
        process.exit();
      }
    );
  } catch (e) {
    console.log(e);
    process.exit();
  }
})();
