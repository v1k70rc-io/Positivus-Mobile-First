export const initCarousel = () => {
  const carousel = document.querySelector('[data-js="testimonial-carousel"]');
  if (!carousel) return;

  const track = carousel.querySelector('[data-js="carousel-track"]');
  const viewport = carousel.querySelector('[data-js="carousel-viewport"]');
  const slides = carousel.querySelectorAll('[data-js="carousel-slide"]');
  const dots = carousel.querySelectorAll('[class="testimonial-carousel__dot"]');

  const prevButton = carousel.querySelector('[data-js="carousel-prev"]');
  const nextButton = carousel.querySelector('[data-js="carousel-next"]');

  if (
    !track ||
    !viewport ||
    !nextButton ||
    !prevButton ||
    slides.length === 0 ||
    dots.length === 0
  ) {
    return;
  }

  let currentIndex = 0;
  const lastIndex = slides.length - 1;

  const clampIndex = (index) => {
    return Math.max(0, Math.min(index, lastIndex));
  };

  const moveTrack = () => {
    const activeSlide = slides[currentIndex];

    const viewportCenter = viewport.clientWidth / 2;
    const slideCenter = activeSlide.offsetLeft + activeSlide.offsetWidth / 2;

    const offset = viewportCenter - slideCenter;

    track.style.transform = `translateX(${offset}px)`;
  };
  const resizeObserver = new ResizeObserver(() => {
    moveTrack();
  });
  resizeObserver.observe(viewport);

  const syncControls = () => {
    prevButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === lastIndex;
  };

  const syncDots = () => {
    dots.forEach((dot, index) => {
      const isActive = index === currentIndex;

      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };

  const render = () => {
    moveTrack();
    syncControls();
    syncDots();
  };

  const goTo = (index) => {
    currentIndex = clampIndex(index);
    render();
  };

  nextButton.addEventListener("click", () => {
    goTo(currentIndex + 1);
  });

  prevButton.addEventListener("click", () => {
    goTo(currentIndex - 1);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goTo(index);
    });
  });

  render();
};
