/* ==========================================================
   Projet Animaux — Petits scripts du site
   1) Sommaire automatique des articles
   2) Filtre visuel de la barre de recherche (page d'accueil)
   ========================================================== */

(function () {
  "use strict";

  /* ---------- 1) Sommaire automatique ---------- */
  function slugifier(texte) {
    return texte
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function construireSommaire() {
    var conteneur = document.getElementById("sommaire-liste");
    var article = document.querySelector(".article");
    if (!conteneur || !article) return;

    var titres = article.querySelectorAll("h2, h3");
    var utilises = {};
    var liste = document.createElement("ul");

    titres.forEach(function (titre) {
      var base = slugifier(titre.textContent) || "section";
      var id = titre.id || base;
      var n = 2;
      while (utilises[id]) {
        id = base + "-" + n++;
      }
      utilises[id] = true;
      titre.id = id;

      var li = document.createElement("li");
      li.className = "niveau-" + titre.tagName.charAt(1);
      var lien = document.createElement("a");
      lien.href = "#" + id;
      lien.textContent = titre.textContent;
      li.appendChild(lien);
      liste.appendChild(li);
    });

    conteneur.appendChild(liste);
  }

  /* ---------- 2) Filtre de recherche visuel ---------- */
  function activerRecherche() {
    var formulaire = document.getElementById("recherche");
    var champ = document.getElementById("recherche-champ");
    if (!formulaire || !champ) return;

    var cartes = document.querySelectorAll("[data-mots]");

    function filtrer() {
      var terme = champ.value.trim().toLowerCase();
      cartes.forEach(function (carte) {
        var contenu = (carte.getAttribute("data-mots") + " " + carte.textContent).toLowerCase();
        carte.style.display = !terme || contenu.indexOf(terme) !== -1 ? "" : "none";
      });
    }

    champ.addEventListener("input", filtrer);
    formulaire.addEventListener("submit", function (e) {
      e.preventDefault();
      filtrer();
      var cible = document.getElementById("animaux");
      if (cible) cible.scrollIntoView({ behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    construireSommaire();
    activerRecherche();
  });
})();
