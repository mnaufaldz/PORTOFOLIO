const roles = [
    "Network & IT Infrastructure Specialist",
    "Information Systems Undergraduate",
    "CCTV & Surveillance Technician"
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById("typing-text");

function runTypingEffect() {
    const currentText = roles[roleIndex];
    if (isDeleting) {
        typingEl.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingEl.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let delay = isDeleting ? 45 : 90;
    if (!isDeleting && charIndex === currentText.length) {
        delay = 2200;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
    }
    setTimeout(runTypingEffect, delay);
}
document.addEventListener("DOMContentLoaded", runTypingEffect);

window.addEventListener("scroll", () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("scrollIndicator").style.width = scrolled + "%";

    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 90) {
            el.classList.add("active");
        }
    });
});

document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
        const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
});

// 4. Easter Egg: Klik Foto Profil untuk Berubah Jadi Spider-Man
const photoRing = document.getElementById("photoRing");
const profilePhoto = document.getElementById("profilePhoto");
let isSpiderman = false;

if (photoRing && profilePhoto) {
    photoRing.addEventListener("click", () => {
        profilePhoto.classList.add("flipping");

        setTimeout(() => {
            isSpiderman = !isSpiderman;
            profilePhoto.src = isSpiderman ? "foto-spiderman.jpeg" : "foto-profil.jpeg";
            profilePhoto.classList.remove("flipping");
        }, 250);
    });
}
