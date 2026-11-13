function initNavigation() {
  const menuButton = document.querySelector("#global-nav-toggle");
  const globalNav = document.querySelector(".global-nav");

  // Open and close the main menu.
  menuButton.addEventListener("click", function () {
    const isOpen = globalNav.classList.toggle("show");

    globalNav.inert = !isOpen;
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close Menu" : "Open Menu"
    );
  });

  // Set up each submenu button once.
  const submenuButtons = document.querySelectorAll(
    ".global-nav__split-button__toggle"
  );

  submenuButtons.forEach((button) => {
    const submenu = button.closest("li").querySelector("ul");

    // Skip the original category that has no submenu.
    if (!submenu) return;

    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", function () {
      const isOpen = submenu.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

export default initNavigation;