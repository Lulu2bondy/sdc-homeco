{
const $ = id => document.getElementById(id);
const txt = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const r = (x, y, w, h, f, plus = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${plus}/>`;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

/* ---------- Dessin de la maison : mêmes murs, menuiseries différentes ---------- */
function maison(neuf, classe) {
  const cadre = neuf ? "#ffffff" : "#8a6a4c", volet = neuf ? "#38424f" : "#94826a", trait = neuf ? "#252d38" : "#6f5f4b";
  const verre = neuf ? "url(#vn)" : "#8d9896";
  const fen = (x, y, w, h) => r(x - 8, y - 8, w + 16, h + 16, cadre) + r(x, y, w, h, verre)
    + (neuf ? `<path d="M${x} ${y + h * .7}L${x + w * .6} ${y}h${w * .2}L${x} ${y + h * .95}z" fill="#fff" opacity=".35"/>` + r(x + w / 2 - 4, y, 8, h, cadre)
            : r(x + w / 2 - 6, y, 12, h, cadre) + r(x, y + h / 3, w, 7, cadre) + r(x, y + h * 2 / 3, w, 7, cadre) + `<path d="M${x + 6} ${y + 8}l18 24-8 20" stroke="#dfe5e2" stroke-width="2" fill="none"/>`)
    + r(x - 16, y + h + 8, w + 32, 11, "#e8dcc8") + r(x - 16, y + h + 19, w + 32, 6, "#7d3212");
  const vol = (x, y, w, h, pente = 0) => `<g transform="rotate(${neuf ? 0 : pente} ${x} ${y})">` + r(x, y, w, h, volet)
    + rep(9, i => !neuf && (i === 3 || i === 6) ? "" : r(x + 6, y + 10 + i * (h - 16) / 9, w - 12, 5, trait)) + `</g>`;
  const garage = r(596, 446, 268, 194, neuf ? "#fff" : "#8a6a4c") + r(608, 458, 244, 182, neuf ? "#38424f" : "#a39178")
    + (neuf ? rep(4, i => r(608, 500 + i * 42, 244, 4, "#252d38")) + rep(4, i => r(622 + i * 58, 470, 42, 20, "url(#vn)"))
            : rep(9, i => r(630 + i * 25, 458, 4, 182, "#7c6b55")) + `<path d="M608 640l0-30 40 14 30-10 50 16 40-8 84 18z" fill="#6e5a41"/>` + r(724, 540, 22, 8, "#4a3d2d"));
  const porte = r(476, 474, 92, 166, cadre) + r(486, 484, 72, 156, neuf ? "#2f9a63" : "#7a5b3e")
    + (neuf ? r(508, 502, 28, 104, "url(#vn)") : r(498, 500, 48, 46, "#6a4d33") + r(498, 562, 48, 58, "#6a4d33")) + r(544, 562, 6, 26, "#e8dcc8");
  const cloture = neuf
    ? r(0, 604, 168, 8, "#38424f") + r(0, 670, 168, 8, "#38424f") + rep(12, i => r(4 + i * 14, 590, 7, 100, "#38424f"))
    : rep(8, i => i === 5 ? "" : r(2 + i * 21, 592 + (i % 3) * 7, 14, 100, "#9a8468", `transform="rotate(${[0, 3, -2, 1, -4, 0, 5, -1][i]} ${9 + i * 21} 690)"`)) + r(0, 622, 160, 8, "#84705a");
  return `<svg class="${classe}" viewBox="0 0 940 720" aria-hidden="true">
  <defs><linearGradient id="vn" x2=".6" y2="1"><stop stop-color="#dcebf5"/><stop offset="1" stop-color="#7fa9cb"/></linearGradient>
  <linearGradient id="mur" y2="1" x2="0"><stop stop-color="#cf6a33"/><stop offset="1" stop-color="#b94f1c"/></linearGradient></defs>
  <path d="M0 540C140 480 300 520 460 500S800 470 940 520V720H0z" fill="#9db9a5"/>
  <path d="M0 600C200 560 700 590 940 566V720H0z" fill="#6f9f7b"/>
  <rect y="640" width="940" height="80" fill="#d9d5cb"/><path d="M0 640H560L500 720H0z" fill="#4d8a62"/>
  <path d="M190 640L210 660H900V640z" fill="#1c222e" opacity=".25"/>
  ${r(200, 330, 380, 310, "url(#mur)")}
  <path d="M410 640V250L565 150 720 250V640z" fill="#d87640"/>
  ${r(570, 400, 320, 240, "#c45c27")}
  <path d="M410 250L565 150 720 250V274L565 176 410 274z" fill="#7d3212" opacity=".45"/>
  <path d="M160 346L250 232H440V346z" fill="#2b3342"/><path d="M160 346H410V358H160z" fill="#2f9a63"/>
  <path d="M376 268L565 138 754 268 740 284 565 164 390 284z" fill="#1c222e"/><path d="M390 284L565 164 740 284 734 291 565 176 396 291z" fill="#2f9a63"/>
  <path d="M548 412L600 330H872L922 412z" fill="#2b3342"/><path d="M548 412H922V424H548z" fill="#2f9a63"/>
  <path d="M570 424H890V438H570z" fill="#7d3212" opacity=".5"/><path d="M200 358H410V374H200z" fill="#7d3212" opacity=".5"/>
  ${fen(256, 424, 104, 126)}${vol(204, 416, 38, 142, 3)}${vol(376, 416, 32, 142, -4)}
  ${fen(520, 270, 90, 96)}${vol(466, 262, 40, 112, -3)}${vol(624, 262, 40, 112, 5)}
  ${porte}${garage}${r(464, 634, 116, 12, "#e8dcc8")}${cloture}
  <path d="M890 640c-14-60 6-110 26-110s34 50 24 110z" fill="#3b7550"/>
  </svg>`;
}

/* ---------- Curseur avant / après (dessin et photos) ---------- */
function comparateur(boite, nom, contenu) {
  boite.innerHTML = contenu + `<b class="g">Avant</b><b class="d">Après</b><i></i><input type="range" min="2" max="98" value="${parseInt(boite.style.getPropertyValue("--p")) || 50}" aria-label="Comparer avant et après : ${txt(nom)}">`;
  boite.querySelector("input").addEventListener("input", e => boite.style.setProperty("--p", e.target.value + "%"));
}
comparateur($("maison"), "dessin d’une maison", maison(false, "a") + maison(true, "b"));

for (const c of CHANTIERS) {
  const art = document.createElement("article"), pret = c.avant && c.apres, boite = document.createElement("div");
  if (pret) {
    boite.className = "compare";
    comparateur(boite, c.titre, `<img class="a" src="${txt(c.avant)}" alt="Avant : ${txt(c.titre)}" loading="lazy"><img class="b" src="${txt(c.apres)}" alt="Après : ${txt(c.titre)}" loading="lazy">`);
  } else {
    boite.className = "vide";
    boite.innerHTML = "<span>Photo avant<br>à ajouter</span><span>Photo après<br>à ajouter</span>";
  }
  art.append(boite);
  art.insertAdjacentHTML("beforeend", `<h3>${txt(c.titre)}</h3><p>${txt(c.lieu)}</p>`);
  $("chantiers").append(art);
}

/* ---------- Prestations ---------- */
const O = "#cf6a33", C = "#edf0da", N = "#1c222e", V = "#2f9a63";
const PRESTATIONS = [
  ["Fenêtres et portes", "En PVC, bois ou alu. Moins de courants d’air, moins de bruit et une maison plus facile à chauffer.",
    r(28, 24, 64, 72, C) + r(35, 31, 22, 58, "#9ec1e1") + r(63, 31, 22, 58, "#9ec1e1") + r(20, 96, 80, 7, N)],
  ["Volets roulants et battants", "Pour l’obscurité, la fraîcheur en été et la sécurité. Le battant garde le style d’une maison ancienne.",
    r(26, 20, 68, 14, N) + r(30, 34, 60, 66, "#9ec1e1") + rep(5, i => r(30, 34 + i * 9, 60, 7, C))],
  ["Portes de garage", "Une porte bien isolée et bien fermée, manuelle ou motorisée.",
    r(18, 36, 84, 66, C) + rep(3, i => r(18, 51 + i * 16, 84, 3, O)) + `<path d="M8 36L60 10l52 26z" fill="${N}"/>`],
  ["Portails, portillons et clôtures", "Pour fermer le terrain et accorder l’entrée avec la maison.",
    r(12, 34, 12, 68, N) + r(96, 34, 12, 68, N) + rep(8, i => r(28 + i * 8.4, 46, 5, 54, C)) + r(26, 54, 68, 5, C) + r(26, 88, 68, 5, C)],
  ["Stores intérieurs et extérieurs", "Pour régler la lumière dans une pièce ou faire de l’ombre sur la terrasse.",
    `<path d="M22 28H98L110 62H10z" fill="${C}"/><path d="M41 28H60V62H35zM79 28H98L110 62H85z" fill="${V}"/>` + r(18, 22, 84, 7, N) + r(26, 62, 4, 40, N) + r(90, 62, 4, 40, N)],
  ["Motorisations", "Volets, portail ou garage : ouvrir et fermer avec une télécommande ou un interrupteur.",
    `<rect x="42" y="30" width="36" height="74" rx="9" fill="${N}"/><path d="M60 40l9 12H51z" fill="${C}"/><path d="M60 92l9-12H51z" fill="${C}"/><circle cx="60" cy="66" r="6" fill="${V}"/><path d="M42 22q18-14 36 0" fill="none" stroke="${C}" stroke-width="5"/>`],
];
$("liste").innerHTML = PRESTATIONS.map(([t, d, s]) => `<article><svg viewBox="0 0 120 120" aria-hidden="true">${r(0, 0, 120, 120, O)}${s}</svg><div><h3>${t}</h3><p>${d}</p></div></article>`).join("");

/* ---------- Publication Facebook, chargée seulement au clic ---------- */
$("voir-fb").addEventListener("click", e => {
  const f = document.createElement("iframe");
  f.title = "Publication Facebook de SDC Homeco";
  f.allow = "encrypted-media; picture-in-picture; web-share";
  f.src = "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fsdc.homeco%2Fposts%2Fpfbid0oAdeuuyUVk89pfdhzcBVUzXcQaY1KVXKBkMXG18kcEikPdYVGsXcYWvDs9jYWUBdl&show_text=true&width=500";
  $("cadre-fb").append(f);
  e.target.remove();
});

/* ---------- Devis : ouvre la messagerie du visiteur ---------- */
$("devis").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  const corps = `Nom : ${v("nom")}\nTéléphone : ${v("telephone")}\nCommune : ${v("commune")}\nTravaux : ${v("travaux")}\n\n${v("message")}`;
  location.href = `mailto:sdchomeco@gmail.com?subject=${encodeURIComponent("Demande de devis : " + v("travaux"))}&body=${encodeURIComponent(corps.replace(/\n/g, "\r\n"))}`;
  $("retour").textContent = "Si votre messagerie ne s’est pas ouverte, écrivez à sdchomeco@gmail.com ou appelez le 06 89 81 89 61.";
});
}
