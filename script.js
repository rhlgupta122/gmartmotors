(() => {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.getElementById("mobile-menu");
  const openIcon = document.querySelector('[data-menu-icon="open"]');
  const closeIcon = document.querySelector('[data-menu-icon="close"]');
  if (!toggle || !menu || !openIcon || !closeIcon) return;

  let menuOpen = false;

  const setMenu = (open) => {
    menuOpen = open;
    menu.hidden = !open;
    openIcon.toggleAttribute("hidden", open);
    closeIcon.toggleAttribute("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => setMenu(!menuOpen));
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) setMenu(false);
  });
  window.matchMedia("(min-width: 80rem)").addEventListener("change", (event) => {
    if (event.matches && menuOpen) setMenu(false);
  });
})();
