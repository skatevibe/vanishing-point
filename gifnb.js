/* ==========================================================================
   vanishing point — GIF en noir et blanc (gifnb.js)
   --------------------------------------------------------------------------
   Champ de profil « Noir et blanc » (liste Non / Oui, créé dans
   Utilisateurs & Groupes > Profils). Si le membre répond « Oui » :
   - sur son profil : le GIF de l'encart passe en noir et blanc ;
   - dans ses messages : les GIF de la fiche (.vpf-ban et .vpf-aes-gif) aussi.
   Le script lit la valeur, pose la classe « vp-nb » sur le profil / le message,
   puis cache le champ lui-même (un réglage, pas une info à afficher).
   Rien à faire côté membre : il choisit Oui dans « Modifier mon profil ».
   Styles : gifnb.css
   ========================================================================== */
(function () {
  "use strict";

  function norm(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/\s+/g, " ")
      .replace(/\s*:\s*$/, "")
      .trim()
      .toLowerCase();
  }

  function estLeChamp(libelle) {
    return norm(libelle) === "noir et blanc";
  }

  function estOui(texte) {
    return /^oui\b/.test(norm(texte));
  }

  /* Valeur d'une case du profil, sans le menu de modification en ligne
     (ses options « Aucun / Non / Oui » fausseraient la lecture). */
  function valeurProfil(boite) {
    var v = boite.querySelector(".ur-box__value");
    if (!v) return "";
    var copie = v.cloneNode(true);
    copie.querySelectorAll(".field_editable, .ur-more").forEach(function (n) {
      n.remove();
    });
    return copie.textContent;
  }

  function passe() {
    /* Profil */
    document.querySelectorAll(".ur-box[data-ur-field]").forEach(function (boite) {
      var lib = boite.querySelector(".ur-box__label");
      if (!lib || !estLeChamp(lib.textContent)) return;
      var racine = boite.closest(".ur-profile") || document.querySelector(".ur-profile");
      if (racine) racine.classList.toggle("vp-nb", estOui(valeurProfil(boite)));
      boite.hidden = true;
    });

    /* Messages */
    document.querySelectorAll(".ur-post").forEach(function (post) {
      post.querySelectorAll(".ur-field").forEach(function (champ) {
        var lib = champ.querySelector(".ur-field__label");
        if (!lib || !estLeChamp(lib.textContent)) return;
        var val = champ.querySelector(".ur-field__value");
        post.classList.toggle("vp-nb", estOui(val && val.textContent));
        champ.hidden = true;
      });
    });
  }

  var minuteur = 0;
  function planifier() {
    clearTimeout(minuteur);
    minuteur = setTimeout(passe, 120);
  }

  function demarrer() {
    passe();
    /* le script du thème range les champs après coup : on repasse quand la page bouge */
    var suivi = new MutationObserver(planifier);
    suivi.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () {
      suivi.disconnect();
    }, 15000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
