export const initBackToTop = () => {
  const button = document.querySelector('[data-js="back-to-top"]');

  if (!button) {
    return;
  }

  const control = new AbortController();

  let lastScrollY = window.scrollY;
  const MINIMO_PARA_MOSTRAR = 500;

  const scrollHandler = () => {
    let currentScrollY = window.scrollY;

    if (currentScrollY < lastScrollY && currentScrollY > MINIMO_PARA_MOSTRAR) {
      button.setAttribute("data-visible", "true");
      button.setAttribute("aria-hidden", "false");
    } else {
      button.setAttribute("data-visible", "false");
      button.setAttribute("aria-hidden", "true");
    }

    lastScrollY = currentScrollY;
  };

  const clickHandler = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  window.addEventListener("scroll", scrollHandler, { signal: control.signal });
  button.addEventListener("click", clickHandler, { signal: control.signal });

  return () => control.abort();
};
