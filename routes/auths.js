const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");

const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    async (err, results) => {
      if (err) return res.json({success:false, message:"Hata"});
      if (results.length === 0)
        return res.json({success:false, message:"Kullanıcı yok"});

      const user = results[0];
      const ok = await bcrypt.compare(password, user.password);

      if (!ok)
        return res.json({success:false, message:"Şifre yanlış"});

      res.json({success:true, message:"Giriş başarılı"});
    }
  );
});

module.exports = router;
