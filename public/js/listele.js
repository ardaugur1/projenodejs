document.addEventListener("DOMContentLoaded", () => {
  const liste = document.getElementById("eczaneListesi");

  liste.innerHTML = `
    <table style="
      width:100%;
      border-collapse:collapse;
      font-size:15px;
    ">
      <thead>
        <tr style="background:#f4f6f8;">
          <th style="padding:12px; text-align:left;">Eczane</th>
          <th style="padding:12px; text-align:left;">Adres</th>
          <th style="padding:12px; text-align:left;">Telefon</th>
        </tr>
      </thead>
      <tbody>
        ${tumEczaneler.map((e, i) => `
          <tr style="background:${i % 2 === 0 ? "#ffffff" : "#fafafa"};">
            <td style="padding:12px; font-weight:600;">${e.ad}</td>
            <td style="padding:12px; color:#555;">${e.adres}</td>
            <td style="padding:12px;">
              <a href="tel:${e.telefon}" style="color:#2a7ae2; text-decoration:none;">
                ${e.telefon}
              </a>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
});
