// Cache the main interactive elements once so the script stays easy to follow.
const body = document.body;
const menuToggle = document.getElementById("menu-toggle");
const navLinksContainer = document.getElementById("nav-links");
const navLinks = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("theme-toggle");
const typingText = document.getElementById("typing-text");
const scrollTopButton = document.getElementById("scroll-top");
const revealItems = document.querySelectorAll(".reveal");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const sections = document.querySelectorAll("main section[id]");

// Mobile navigation toggle.
if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinksContainer.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        body.classList.toggle("menu-open", isOpen);
    });
}

// Close the mobile menu after clicking a navigation item.
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinksContainer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        body.classList.remove("menu-open");
    });
});

// Theme handling with local storage so the selected mode stays saved.
function updateThemeIcon(theme) {
    themeToggle.innerHTML = theme === "dark"
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
    themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
}

function applyTheme(theme) {
    body.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    updateThemeIcon(theme);
}

const savedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
    const nextTheme = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
});

// Typing animation for the hero subtitle.
const typingPhrases = [
    "Android development.",
    "UI/UX design.",
    "clean code and problem-solving.",
    "impactful applications."
];

let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function runTypingAnimation() {
    const currentPhrase = typingPhrases[phraseIndex];

    if (!deleting) {
        typingText.textContent = currentPhrase.slice(0, characterIndex + 1);
        characterIndex += 1;

        if (characterIndex === currentPhrase.length) {
            deleting = true;
            setTimeout(runTypingAnimation, 1200);
            return;
        }
    } else {
        typingText.textContent = currentPhrase.slice(0, characterIndex - 1);
        characterIndex -= 1;

        if (characterIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        }
    }

    const speed = deleting ? 50 : 95;
    setTimeout(runTypingAnimation, speed);
}

if (typingText) {
    runTypingAnimation();
}

// Reveal sections on scroll for a polished feel.
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Highlight the current navigation item while scrolling.
function highlightActiveSection() {
    const scrollPosition = window.scrollY + 160;
    let currentSectionId = sections[0].id;

    sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
            currentSectionId = section.id;
        }
    });

    navLinks.forEach((link) => {
        const matches = link.getAttribute("href") === `#${currentSectionId}`;
        link.classList.toggle("active", matches);
    });
}

// Show or hide the scroll-to-top button based on how far the user has scrolled.
function toggleScrollTopButton() {
    scrollTopButton.classList.toggle("visible", window.scrollY > 500);
}

window.addEventListener("scroll", () => {
    highlightActiveSection();
    toggleScrollTopButton();
});

highlightActiveSection();
toggleScrollTopButton();

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Basic contact form validation for browser-only use.
function showFieldError(input, message) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector(".error-message");
    formGroup.classList.add("error");
    errorElement.textContent = message;
}

function clearFieldError(input) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector(".error-message");
    formGroup.classList.remove("error");
    errorElement.textContent = "";
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    return /^[+\d\s()-]{7,20}$/.test(phone);
}

function validateForm() {
    let isValid = true;
    const fields = [
        {
            input: document.getElementById("name"),
            message: "Please enter your name."
        },
        {
            input: document.getElementById("email"),
            message: "Please enter a valid email address."
        },
        {
            input: document.getElementById("phone"),
            message: "Please enter a valid mobile number or leave it blank."
        },
        {
            input: document.getElementById("subject"),
            message: "Please enter a subject."
        },
        {
            input: document.getElementById("message"),
            message: "Please enter a message with at least 10 characters."
        }
    ];

    fields.forEach(({ input }) => clearFieldError(input));
    formStatus.textContent = "";
    formStatus.className = "form-status";

    const nameInput = fields[0].input;
    const emailInput = fields[1].input;
    const phoneInput = fields[2].input;
    const subjectInput = fields[3].input;
    const messageInput = fields[4].input;

    if (nameInput.value.trim().length < 2) {
        showFieldError(nameInput, fields[0].message);
        isValid = false;
    }

    if (!validateEmail(emailInput.value.trim())) {
        showFieldError(emailInput, fields[1].message);
        isValid = false;
    }

    if (phoneInput.value.trim() && !validatePhone(phoneInput.value.trim())) {
        showFieldError(phoneInput, fields[2].message);
        isValid = false;
    }

    if (subjectInput.value.trim().length < 3) {
        showFieldError(subjectInput, fields[3].message);
        isValid = false;
    }

    if (messageInput.value.trim().length < 10) {
        showFieldError(messageInput, fields[4].message);
        isValid = false;
    }

    return isValid;
}

if (contactForm) {
    const inputs = contactForm.querySelectorAll("input, textarea");

    inputs.forEach((input) => {
        input.addEventListener("input", () => clearFieldError(input));
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!validateForm()) {
            formStatus.textContent = "Please fix the highlighted fields and try again.";
            formStatus.classList.add("error");
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim() || "Not provided";
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailBody = [
            "Hello Sakshi,",
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            `Mobile Number: ${phone}`,
            "",
            "Message:",
            message
        ].join("\n");

        const mailtoLink = `mailto:sakshivs0403@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

        window.location.href = mailtoLink;

        formStatus.classList.add("success");
        formStatus.textContent = "Your email app should open with a ready-to-send message.";
        contactForm.reset();
    });
}
