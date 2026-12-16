/* vanishing point — bottin d'avatars : recherche, filtre par statut et tri (bottin.js)
   Chargé seulement sur les pages qui contiennent un bottin (.vpb-list), par le module JavaScript du forum.
   Rien à ajouter dans le message : les contrôles sont créés ici à partir des lignes existantes. */
(function () {
  "use strict";

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function statut(row) {
    var em = row.querySelector(":scope > em");
    if (!em) return "pris";
    if (em.classList.contains("vpb-libre")) return "libre";
    if (em.classList.contains("vpb-reserve")) return "reserve";
    return "pris";
  }
  function cellule(row, i) {
    // 0 = faceclaim (<b>), 1 = personnage, 2 = joueur (les <span> de la ligne)
    if (i === 0) { var b = row.querySelector(":scope > b"); return b ? b.textContent.trim() : ""; }
    var sp = row.querySelectorAll(":scope > span");
    return sp[i - 1] ? sp[i - 1].textContent.trim() : "";
  }

  function init(list) {
    if (list.getAttribute("data-vpb") === "1") return;
    list.setAttribute("data-vpb", "1");

    var tete = list.querySelector(".vpb-row--tete");
    var rows = Array.prototype.slice.call(list.querySelectorAll(".vpb-row")).filter(function (r) { return r !== tete; });
    if (!rows.length) return;

    var etat = { q: "", s: "tous", col: -1, dir: 1 };

    // Barre d'outils : recherche + pastilles de statut + compteur
    var outils = document.createElement("div");
    outils.className = "vpb-outils";
    outils.innerHTML =
      '<input class="vpb-q" type="search" placeholder="Faceclaim, personnage, pseudo…" aria-label="Rechercher dans le bottin">' +
      '<div class="vpb-puces" role="group" aria-label="Filtrer par statut">' +
      '<button type="button" class="vpb-puce is-on" data-s="tous">Tous</button>' +
      '<button type="button" class="vpb-puce" data-s="libre">Libre</button>' +
      '<button type="button" class="vpb-puce" data-s="reserve">Réservé</button>' +
      '<button type="button" class="vpb-puce" data-s="pris">Pris</button>' +
      "</div>" +
      '<span class="vpb-nb" aria-live="polite"></span>';
    list.parentNode.insertBefore(outils, list);

    var vide = document.createElement("p");
    vide.className = "vpb-vide";
    vide.textContent = "Aucun résultat.";
    vide.hidden = true;
    list.appendChild(vide);

    var nb = outils.querySelector(".vpb-nb");

    function appliquer() {
      var n = 0, q = norm(etat.q);
      rows.forEach(function (r) {
        var ok = (etat.s === "tous" || statut(r) === etat.s) && (!q || norm(r.textContent).indexOf(q) !== -1);
        r.hidden = !ok;
        if (ok) n++;
      });
      nb.textContent = n + (n > 1 ? " avatars" : " avatar");
      vide.hidden = n !== 0;
    }

    function trier() {
      if (etat.col < 0) return;
      var tri = rows.slice().sort(function (a, b) {
        var x = cellule(a, etat.col), y = cellule(b, etat.col);
        if (!x && y) return 1;      // les cases vides en dernier
        if (x && !y) return -1;
        return x.localeCompare(y, "fr", { sensitivity: "base" }) * etat.dir;
      });
      tri.forEach(function (r) { list.insertBefore(r, vide); });
    }

    // Tri : clic sur « Faceclaim », « Personnage » ou « Joueur » dans la ligne d'intitulés
    if (tete) {
      var ths = tete.querySelectorAll(":scope > span");
      Array.prototype.slice.call(ths).slice(0, 3).forEach(function (th, i) {
        th.className += " vpb-tri";
        th.setAttribute("role", "button");
        th.setAttribute("tabindex", "0");
        var go = function () {
          etat.dir = etat.col === i ? -etat.dir : 1;
          etat.col = i;
          Array.prototype.slice.call(ths).forEach(function (t) { t.removeAttribute("data-tri"); });
          th.setAttribute("data-tri", etat.dir === 1 ? "asc" : "desc");
          trier();
        };
        th.addEventListener("click", go);
        th.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      });
    }

    outils.querySelector(".vpb-q").addEventListener("input", function (e) { etat.q = e.target.value; appliquer(); });
    Array.prototype.slice.call(outils.querySelectorAll(".vpb-puce")).forEach(function (p) {
      p.addEventListener("click", function () {
        etat.s = p.getAttribute("data-s");
        Array.prototype.slice.call(outils.querySelectorAll(".vpb-puce")).forEach(function (x) { x.classList.toggle("is-on", x === p); });
        appliquer();
      });
    });

    appliquer();
  }

  function go() {
    Array.prototype.slice.call(document.querySelectorAll(".vpb-list")).forEach(init);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
