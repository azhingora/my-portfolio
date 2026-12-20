const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
  }, { passive: true });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".hero-art, .flip-card").forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        const bounds = element.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        element.style.setProperty("--tilt-x", `${x * 5}deg`);
        element.style.setProperty("--tilt-y", `${y * -5}deg`);
      });
      element.addEventListener("pointerleave", () => {
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
      });
    });
  }
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  });
});

document.querySelector(".flip-card").addEventListener("click", (event) => {
  const card = event.currentTarget;
  const isFlipped = card.getAttribute("aria-pressed") === "true";
  card.setAttribute("aria-pressed", String(!isFlipped));
  card.classList.toggle("is-flipped", !isFlipped);
});

const skillInfo = {
  html: ["01", "HTML", "Clear, accessible structure is where every good web experience begins."],
  css: ["02", "CSS", "Responsive layouts, thoughtful details, and visual polish for the web."],
  javascript: ["03", "JAVASCRIPT", "The language I use to bring interactions and useful behaviour to life."],
  nodejs: ["04", "NODE.JS", "Exploring JavaScript beyond the browser and learning server-side fundamentals."],
};

const skillButtons = document.querySelectorAll(".skill-chip");
skillButtons.forEach((button) => {
  button.addEventListener("click", () => {
    skillButtons.forEach((chip) => {
      chip.classList.remove("is-active");
      chip.setAttribute("aria-pressed", "false");
    });
    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    const [number, title, description] = skillInfo[button.dataset.skill];
    document.querySelector(".skill-detail__number").textContent = number;
    document.querySelector(".skill-detail h3").textContent = title;
    document.querySelector(".skill-detail p").textContent = description;
  });
});

const projectPanels = document.querySelectorAll(".project-panel");
const projectToggleButtons = document.querySelectorAll(".project-panel__toggle");
const openProject = (panel) => {
  projectPanels.forEach((item) => {
    const active = item === panel;
    item.classList.toggle("is-open", active);
    const toggle = item.querySelector(".project-panel__toggle");
    const title = item.querySelector("h3").innerText.replace(/\s+/g, " ").trim();
    toggle.setAttribute("aria-expanded", String(active));
    toggle.setAttribute("aria-label", `${active ? "Hide" : "Show"} ${title} details`);
    const details = item.querySelector(".project-panel__content");
    details.setAttribute("aria-hidden", String(!active));
    details.toggleAttribute("inert", !active);
  });
};

const toggleProject = (panel) => {
  openProject(panel.classList.contains("is-open") ? null : panel);
};

projectPanels.forEach((panel) => {
  panel.addEventListener("click", (event) => {
    if (event.target.closest("a, button")) return;
    openProject(panel);
  });
});

projectToggleButtons.forEach((button, index) => {
  button.addEventListener("click", () => toggleProject(projectPanels[index]));
  button.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = (index + 1) % projectPanels.length;
      projectToggleButtons[nextIndex].focus();
      const next = projectPanels[nextIndex];
      openProject(next);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const previousIndex = (index - 1 + projectPanels.length) % projectPanels.length;
      projectToggleButtons[previousIndex].focus();
      const previous = projectPanels[previousIndex];
      openProject(previous);
    }
  });
});

const arc = document.querySelector(".scroll-arc__value");
const arcLength = 2 * Math.PI * 22;
arc.style.strokeDasharray = String(arcLength);

let scrollTicking = false;
const updateScrollArc = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  arc.style.strokeDashoffset = String(arcLength * (1 - progress));
  scrollTicking = false;
};

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollArc);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollArc();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section-heading, .about__grid, .skills__grid, .skill-tags, .work__intro, .project-accordion, .journey__grid, .contact__glass").forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});
