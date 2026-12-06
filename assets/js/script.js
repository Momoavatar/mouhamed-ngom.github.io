
"use strict";

// Indique que JavaScript est disponible
document.documentElement.classList.add("js");

// ========================================
// NAVIGATION ENTRE LES RUBRIQUES
// ========================================

const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const targetPage = link.dataset.navLink;
    const targetArticle = document.querySelector(
      `[data-page="${targetPage}"]`
    );

    if (!targetArticle) return;

    // Masquer toutes les rubriques
    pages.forEach((page) => {
      page.classList.remove("active");
    });

    // Afficher la rubrique sélectionnée
    targetArticle.classList.add("active");

    // Actualiser le menu
    navigationLinks.forEach((navLink) => {
      navLink.classList.remove("active");
      navLink.removeAttribute("aria-current");
    });

    link.classList.add("active");
    link.setAttribute("aria-current", "page");

    // Revenir en haut de la page
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

