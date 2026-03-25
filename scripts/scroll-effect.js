function initScrollEffect() {
  const cardSelectors =
    ".profile-card, .experience-card, .about-me-card, .stack-card, .certifications-card";
  const cards = document.querySelectorAll(cardSelectors);

  function checkCardsInView() {
    if (window.innerWidth > 768) {
      cards.forEach((card) => {
        card.classList.add("card-visible");
        card.classList.remove("card-hide");
      });
      return;
    }

    const windowHeight = window.innerHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const viewportCenter = scrollTop + windowHeight / 2;

    cards.forEach((card) => {
      const cardRect = card.getBoundingClientRect();
      const cardTop = cardRect.top + scrollTop;
      const cardCenter = cardTop + cardRect.height / 2;

      const distanceFromCenter = Math.abs(viewportCenter - cardCenter);
      const maxDistance = windowHeight / 2;

      if (distanceFromCenter < maxDistance * 0.8) {
        card.classList.add("card-visible");
        card.classList.remove("card-hide");
      } else {
        card.classList.remove("card-visible");
        card.classList.add("card-hide");
      }
    });
  }

  checkCardsInView();

  let scrollTimeout;
  window.addEventListener("scroll", () => {
    if (scrollTimeout) {
      window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
      checkCardsInView();
    });
  });

  window.addEventListener("resize", () => {
    checkCardsInView();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollEffect);
} else {
  initScrollEffect();
}
