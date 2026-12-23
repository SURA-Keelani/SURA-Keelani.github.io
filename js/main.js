
// ========================================
// SURA KEELANI — PERSONAL PORTFOLIO
// Core Interactivity
// ========================================

"use strict";

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// 01. Dynamic Footer Year

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// 02. Mobile Navigation

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});


// 03. Typing Animation

const typingText = document.getElementById("typing-text");

const roles = [
    "Data Science",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Natural Language Processing"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    typingText.textContent = currentRole.substring(
        0,
        charIndex
    );

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentRole.length) {

        isDeleting = true;
        speed = 1800;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;

    } else {

        charIndex += isDeleting ? -1 : 1;

    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    if (reducedMotion) {
        typingText.textContent = roles[0];
    } else {
        typeEffect();
    }
}


// 04. Particle Background

const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");

let particles = [];
let width;
let height;

const mouse = {
    x: null,
    y: null
};

function resizeCanvas() {

    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createParticles();
}

class Particle {

    constructor() {

        this.x = Math.random() * width;
        this.y = Math.random() * height;

        this.size = Math.random() * 1.8 + 0.5;

        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;

        this.opacity = Math.random() * 0.5 + 0.15;

        this.color = Math.random() > 0.7
            ? "34, 211, 238"
            : "139, 92, 246";
    }

    update() {

        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;

        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        if (mouse.x !== null && mouse.y !== null) {

            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;

            const distance = Math.hypot(dx, dy);

            if (distance < 100 && distance > 0) {

                const force = (100 - distance) / 100;

                this.x += (dx / distance) * force;
                this.y += (dy / distance) * force;
            }
        }
    }

    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(${this.color}, ${this.opacity})`;

        ctx.fill();
    }
}

function createParticles() {

    const count = Math.min(
        85,
        Math.floor((width * height) / 15000)
    );

    particles = Array.from(
        { length: count },
        () => new Particle()
    );
}

function connectParticles() {

    for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;

            const distance = Math.hypot(dx, dy);

            if (distance < 110) {

                ctx.beginPath();

                ctx.strokeStyle =
                    `rgba(139, 92, 246, ${0.12 * (1 - distance / 110)})`;

                ctx.lineWidth = 0.6;

                ctx.moveTo(
                    particles[i].x,
                    particles[i].y
                );

                ctx.lineTo(
                    particles[j].x,
                    particles[j].y
                );

                ctx.stroke();
            }
        }
    }
}

function animateParticles() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {

        if (!reducedMotion) {
            particle.update();
        }

        particle.draw();
    });

    connectParticles();

    if (!reducedMotion) {
        requestAnimationFrame(animateParticles);
    }
}

window.addEventListener("pointermove", event => {

    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

document.documentElement.addEventListener("pointerleave", () => {

    mouse.x = null;
    mouse.y = null;
});

window.addEventListener("resize", () => {

    resizeCanvas();

    if (reducedMotion) {
        animateParticles();
    }
});

if (ctx) {
    resizeCanvas();
    animateParticles();
}


// 05. Initialization Message

console.log(
    "Sura Keelani | AI Portfolio initialized successfully."
);


// 06. Initialize 3D Neural Network

import("./neural-network.js")
    .then(({ initNeuralNetwork }) => {
        initNeuralNetwork();
    })
    .catch(error => {
        console.warn("3D visualization unavailable:", error);
    });


// ========================================
// 07. Interactive Profile Card
// ========================================

const profileFrame = document.getElementById(
    "profile-frame"
);

const profileWrapper = document.querySelector(
    ".profile-wrapper"
);

const supportsHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (
    profileFrame &&
    profileWrapper &&
    !reducedMotion &&
    supportsHover
) {

    profileWrapper.addEventListener(
        "pointermove",
        event => {

            const rect =
                profileWrapper.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((centerY - y) / centerY) * 8;

            const rotateY =
                ((x - centerX) / centerX) * 8;

            profileFrame.style.transform =
                `rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 scale(1.02)`;
        }
    );

    profileWrapper.addEventListener(
        "pointerleave",
        () => {

            profileFrame.style.transform =
                "rotateX(0deg) rotateY(0deg) scale(1)";
        }
    );
}



// ========================================
// 08. Skill Cards Spotlight Effect
// ========================================

if (!reducedMotion && supportsHover) {

    document.querySelectorAll(".skill-card")
        .forEach(card => {

            card.addEventListener("pointermove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                card.style.setProperty(
                    "--mouse-x",
                    `${x}px`
                );

                card.style.setProperty(
                    "--mouse-y",
                    `${y}px`
                );
            });
        });
}


// ========================================
// 09. Project Filtering
// ========================================

const projectFilters = document.querySelectorAll(
    ".filter-btn"
);

const projectCards = document.querySelectorAll(
    ".project-card"
);

projectFilters.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        projectFilters.forEach(btn => {

            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        projectCards.forEach(card => {

            const categories =
                card.dataset.category.split(" ");

            const matches =
                filter === "all" ||
                categories.includes(filter);

            card.hidden = !matches;
            card.style.transform = "";

        });

    });

});


// ========================================
// 10. Project Cards — 3D Tilt
// ========================================

if (!reducedMotion && supportsHover) {

    projectCards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((centerY - y) / centerY) * 5;

            const rotateY =
                ((x - centerX) / centerX) * 5;

            card.style.transform =
                `perspective(1200px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-4px)`;

        });

        card.addEventListener("pointerleave", () => {

            card.style.transform = "";

        });

    });

}



// ========================================
// 11. Certificate Cards Spotlight
// ========================================

if (!reducedMotion && supportsHover) {

    document.querySelectorAll(".certificate-card")
        .forEach(card => {

            card.addEventListener("pointermove", event => {

                const rect = card.getBoundingClientRect();

                card.style.setProperty(
                    "--mouse-x",
                    `${event.clientX - rect.left}px`
                );

                card.style.setProperty(
                    "--mouse-y",
                    `${event.clientY - rect.top}px`
                );

            });

        });
}



// ========================================
// 12. Contact Cards Spotlight
// ========================================

if (
    !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches &&
    window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches
) {

    document.querySelectorAll(".contact-card")
        .forEach(card => {

            card.addEventListener("pointermove", event => {

                const rect = card.getBoundingClientRect();

                card.style.setProperty(
                    "--mouse-x",
                    `${event.clientX - rect.left}px`
                );

                card.style.setProperty(
                    "--mouse-y",
                    `${event.clientY - rect.top}px`
                );

            });

        });

}


// ========================================
// 13. Dynamic Copyright Year
// ========================================

const footerYear = document.getElementById(
    "footer-year"
);

if (footerYear) {

    footerYear.textContent =
        new Date().getFullYear();

}



// ========================================
// 14. ADVANCED SCROLL INTERACTIONS
// ========================================

function initScrollInteractions() {

    const progressBar = document.getElementById(
        "scroll-progress"
    );

    const backToTop = document.getElementById(
        "back-to-top"
    );

    const sections = Array.from(
        document.querySelectorAll("section[id]")
    );

    const navigationLinks = Array.from(
        document.querySelectorAll(
            '#nav-links a[href^="#"]'
        )
    );

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let ticking = false;


    // Scroll Progress

    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollHeight > 0
            ? Math.min(
                1,
                Math.max(0, scrollTop / scrollHeight)
            )
            : 0;

        if (progressBar) {

            progressBar.style.transform =
                `scaleX(${progress})`;

        }

    }


    // Back to Top Visibility

    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.classList.toggle(
            "is-visible",
            window.scrollY > 500
        );

    }


    // Scroll Spy

    function updateActiveNavigation() {

        if (!sections.length) return;

        const offset = window.innerHeight * 0.35;

        let currentSection = sections[0].id;

        sections.forEach(section => {

            const rect =
                section.getBoundingClientRect();

            if (rect.top <= offset) {

                currentSection = section.id;

            }

        });

        const atBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5;

        if (atBottom) {

            currentSection =
                sections[sections.length - 1].id;

        }

        navigationLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                `#${currentSection}`;

            link.classList.toggle(
                "active",
                isActive
            );

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );

            }

        });

    }


    // Optimized Scroll Handler

    function updateScrollUI() {

        updateScrollProgress();

        updateBackToTop();

        updateActiveNavigation();

        ticking = false;

    }

    function requestScrollUpdate() {

        if (!ticking) {

            ticking = true;

            window.requestAnimationFrame(
                updateScrollUI
            );

        }

    }

    window.addEventListener(
        "scroll",
        requestScrollUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        requestScrollUpdate
    );

    window.addEventListener(
        "load",
        requestScrollUpdate
    );


    // Back to Top Action

    if (backToTop) {

        backToTop.addEventListener(
            "click",
            () => {

                window.scrollTo({

                    top: 0,

                    behavior: motionPreference.matches
                        ? "instant"
                        : "smooth"

                });

            }
        );

    }


    // Initial Update

    updateScrollUI();

}

initScrollInteractions();


// ========================================
// 15. SCROLL REVEAL ANIMATION
// ========================================

function initScrollReveal() {

    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    if (
        prefersReducedMotion ||
        !("IntersectionObserver" in window)
    ) return;


    const revealElements =
        document.querySelectorAll(

            ".section-heading, " +
            ".about-card, " +
            ".skill-card, " +
            ".project-card, " +
            ".education-card, " +
            ".certificates-heading, " +
            ".certificate-card, " +
            ".continuous-learning, " +
            ".contact-intro, " +
            ".contact-card, " +
            ".resume-panel"

        );


    const revealObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const element = entry.target;

                        element.classList.add(
                            "is-visible"
                        );

                        observer.unobserve(element);

                        setTimeout(() => {

                            element.classList.remove(
                                "reveal-pending",
                                "is-visible"
                            );

                            element.style.removeProperty(
                                "--reveal-delay"
                            );

                        }, 1000);

                    }

                });

            },

            {
                threshold: 0.08
            }

        );


    revealElements.forEach((element, index) => {

        const rect =
            element.getBoundingClientRect();

        // Keep currently visible content visible.

        if (rect.top < window.innerHeight) return;

        element.classList.add(
            "reveal-pending"
        );

        element.style.setProperty(

            "--reveal-delay",

            `${(index % 3) * 80}ms`

        );

        revealObserver.observe(element);

    });

}

initScrollReveal();
