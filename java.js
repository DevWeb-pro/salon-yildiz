// ======================
// LOADER
// ======================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

// ======================
// NAVBAR SCROLL
// ======================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});

// ======================
// SMOOTH SCROLL
// ======================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ======================
// REVEAL ANIMATION
// ======================

const cards = document.querySelectorAll(
    ".card,.box,.contact,.services h2"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

cards.forEach(card => observer.observe(card));

// ======================
// TYPING EFFECT
// ======================

const title = document.querySelector(".hero-content h1");

const text = title.textContent;

title.textContent = "";

let i = 0;

function typeWriter() {

    if (i < text.length) {

        title.textContent += text.charAt(i);

        i++;

        setTimeout(typeWriter, 70);

    }

}

typeWriter();

// ======================
// FORMULAIRE
// ======================

const form = document.querySelector("form");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Votre demande a été envoyée avec succès ✓");

    form.reset();

});

// ======================
// BACK TO TOP BUTTON
// ======================

const button = document.createElement("button");

button.innerHTML = "↑";

button.className = "topBtn";

document.body.appendChild(button);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        button.classList.add("visible");

    } else {

        button.classList.remove("visible");

    }

});

button.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});