// Scroll to section
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Scroll Progress Bar
window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
    const progress = (scrollTop / height) * 100;
    document.getElementById("progressBar").style.width = progress + "%";
});

// Typewriter Effect
const message = `You are my safe place, my best friend, and my forever home.
I promise to love you in your silence and your chaos.
To stand beside you in every season of life.
To choose you — every single day.
Forever is not long enough with you. ❤️`;

let index = 0;
function typeWriter() {
    if (index < message.length) {
        document.getElementById("typewriter").innerHTML +=
            message.charAt(index);
        index++;
        setTimeout(typeWriter, 40);
    }
}

window.addEventListener("load", typeWriter);

// Reveal animation on scroll
const surpriseSection = document.querySelector(".section.pink");

window.addEventListener("scroll", () => {
    const sectionTop = surpriseSection.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight * 0.8;

    if (sectionTop < triggerPoint) {
        surpriseSection.classList.add("visible");
    }
});

// Animated Love Counter
function calculateLoveDays() {
    const startDate = new Date("2024-02-23"); // change date
    const today = new Date();
    const diff = today - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    let count = 0;
    const counter = document.getElementById("loveCounter");

    const interval = setInterval(() => {
        if (count < days) {
            count += Math.ceil(days / 50);
            counter.textContent = count + " beautiful days together ❤️";
            counter.style.transform = "scale(1.05)";
            setTimeout(() => {
                counter.style.transform = "scale(1)";
            }, 200);
        } else {
            counter.textContent = days + " beautiful days together ❤️";
            clearInterval(interval);
        }
    }, 40);
}

window.addEventListener("load", calculateLoveDays);

// Smooth Fireworks Burst
function showFireworks() {
    const canvas = document.getElementById("fireworksSurprise");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    function createExplosion(x, y) {
        for (let i = 0; i < 80; i++) {
            particles.push({
                x,
                y,
                radius: Math.random() * 3 + 2,
                color: `hsl(${Math.random() * 360},100%,60%)`,
                speedX: (Math.random() - 0.5) * 6,
                speedY: (Math.random() - 0.5) * 6,
                alpha: 1,
            });
        }
    }

    createExplosion(canvas.width / 2, canvas.height / 2);

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, index) => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.alpha -= 0.02;

            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();

            if (p.alpha <= 0) {
                particles.splice(index, 1);
            }
        });

        ctx.globalAlpha = 1;

        if (particles.length > 0) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

const modal = document.getElementById("modal");

if (modal) {
    modal.addEventListener("click", function (e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

function openModal(imgElement) {
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modalImg");
    const caption = document.getElementById("modalCaption");

    modal.classList.add("active");
    modalImg.src = imgElement.src;
    caption.textContent = imgElement.alt;
}

function closeModal() {
    document.getElementById("modal").classList.remove("active");
}

// Close when clicking outside image
document.getElementById("modal").addEventListener("click", function (e) {
    if (e.target === this) {
        closeModal();
    }
});

// Close with ESC key
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        closeModal();
    }
});

const noBtn = document.getElementById("noBtn");

if (noBtn) {
    noBtn.addEventListener("mouseenter", () => {
        const container = document.querySelector(".proposal-buttons");

        const maxX = container.clientWidth - noBtn.clientWidth;
        const maxY = container.clientHeight - noBtn.clientHeight;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.left = randomX + "px";
        noBtn.style.top = randomY + "px";
    });
}

function celebrate() {
    const canvas = document.getElementById("fireworksProposal");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const message = document.getElementById("celebrationMessage");
    const title = document.getElementById("proposalTitle");

    title.innerHTML = "He said YES! 💍❤️";
    message.innerHTML = "Forever starts now 💖✨";
    message.classList.add("show");

    let particles = [];

    function createHeart(x, y) {
        for (let i = 0; i < 60; i++) {
            particles.push({
                x,
                y,
                size: Math.random() * 20 + 10,
                speedX: (Math.random() - 0.5) * 6,
                speedY: (Math.random() - 0.5) * 6,
                alpha: 1,
            });
        }
    }

    function drawHeart(x, y, size, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(size / 20, size / 20);
        ctx.globalAlpha = alpha;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(0, -10, -20, -10, -20, 0);
        ctx.bezierCurveTo(-20, 15, 0, 25, 0, 35);
        ctx.bezierCurveTo(0, 25, 20, 15, 20, 0);
        ctx.bezierCurveTo(20, -10, 0, -10, 0, 0);
        ctx.fillStyle = "#ff4d6d";
        ctx.fill();

        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, index) => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.alpha -= 0.02;

            drawHeart(p.x, p.y, p.size, p.alpha);

            if (p.alpha <= 0) {
                particles.splice(index, 1);
            }
        });

        if (particles.length > 0) {
            requestAnimationFrame(animate);
        }
    }

    createHeart(canvas.width / 2, canvas.height / 2);
    animate();
}

// Floating Hearts Generator
function createFloatingHearts() {
    const proposalSection = document.querySelector(".proposal");

    const container = document.createElement("div");
    container.classList.add("hearts-container");
    proposalSection.appendChild(container);

    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = Math.random() * 20 + 15 + "px";
        heart.style.animationDuration = Math.random() * 3 + 4 + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 500);
}

window.addEventListener("load", createFloatingHearts);
