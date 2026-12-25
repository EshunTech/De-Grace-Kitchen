"use strict";

const whatsappNumber = "233557326625";

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

// Open or close the mobile navigation
function setMenuOpen(isOpen) {
  navigation.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
  menuToggle.textContent = isOpen ? "✕" : "☰";
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!navigation.classList.contains("open"));
});

// Close the menu after selecting a link
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Close the menu when tapping outside it
document.addEventListener("click", (event) => {
  if (
    !navigation.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

// Open WhatsApp with the selected meal
document.querySelectorAll(".order-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const food = button.dataset.food;

    const message =
      "Hello The Grace Kitchen! I would like to order " +
      food +
      ". Please, how much is it and is it available today?";

    const url =
      `https://wa.me/${whatsappNumber}?text=` + encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");
  });
});

// Automatically update the copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Animate elements as they enter the screen

const revealElements = document.querySelectorAll(
  ".highlight, .food-card, .section-heading, " +
    ".about-section .container, .contact-grid",
);

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
    },
  );

  revealElements.forEach((element, index) => {
    element.classList.add("reveal");

    element.style.transitionDelay = `${(index % 3) * 80}ms`;

    observer.observe(element);
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(() => {
        console.log("Service worker registered successfully.");
      })
      .catch((error) => {
        console.error("Service worker registration failed:", error);
      });
  });
}

let installPrompt = null;
const installButton = document.getElementById("installApp");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) return;

  await installPrompt.prompt();
  await installPrompt.userChoice;

  installPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  installButton.hidden = true;
});
