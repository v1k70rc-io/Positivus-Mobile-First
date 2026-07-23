export const initMenu = () => {
  const menuButton = document.querySelector('[data-js="menu-button"]');
  const siteNavigation = document.querySelector('[data-js="site-navigation"]');
  const menuIcon = document.querySelector('[data-js="menu-icon"]');
  const desktopMediaQuery = window.matchMedia("(min-width: 64em)");

  if (!menuButton || !siteNavigation || !menuIcon) {
    return;
  }

  const syncMenuState = () => {
    siteNavigation.hidden = !desktopMediaQuery.matches;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  };

  const closeMenu = () => {
    siteNavigation.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    menuIcon.src = "./assets/nav/Burger menu icon.svg";
  };

  const openMenu = () => {
    siteNavigation.hidden = false;
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close menu");
    menuIcon.src = "./assets/nav/Close menu icon.svg";
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  syncMenuState();
  desktopMediaQuery.addEventListener("change", syncMenuState);
};
