// Shared code for the global navigation menu. Imported by setHeaderFooter.mjs
// so every page that sets its header/footer also gets a working menu.

function toggleMainMenu(ev) {
  // the click may land on the icon or text inside the button
  const button = ev.target.closest("button");
  const globalNav = document.querySelector(".global-nav");
  const isOpen = globalNav.classList.toggle("show");

  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? "Close Menu" : "Open Menu");
}

function toggleSubmenu(ev) {
  // start at the button, find the li it lives in, then the submenu inside that li
  const button = ev.target.closest("button");
  const submenu = button.closest("li").querySelector(".global-nav__submenu");
  const isOpen = submenu.classList.toggle("show");

  button.setAttribute("aria-expanded", String(isOpen));
}

export function enableNavigation() {
  document
    .querySelector("#global-nav-toggle")
    .addEventListener("click", toggleMainMenu);

  document
    .querySelectorAll(".global-nav__split-button__toggle")
    .forEach((button) => button.addEventListener("click", toggleSubmenu));
}
