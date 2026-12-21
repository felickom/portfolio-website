document.addEventListener("DOMContentLoaded", () => {
  // Staggered fade-in animation for project cards
  const cards = document.querySelectorAll(".project-card");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card, index) => {
      card.style.transitionDelay = `${index * 0.07}s`;
      observer.observe(card);
    });
  } else {
    cards.forEach((card) => card.classList.add("is-visible"));
  }

  // Scroll-spy for sticky navbar links
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const sections = [
    { id: "home", el: document.getElementById("home") },
    { id: "projects", el: document.getElementById("projects") },
    { id: "about", el: document.getElementById("about") },
  ].filter((s) => s.el !== null);

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      if (target === `#${id}`) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  };

  const updateScrollSpy = () => {
    const scrollPos = window.scrollY + 120;
    const aboutEl = document.getElementById("about");

    if (scrollPos < 160) {
      setActive("home");
    } else if (aboutEl && scrollPos >= aboutEl.offsetTop - 40) {
      setActive("about");
    } else {
      setActive("projects");
    }
  };

  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  updateScrollSpy();

  // Collapse mobile navbar after clicking a link
  const navbarCollapse = document.getElementById("mainNavbar");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show") && window.bootstrap) {
        const bsCollapse = window.bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });
});
