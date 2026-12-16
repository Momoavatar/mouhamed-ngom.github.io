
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


// ========================================
// FORMULAIRE DE CONTACT
// ========================================

const contactForm = document.querySelector("[data-form]");

if (contactForm) {
  const formInputs = contactForm.querySelectorAll("[data-form-input]");
  const statusMessage = contactForm.querySelector("[data-form-status]");
  const emailDraft = contactForm.querySelector("[data-email-draft]");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Vérifier les champs obligatoires
    if (!contactForm.reportValidity()) {
      return;
    }

    const fullname = contactForm.elements.fullname.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();

    // Vérifier que les champs ne sont pas vides
    if (!fullname || !email || !subject || !message) {
      statusMessage.textContent =
        "Veuillez remplir tous les champs du formulaire.";
      return;
    }

    // Construire le contenu du message
    const emailBody = [
      "Nom : " + fullname,
      "Adresse e-mail : " + email,
      "",
      "Message :",
      message
    ].join("\n");

    // Préparer le lien mailto
    const mailtoLink =
      "mailto:ngommouhamed718@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(emailBody);

    // Afficher le lien de préparation de l'e-mail
    emailDraft.href = mailtoLink;
    emailDraft.hidden = false;

    statusMessage.textContent =
      "Votre message est prêt. Cliquez sur « Ouvrir mon application e-mail » pour l'envoyer.";

    // Ouvrir l'application de messagerie
    window.location.href = mailtoLink;
  });

  // ========================================
// FILTRAGE DES PROJETS DU PORTFOLIO
// ========================================

const projectFilters = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll("[data-project-category]");

projectFilters.forEach((filter) => {
  filter.addEventListener("click", () => {

    const selectedCategory = filter.dataset.projectFilter;

    // Actualiser le bouton actif
    projectFilters.forEach((button) => {
      button.classList.remove("active");
    });

    filter.classList.add("active");

    // Afficher les projets correspondants
    projectCards.forEach((card) => {
      const projectCategory = card.dataset.projectCategory;

      if (
        selectedCategory === "all" ||
        selectedCategory === projectCategory
      ) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });

  });
});
}
