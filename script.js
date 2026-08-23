// ================================
// PERSONALIZE YOUR BIRTHDAY SITE
// ================================
const sisterName = "Komal Didi ❤️";
const birthdayMessage =
  "Happy Birthday to the most amazing Komal Didi! ❤️ Life is so much more fun, chaotic and beautiful because you're in it. Thank you for every laugh, every little fight, every piece of advice and every unforgettable memory. I hope this year brings you closer to every dream you've ever had. Always remember that no matter where life takes us, I'll always be there for you. Have the most wonderful birthday ever! 🎂✨";

// Put your sister's name on the page
document.getElementById("sisterName").textContent = sisterName;

// Loading screen
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("loader").classList.add("hidden"), 900);
});

// Typewriter message
const typeTarget = document.getElementById("typewriter");
let charIndex = 0;
let typingStarted = false;

function typeMessage() {
  if (charIndex < birthdayMessage.length) {
    typeTarget.textContent += birthdayMessage.charAt(charIndex);
    charIndex++;
    setTimeout(typeMessage, 25);
  }
}

// Start typing when the message section enters the screen
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !typingStarted) {
      typingStarted = true;
      typeMessage();
    }
  });
}, { threshold: 0.35 });

observer.observe(document.querySelector(".letter"));

// Surprise button
document.getElementById("surpriseBtn").addEventListener("click", () => {
  launchConfetti(180);
  document.querySelector(".message").scrollIntoView({ behavior: "smooth" });
});

// Final surprise
document.getElementById("finalBtn").addEventListener("click", () => {
  document.getElementById("secretMessage").classList.add("show");
  launchConfetti(250);
});

// Floating hearts
const heartContainer = document.getElementById("hearts");
const hearts = ["💗", "💖", "💕", "💓", "✨"];

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 18) + "px";
  heart.style.animationDuration = (7 + Math.random() * 8) + "s";
  heartContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 16000);
}

setInterval(createHeart, 900);

// Confetti
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
let animationRunning = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function launchConfetti(amount = 150) {
  const shapes = ["■", "●", "▲", "★"];
  for (let i = 0; i < amount; i++) {
    pieces.push({
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 13 - 4,
      gravity: 0.25 + Math.random() * 0.12,
      size: 5 + Math.random() * 7,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - 0.5) * .2,
      life: 120 + Math.random() * 80,
      char: shapes[Math.floor(Math.random() * shapes.length)]
    });
  }

  if (!animationRunning) {
    animationRunning = true;
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  pieces.forEach(p => {
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotationSpeed;
    p.life--;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.font = `${p.size}px sans-serif`;
    ctx.fillStyle = `hsl(${Math.random() * 360}, 90%, 70%)`;
    ctx.fillText(p.char, 0, 0);
    ctx.restore();
  });

  pieces = pieces.filter(p => p.life > 0 && p.y < canvas.height + 50);

  if (pieces.length) {
    requestAnimationFrame(animateConfetti);
  } else {
    animationRunning = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
