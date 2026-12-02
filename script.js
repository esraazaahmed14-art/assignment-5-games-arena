// ---------- Our Latest Games ----------
document.addEventListener("DOMContentLoaded", () => {
  const carouselEl = document.getElementById("gamesCarousel");
  if (!carouselEl) return;

  const cards = carouselEl.querySelectorAll(".game-card");
  const prevBtn = document.getElementById("gamesPrev");
  const nextBtn = document.getElementById("gamesNext");
  const lastIndex = carouselEl.querySelectorAll(".carousel-item").length - 1;

  // wrap: false => في آخر سلايد السهم يقف ومش يرجع لأول واحدة
  bootstrap.Carousel.getOrCreateInstance(carouselEl, { wrap: false });

  // الضغط على الكارد: بتتفتح، وأي كارد تانية بتتقفل
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const willOpen = !card.classList.contains("is-open");
      closeCards();
      if (willOpen) {
        card.classList.add("is-open");
        card.setAttribute("aria-expanded", "true");
      }
    });
  });

  function closeCards() {
    cards.forEach(c => {
      c.classList.remove("is-open");
      c.setAttribute("aria-expanded", "false");
    });
  }

  // الأسهم عمرها ما بتتقفل، بتبان باهتة بس في أول وآخر سلايد
  function updateArrows(index) {
    prevBtn.classList.toggle("is-end", index === 0);
    nextBtn.classList.toggle("is-end", index === lastIndex);
  }
  updateArrows(0);

  carouselEl.addEventListener("slide.bs.carousel", closeCards);
  carouselEl.addEventListener("slid.bs.carousel", e => updateArrows(e.to));
});