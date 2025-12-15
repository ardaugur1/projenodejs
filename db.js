console.log(">>> BU DB.JS ÇALIŞIYOR <<<");

const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",   // MySQL kurarken şifre koyduysan buraya yaz
  database: "eczane_db"
});

db.connect(err => {
  if (err) {
    console.error("MySQL bağlantı hatası:", err);
    return;
  }
  console.log("MySQL bağlandı");
});

module.exports = db;
