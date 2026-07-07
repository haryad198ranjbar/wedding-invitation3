document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. LUXURY BOX INTERACTION & TRANSITION ---
    const luxuryBox = document.getElementById("luxuryBox");
    const cardOverlay = document.getElementById("cardOverlay");
    const mainContent = document.getElementById("mainContent");

    if (luxuryBox) {
        function openCard() {
    luxuryBox.classList.add("open");

    setTimeout(() => {
        cardOverlay.classList.add("fade-out");
        mainContent.classList.remove("hidden-content");

        initCountdown();
        initScrollReveal();
    }, 1200);
}

luxuryBox.addEventListener("click", openCard);
luxuryBox.addEventListener("touchstart", openCard);
    }

    // --- 2. PREMIUM PARTICLE ENVIRONMENT ---
    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");
    let particlesArray = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height + canvas.height;
            this.size = Math.random() * 2.5 + 1;
            this.speedY = Math.random() * 0.5 + 0.2;
            this.speedX = Math.sin(Math.random() * 2) * 0.2;
            this.opacity = Math.random() * 0.4 + 0.1;
        }
        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            if (this.y < -10) {
                this.y = canvas.height + 10;
                this.x = Math.random() * canvas.width;
            }
        }
        draw() {
            ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        const densityCount = Math.min(Math.floor(window.innerWidth / 20), 50);
        for (let i = 0; i < densityCount; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }
    initParticles();
    animateParticles();

    // --- 3. COUNTDOWN TIMER SYSTEM ---
    function initCountdown() {
        const timerContainer = document.getElementById("countdown");
        const targetDateStr = timerContainer.getAttribute("data-target-date");
        const targetDate = new Date(targetDateStr).getTime();

        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minutesEl = document.getElementById("minutes");
        const secondsEl = document.getElementById("seconds");

        function updateClock() {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference <= 0) {
                clearInterval(clockInterval);
                timerContainer.innerHTML = "<p>بۆنەکە دەستیپێکردووە!</p>";
                return;
            }

            const d = Math.floor(difference / (1000 * 60 * 60 * 24));
            const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((difference % (1000 * 60)) / 1000);

            daysEl.textContent = String(d).padStart(2, '0');
            hoursEl.textContent = String(h).padStart(2, '0');
            minutesEl.textContent = String(m).padStart(2, '0');
            secondsEl.textContent = String(s).padStart(2, '0');
        }

        updateClock();
        const clockInterval = setInterval(updateClock, 1000);
    }

    // --- 4. SCROLL REVEAL SCENE ---
    function initScrollReveal() {
        const revealElements = document.querySelectorAll(".scroll-reveal");
        const observerOptions = { threshold: 0.1 };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // --- 5. SIMPLE FORM SUBMISSION ---
    const rsvpForm = document.getElementById("rsvpForm");
    const formFeedback = document.getElementById("formFeedback");

    if (rsvpForm) {
        rsvpForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            formFeedback.classList.remove("hidden");
            formFeedback.textContent = "نامەکەت بە سەرکەوتوویی تۆمارکرا. سوپاس!";
            formFeedback.classList.add("success");

            rsvpForm.reset();

            setTimeout(() => {
                formFeedback.classList.add("hidden");
            }, 4000);
        });
    }
});