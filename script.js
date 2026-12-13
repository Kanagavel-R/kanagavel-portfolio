/* =========================================
   PORTFOLIO INTERACTIONS
========================================= */

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const typingText = document.getElementById("typingText");
const scrollProgress = document.getElementById("scrollProgress");
const currentYear = document.getElementById("currentYear");
const navbar = document.querySelector(".navbar");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =========================================
   FOOTER YEAR
========================================= */

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   THEME TOGGLE
========================================= */

function applyTheme(theme) {
    document.body.classList.toggle("light-theme", theme === "light");

    if (!themeToggle) return;

    const icon = themeToggle.querySelector("i");

    if (icon) {
        icon.className = theme === "light"
            ? "fas fa-sun"
            : "fas fa-moon";
    }

    themeToggle.setAttribute(
        "aria-label",
        theme === "light"
            ? "Switch to dark theme"
            : "Switch to light theme"
    );
}

let savedTheme = "dark";

try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (_) {
    // Storage may be unavailable.
}

applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-theme")
        ? "dark"
        : "light";

    applyTheme(nextTheme);

    try {
        localStorage.setItem("portfolio-theme", nextTheme);
    } catch (_) {
        // Theme remains active for the current page view.
    }
});


/* =========================================
   MOBILE NAVIGATION
========================================= */

function closeMenu() {
    if (!navLinks || !menuToggle) return;

    navLinks.classList.remove("open", "active");

    menuToggle.setAttribute("aria-expanded", "false");

    const icon = menuToggle.querySelector("i");

    if (icon) {
        icon.className = "fas fa-bars";
    }
}

menuToggle?.addEventListener("click", () => {
    if (!navLinks) return;

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    const icon = menuToggle.querySelector("i");

    if (icon) {
        icon.className = isOpen
            ? "fas fa-times"
            : "fas fa-bars";
    }
});

// Close menu after clicking a navigation link.
navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

// Close menu when clicking outside.
document.addEventListener("click", event => {
    if (
        navLinks &&
        menuToggle &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }
});

// Close menu using Escape key.
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// Close menu when switching to desktop layout.
window.addEventListener("resize", () => {
    if (window.innerWidth > 1050) {
        closeMenu();
    }
});


/* =========================================
   TYPING ANIMATION
========================================= */

if (typingText) {
    const roles = [
        "Python Backend Developer",
        "AI Application Developer",
        "Generative AI Enthusiast"
    ];

    if (prefersReducedMotion) {
        typingText.textContent = roles[0];
    } else {
        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const role = roles[roleIndex];

            charIndex += deleting ? -1 : 1;

            typingText.textContent = role.substring(0, charIndex);

            let delay = deleting ? 45 : 85;

            if (!deleting && charIndex === role.length) {
                deleting = true;
                delay = 1400;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 350;
            }

            window.setTimeout(typeEffect, delay);
        }

        typeEffect();
    }
}


/* =========================================
   SCROLL PROGRESS AND HEADER
========================================= */

function updateScrollUI() {
    const scrollTop =
        window.scrollY || document.documentElement.scrollTop;

    const scrollableHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    if (scrollProgress) {
        const progress = scrollableHeight > 0
            ? (scrollTop / scrollableHeight) * 100
            : 0;

        scrollProgress.style.width = `${progress}%`;
    }

    navbar?.classList.toggle("scrolled", scrollTop > 30);
}


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const pageSections = document.querySelectorAll("main section[id]");
const pageNavLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {
    const marker = window.scrollY + 150;

    let activeId = "home";

    pageSections.forEach(section => {
        if (marker >= section.offsetTop) {
            activeId = section.id;
        }
    });

    pageNavLinks.forEach(link => {
        const active =
            link.getAttribute("href") === `#${activeId}`;

        link.classList.toggle("active", active);

        if (active) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}


/* =========================================
   OPTIMIZED SCROLL EVENT
========================================= */

let scrollTicking = false;

window.addEventListener("scroll", () => {
    if (scrollTicking) return;

    scrollTicking = true;

    window.requestAnimationFrame(() => {
        updateScrollUI();
        updateActiveNavigation();

        scrollTicking = false;
    });

}, { passive: true });


/* =========================================
   INITIALIZE
========================================= */

updateScrollUI();
updateActiveNavigation();

window.addEventListener("load", () => {
    document.body.classList.add("page-loaded");
});