// Mobile menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Contact Form Message
function submitForm(event) {
    event.preventDefault();
    alert("Thank you! Your message has been sent successfully (fictionally).");
}

/* -------------------------------------------- */
/* SMOOTH SCROLLING */
/* -------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

/* -------------------------------------------- */
/* SCROLL REVEAL */
/* -------------------------------------------- */
function revealElements() {
    let reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let revealPoint = 150;

        if (elementTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
}

window.addEventListener("scroll", revealElements);
window.addEventListener("load", revealElements);

/* -------------------------------------------- */
/* ACTIVE NAV HIGHLIGHT */
/* -------------------------------------------- */
const sections = document.querySelectorAll("section");
const menuLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (scrollY >= sectionTop) current = section.getAttribute("id");
    });

    menuLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

/* -------------------------------------------- */
/* BACK TO TOP BUTTON */
/* -------------------------------------------- */
const topBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
        topBtn.style.visibility = "visible";
        topBtn.style.opacity = "1";
    } else {
        topBtn.style.visibility = "hidden";
        topBtn.style.opacity = "0";
    }
});

function scrollTopSmooth() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
