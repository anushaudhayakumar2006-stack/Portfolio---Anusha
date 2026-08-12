// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerHTML = "☀️";
    } else {
        themeBtn.innerHTML = "🌙";
    }

});


// ===============================
// CONTACT FORM
// ===============================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("⚠️ Please fill all the fields!");

        return;
    }

    alert(
        "🎉 Thank you " +
        name +
        "! Your message has been received."
    );

    form.reset();

});


// ===============================
// SCROLL REVEAL
// ===============================

const cards = document.querySelectorAll(
    ".skill-card, .project-card, .achievement-card, .about-card, .education-card"
);

function revealCards() {

    cards.forEach(function(card) {

        const position =
            card.getBoundingClientRect().top;

        if (position < window.innerHeight - 80) {

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }

    });

}


cards.forEach(function(card) {

    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.7s ease";

});


window.addEventListener("scroll", revealCards);

revealCards();


// ===============================
// ACTIVE NAVBAR
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function() {

    let current = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(function(link) {

        link.style.color = "";

        if (link.getAttribute("href") === "#" + current) {
            link.style.color = "#06b6d4";
        }

    });

});