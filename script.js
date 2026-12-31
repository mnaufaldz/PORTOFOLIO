// 1. Web Audio API Synthesizer (SFX Tanpa Perlu File MP3 Tambahan)
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function playClickSFX() {
    if (!audioCtx) audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(620, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
}

function playWebThwipSFX() {
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;

    // 1. Suara Desisan Udara Jaring (White Noise Burst)
    const bufferSize = audioCtx.sampleRate * 0.18;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1200, now);
    filter.frequency.exponentialRampToValueAtTime(4500, now + 0.15);

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.45, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);
    whiteNoise.start(now);

    // 2. Suara Dentingan Pelontar Jaring (Thwip Pitch Sweep)
    const osc = audioCtx.createOscillator();
    const oscGain = audioCtx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(1450, now + 0.12);

    oscGain.gain.setValueAtTime(0.28, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(oscGain);
    oscGain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
}

document.querySelectorAll(".sfx-click").forEach(el => {
    el.addEventListener("click", playClickSFX);
});

// 2. Typing Effect
const roles = [
    "Network & IT Infrastructure Specialist",
    "Information Systems Undergraduate",
    "CCTV & Surveillance Technician"
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typingEl = document.getElementById("typing-text");

function runTypingEffect() {
    const currentText = roles[roleIndex];
    typingEl.textContent = isDeleting
        ? currentText.substring(0, --charIndex)
        : currentText.substring(0, ++charIndex);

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

// 3. Cursor Spotlight Follow
const spotlight = document.getElementById("cursorSpotlight");
window.addEventListener("mousemove", (e) => {
    if (spotlight) {
        spotlight.style.left = e.clientX + "px";
        spotlight.style.top = e.clientY + "px";
    }
});

// 4. Cinematic Scroll Reveal, Parallax & Side Dots
const sections = document.querySelectorAll("#home, section, footer");
const dotLinks = document.querySelectorAll(".dot-link");
const orb1 = document.querySelector(".orb-1");
const orb2 = document.querySelector(".orb-2");

window.addEventListener("scroll", () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const indicator = document.getElementById("scrollIndicator");
    if (indicator) indicator.style.width = (winScroll / height) * 100 + "%";

    if (orb1) orb1.style.transform = `translateY(${winScroll * 0.18}px)`;
    if (orb2) orb2.style.transform = `translateY(${-winScroll * 0.15}px)`;

    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });

    let currentId = "home";
    sections.forEach(sec => {
        if (winScroll >= sec.offsetTop - 250) currentId = sec.getAttribute("id");
    });
    dotLinks.forEach(dot => {
        dot.classList.toggle("active", dot.getAttribute("href") === `#${currentId}`);
    });
});

// 5. 3D Tilt on Project Cards
document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const rotateX = (((e.clientY - rect.top) - rect.height / 2) / (rect.height / 2)) * -6;
        const rotateY = (((e.clientX - rect.left) - rect.width / 2) / (rect.width / 2)) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
});

// 6. Easter Egg Foto Spider-Man + Web SFX
const photoRing = document.getElementById("photoRing");
const profilePhoto = document.getElementById("profilePhoto");
let isSpiderman = false;

if (photoRing && profilePhoto) {
    photoRing.addEventListener("click", () => {
        playWebThwipSFX();
        profilePhoto.classList.add("flipping");
        setTimeout(() => {
            isSpiderman = !isSpiderman;
            profilePhoto.src = isSpiderman ? "foto-spiderman.jpeg" : "foto-profil.jpeg";
            profilePhoto.classList.remove("flipping");
        }, 250);
    });
}

// 7. Interactive Project Modal (Versi Bersih)
const projectInfo = {
    cctv: {
        cat: "SECURITY & SURVEILLANCE",
        title: "CCTV Installation & Configuration",
        desc: "Deployed multi-channel IP and analog cameras, configured NVR/DVR recording schedules, set up port forwarding, and enabled remote mobile live monitoring.",
        env: "Operational Building & Gate Area",
        outcome: "24/7 Live Surveillance & Recording",
        tools: ["Dahua NVR/DVR", "IP Camera", "PoE Switch", "Mobile Remote View"]
    },
    mikrotik: {
        cat: "NETWORK ENGINEERING",
        title: "LAN & MikroTik Router Setup",
        desc: "Designed local area network topologies, configured DHCP, Simple Queues bandwidth management, and automatic dual-ISP failover routing for continuous uptime.",
        env: "Local Area Network (LAN)",
        outcome: "Zero-Downtime Dual-WAN Failover",
        tools: ["MikroTik RouterOS", "Winbox", "Dual-WAN Failover", "LAN Routing"]
    },
    cabling: {
        cat: "IT INFRASTRUCTURE",
        title: "Structured Network Cabling",
        desc: "Executed end-to-end Cat6 UTP and fiber optic cable runs between server racks and operational counters, including RJ45 termination, port labeling, and signal testing.",
        env: "Server Room to Ticketing Counters",
        outcome: "Clean Patch Panel & Verified Links",
        tools: ["Cat6 UTP", "Fiber Optic", "RJ45 Crimping", "Cable Tester"]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const projectModal = document.getElementById("projectModal");
    const openButtons = document.querySelectorAll(".open-modal-btn");
    const closeButton = document.getElementById("closeModalBtn");

    if (projectModal && openButtons.length > 0) {
        openButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                const projectKey = btn.getAttribute("data-project");
                const item = projectInfo[projectKey];
                
                if (!item) return;

                document.getElementById("modalCategory").textContent = item.cat;
                document.getElementById("modalTitle").textContent = item.title;
                document.getElementById("modalDesc").textContent = item.desc;

                const specsContainer = document.getElementById("modalSpecs");
                if (specsContainer) {
                    specsContainer.innerHTML = `
                        <div class="spec-item"><span>DEPLOYMENT ENV</span><strong>${item.env}</strong></div>
                        <div class="spec-item"><span>KEY OUTCOME</span><strong>${item.outcome}</strong></div>
                    `;
                }

                document.getElementById("modalTools").innerHTML = item.tools
                    .map(t => `<span class="tech-pill">${t}</span>`)
                    .join("");
                    
                projectModal.classList.add("show");
            });
        });
    }

    if (closeButton && projectModal) {
        closeButton.addEventListener("click", () => {
            projectModal.classList.remove("show");
        });
        projectModal.addEventListener("click", (e) => {
            if (e.target === projectModal) {
                projectModal.classList.remove("show");
            }
        });
    }
});

// 8. Floating Ambient Music Toggle
const musicBtn = document.getElementById("musicToggleBtn");
const bgAudio = document.getElementById("bgAudio");
const musicLabel = document.getElementById("musicLabel");
const equalizer = document.getElementById("equalizer");

if (musicBtn && bgAudio) {
    musicBtn.addEventListener("click", () => {
        if (bgAudio.paused) {
            bgAudio.volume = 0.35;
            bgAudio.play().then(() => {
                musicLabel.textContent = "Backsound: On";
                equalizer.classList.add("playing");
            }).catch(() => {
                musicLabel.textContent = "Add backsound.mp3";
            });
        } else {
            bgAudio.pause();
            musicLabel.textContent = "Backsound: Off";
            equalizer.classList.remove("playing");
        }
    });
}

// 9. One-Click Copy Email + Toast Notification
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
        navigator.clipboard.writeText("mnaufaldzaki18@gmail.com");
        const toast = document.getElementById("toastMsg");
        if (toast) {
            toast.classList.add("show");
            setTimeout(() => toast.classList.remove("show"), 2600);
        }
    });
}

// 10. Direct Message Form Handler
const directForm = document.getElementById("directMessageForm");
if (directForm) {
    directForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const subject = document.getElementById("messageSubject").value.trim();
        const body = document.getElementById("messageBody").value.trim();

        const mailtoBody = `Hi Naufal,%0D%0A%0D%0A${encodeURIComponent(body)}%0D%0A%0D%0A---%0D%0AFrom: ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
        window.location.href = `mailto:mnaufaldzaki18@https://gmail.com{encodeURIComponent(subject)}&body=${mailtoBody}`;
    });
}
