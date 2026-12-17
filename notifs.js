/* ==========================================================================
   vanishing point — panneau de notifications (notifs.js)
   --------------------------------------------------------------------------
   Forumactif range les notifications dans sa barre d'outils (#fa_toolbar),
   que le thème masque. Ce script ajoute une cloche « Notifications » dans la
   barre du haut, avec un compteur et un panneau déroulant, à partir de la liste
   que Forumactif remplit déjà (#notif_list, #notif_unread).
   - Rien n'est modifié dans la barre d'origine : on la lit, on la copie.
   - Les liens gardent leur ?nid=… : ouvrir une notification la marque comme lue.
   - La croix appelle le bouton « supprimer » d'origine de la notification.
   - Si la page n'a pas de notifications (visiteur non connecté), rien ne s'ajoute.
   Styles : notifs.css
   ========================================================================== */
(function () {
  "use strict";

  var essais = 0;

  function trouver() {
    var nav = document.querySelector(".ur-topbar__nav");
    var liste = document.getElementById("notif_list");
    if (nav && liste) return demarrer(nav, liste);
    if (++essais < 60) setTimeout(trouver, 150);
  }

  function el(tag, cls, texte) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texte != null) e.textContent = texte;
    return e;
  }

  function demarrer(nav, liste) {
    if (document.querySelector(".vp-notif")) return;

    var li = el("li");
    var bouton = el("a", "mainmenu vp-notif");
    bouton.href = "#";
    bouton.setAttribute("role", "button");
    bouton.setAttribute("aria-haspopup", "true");
    bouton.setAttribute("aria-expanded", "false");
    bouton.title = "Notifications";
    var libelle = el("span", "vp-notif__label", "Notifications");
    var pastille = el("span", "vp-notif__n");
    pastille.hidden = true;
    bouton.appendChild(libelle);
    bouton.appendChild(pastille);

    var panneau = el("div", "vp-notif__menu");
    panneau.hidden = true;
    panneau.setAttribute("role", "region");
    panneau.setAttribute("aria-label", "Notifications");
    var entete = el("div", "vp-notif__head");
    entete.appendChild(el("span", "vp-notif__title", "Notifications"));
    var total = el("span", "vp-notif__count");
    entete.appendChild(total);
    var corps = el("ul", "vp-notif__list");
    panneau.appendChild(entete);
    panneau.appendChild(corps);

    li.appendChild(bouton);
    li.appendChild(panneau);

    /* juste avant « Déconnexion » s'il existe, sinon à la fin */
    var sortie = nav.querySelector('a[href*="logout"]');
    var apres = sortie && sortie.closest("li");
    if (apres && apres.parentNode === nav) nav.insertBefore(li, apres);
    else nav.appendChild(li);

    function nombreNonLus() {
      var n = document.getElementById("notif_unread");
      var m = n && n.textContent.match(/\d+/);
      return m ? parseInt(m[0], 10) : liste.querySelectorAll("li.unread").length;
    }

    function dessiner() {
      var lus = nombreNonLus();
      pastille.hidden = lus === 0;
      pastille.textContent = lus > 99 ? "99+" : String(lus);
      bouton.classList.toggle("has-unread", lus > 0);
      bouton.title = lus ? "Notifications (" + lus + " non lue" + (lus > 1 ? "s" : "") + ")" : "Notifications";
      total.textContent = lus ? lus + " non lue" + (lus > 1 ? "s" : "") : "";

      corps.textContent = "";
      var items = liste.querySelectorAll("li[id^='n']");
      if (!items.length) {
        corps.appendChild(el("li", "vp-notif__empty", "Aucune notification."));
        return;
      }
      items.forEach(function (src) {
        var texte = src.querySelector(".contentText");
        if (!texte) return;
        var temps = src.querySelector(".contentTime");
        var ligne = el("li", "vp-notif__item" + (src.classList.contains("unread") ? " is-unread" : ""));
        var contenu = el("div", "vp-notif__text");
        Array.prototype.forEach.call(texte.childNodes, function (n) {
          contenu.appendChild(n.cloneNode(true));
        });
        ligne.appendChild(contenu);
        if (temps) ligne.appendChild(el("div", "vp-notif__time", temps.textContent.trim()));
        var croix = src.querySelector("a.delete");
        if (croix) {
          var x = el("button", "vp-notif__x");
          x.type = "button";
          x.setAttribute("aria-label", "Supprimer cette notification");
          x.addEventListener("click", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            croix.click();
            ligne.remove();
            if (!corps.children.length) dessiner();
          });
          ligne.appendChild(x);
        }
        corps.appendChild(ligne);
      });
    }

    function ouvrir(oui) {
      panneau.hidden = !oui;
      bouton.setAttribute("aria-expanded", oui ? "true" : "false");
      bouton.classList.toggle("is-open", oui);
      if (oui) {
        var rech = document.getElementById("search_menu");
        if (rech) rech.style.display = "none";
        dessiner();
      }
    }

    bouton.addEventListener("click", function (ev) {
      ev.preventDefault();
      ouvrir(panneau.hidden);
    });
    document.addEventListener("click", function (ev) {
      if (!panneau.hidden && !li.contains(ev.target)) ouvrir(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !panneau.hidden) {
        ouvrir(false);
        bouton.focus();
      }
    });

    /* Forumactif met la liste à jour tout seul : on suit ses changements */
    var minuteur = 0;
    var suivi = new MutationObserver(function () {
      clearTimeout(minuteur);
      minuteur = setTimeout(function () {
        var courante = document.getElementById("notif_list");
        if (courante && courante !== liste) liste = courante;
        dessiner();
      }, 120);
    });
    var barre = document.getElementById("fa_toolbar") || liste.parentNode;
    suivi.observe(barre, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class"] });

    dessiner();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", trouver);
  else trouver();
})();
