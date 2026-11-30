(() => {
  const header = document.querySelector("[data-site-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.getElementById("mobile-menu");
  const openIcon = document.querySelector('[data-menu-icon="open"]');
  const closeIcon = document.querySelector('[data-menu-icon="close"]');
  let menuOpen = false;
  let scrolled = false;

  const paintHeader = () => {
    const active = scrolled || menuOpen;
    header.classList.toggle("border-ploy-border-primary", active);
    header.classList.toggle("border-transparent", !active);
  };

  const setMenu = (open) => {
    menuOpen = open;
    menu.hidden = !open;
    openIcon.toggleAttribute("hidden", open);
    closeIcon.toggleAttribute("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.style.overflow = open ? "hidden" : "";
    paintHeader();
  };

  const onScroll = () => {
    scrolled = window.scrollY > 8;
    paintHeader();
  };

  if (header) {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (header && toggle && menu && openIcon && closeIcon) {
    toggle.addEventListener("click", () => setMenu(!menuOpen));
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuOpen) setMenu(false);
    });
    window.matchMedia("(min-width: 64rem)").addEventListener("change", (event) => {
      if (event.matches && menuOpen) setMenu(false);
    });
  }

  const routeWrap = document.querySelector("[data-route-wrap]");
  const route = routeWrap?.querySelector("[data-route]");
  if (
    route &&
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    routeWrap.classList.add("js-route");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          route.setAttribute("data-drawn", "");
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(routeWrap);
  }
})();
