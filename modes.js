/* vanishing point — modes d'affichage (modes.js)
   - bouton « Animations » à 3 niveaux : complètes → réduites → aucune
   - bouton « Mode lecture » sur les pages de sujet
   Le choix est gardé dans le navigateur du membre (localStorage). Le style est dans modes.css. */
(function () {
  "use strict";
  var R = document.documentElement;
  var NIVEAUX = ["on", "calm", "off"];
  var TITRES = {
    on: "Animations complètes (cliquer pour les réduire)",
    calm: "Animations réduites : fonds fixes (cliquer pour tout couper)",
    off: "Aucune animation (cliquer pour tout remettre)"
  };

  function lire(cle, defaut) { try { return localStorage.getItem(cle) || defaut; } catch (e) { return defaut; } }
  function ecrire(cle, v) { try { localStorage.setItem(cle, v); } catch (e) { e = null; } }

  function niveau() { var n = lire("vp-anim", "on"); return NIVEAUX.indexOf(n) < 0 ? "on" : n; }
  function appliquerAnim(n) {
    R.classList.toggle("vp-calm", n === "calm");
    R.classList.toggle("vp-noanim", n === "off");
  }

  function boutonAnim(dock, apres) {
    if (dock.querySelector(".vd-anim")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "vd-anim";
    b.innerHTML = "<i></i>";
    function maj() {
      var n = niveau();
      b.setAttribute("aria-pressed", n === "on" ? "true" : n === "calm" ? "mixed" : "false");
      b.title = TITRES[n];
      b.setAttribute("aria-label", TITRES[n]);
    }
    b.addEventListener("click", function () {
      var n = NIVEAUX[(NIVEAUX.indexOf(niveau()) + 1) % NIVEAUX.length];
      ecrire("vp-anim", n);
      appliquerAnim(n);
      maj();
    });
    maj();
    dock.insertBefore(b, apres ? apres.nextSibling : null);
  }

  function boutonLecture(dock, apres) {
    if (!document.querySelector(".ur-post") || dock.querySelector(".vd-read")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "vd-read";
    b.innerHTML = "<i></i>";
    function maj() {
      var on = R.classList.contains("vp-read");
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.title = on ? "Quitter le mode lecture" : "Mode lecture : profil réduit, moins de décor";
      b.setAttribute("aria-label", b.title);
    }
    b.addEventListener("click", function () {
      var on = R.classList.toggle("vp-read");
      ecrire("vp-read", on ? "on" : "off");
      maj();
    });
    maj();
    dock.insertBefore(b, apres ? apres.nextSibling : null);
  }

  appliquerAnim(niveau());
  if (lire("vp-read", "off") === "on") R.classList.add("vp-read");

  // le dock est construit un peu plus tard par le thème : on attend qu'il soit prêt
  var essais = 0;
  (function attendre() {
    var dock = document.querySelector(".vdock");
    var theme = dock && dock.querySelector(".ur-theme");
    if (theme) {
      var ancien = dock.querySelector(".vd-anim");
      boutonAnim(dock, theme);
      boutonLecture(dock, dock.querySelector(".vd-anim") || theme);
      return;
    }
    if (++essais < 60) setTimeout(attendre, 150);
  })();
})();
