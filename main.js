// ==============================
// Canvas Setup (Background Particles)
// ==============================
const bgCanvas = document.getElementById("bg-canvas");
const bgCtx = bgCanvas.getContext("2d");
bgCanvas.width = window.innerWidth;
bgCanvas.height = window.innerHeight;

let particles = [];
const particleCount = 80;

function createParticles(count) {
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    radius: Math.random() * 2 + 1,
    speedX: Math.random() - 0.5,
    speedY: Math.random() - 0.5,
    alpha: Math.random() * 0.5 + 0.2,
    color: `rgba(123,75,183,${Math.random() * 0.5 + 0.2})`
  }));
}
createParticles(particleCount);

// ==============================
// Cursor Trail
// ==============================
const cursorTrail = [];
const trailCanvas = document.createElement("canvas");
trailCanvas.style.cssText = "position:fixed;top:0;left:0;pointer-events:none;z-index:9999;";
document.body.appendChild(trailCanvas);
const trailCtx = trailCanvas.getContext("2d");
trailCanvas.width = window.innerWidth;
trailCanvas.height = window.innerHeight;

// ==============================
// Animate Function
// ==============================
function animate() {
  // Background particles
  bgCtx.clearRect(0,0,bgCanvas.width,bgCanvas.height);
  particles.forEach(p => {
    p.x += p.speedX; p.y += p.speedY;
    if(p.x<0||p.x>bgCanvas.width) p.speedX*=-1;
    if(p.y<0||p.y>bgCanvas.height) p.speedY*=-1;
    bgCtx.fillStyle = p.color;
    bgCtx.beginPath();
    bgCtx.arc(p.x,p.y,p.radius,0,Math.PI*2);
    bgCtx.fill();
  });

  // Cursor trail
  trailCtx.clearRect(0,0,trailCanvas.width,trailCanvas.height);
  cursorTrail.forEach((c,i)=>{
    c.alpha -= 0.02;
    if(c.alpha<=0) cursorTrail.splice(i,1);
    trailCtx.fillStyle = `rgba(57,255,20,${c.alpha})`;
    trailCtx.beginPath();
    trailCtx.arc(c.x,c.y,c.radius,0,Math.PI*2);
    trailCtx.fill();
  });

  requestAnimationFrame(animate);
}
animate();

// ==============================
// Window Resize
// ==============================
window.addEventListener("resize", ()=>{
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  trailCanvas.width = window.innerWidth;
  trailCanvas.height = window.innerHeight;
});

// ==============================
// Mousemove Events (Parallax & Cursor Trail)
// ==============================
let lastMove = 0;
document.addEventListener("mousemove", e=>{
  const now = Date.now();
  if(now - lastMove < 16) return;
  lastMove = now;

  cursorTrail.push({x:e.clientX,y:e.clientY,radius:Math.random()*3+2,alpha:1});

  const homeSection = document.querySelector(".home");
  if(homeSection){
    const layers = homeSection.querySelectorAll(".home-img, .home-content");
    const x = (window.innerWidth/2 - e.clientX)/50;
    const y = (window.innerHeight/2 - e.clientY)/50;
    layers.forEach((layer,index)=>{
      const factor = 1+index*0.5;
      layer.style.transform = `translate(${x*factor}px,${y*factor}px) scale(1.02)`;
    });
  }
});

// ==============================
// Navbar Toggle
// ==============================
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
menuIcon.onclick = () => navbar.classList.toggle("active");

// ==============================
// Active Link on Scroll
// ==============================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");
window.addEventListener("scroll", () => {
  let scrollY = window.scrollY;
  sections.forEach(sec => {
    const offset = sec.offsetTop - 150;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    if(scrollY >= offset && scrollY < offset + height){
      navLinks.forEach(link => link.classList.remove("active"));
      const activeLink = document.querySelector(`.navbar a[href*=${id}]`);
      if(activeLink) activeLink.classList.add("active");
    }
  });
});

// ==============================
// Typing Effect
// ==============================
const typingText = document.querySelector(".typing");
const words = ["Frontend Developer", "Web Designer", "Photoshop Editor"];
let wordIndex = 0;
function typingEffect() {
  if (!typingText) return;
  typingText.textContent = words[wordIndex];
  wordIndex = (wordIndex + 1) % words.length;
}
setInterval(typingEffect, 2500);
typingEffect();

// ==============================
// Parallax Home Image
// ==============================
const homeImg = document.querySelector(".home-img img");
document.addEventListener("mousemove", e => {
  if(!homeImg) return;
  const x = (window.innerWidth / 2 - e.pageX) / 25;
  const y = (window.innerHeight / 2 - e.pageY) / 25;
  homeImg.style.transform = `rotateY(${x}deg) rotateX(${y}deg) scale(1.05)`;
});
document.addEventListener("mouseleave", () => {
  if(homeImg) homeImg.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
});

// ==============================
// Scroll Animation for Cards
// ==============================
const skillCards = document.querySelectorAll(".skill-card");
const projectCards = document.querySelectorAll(".project-card");
function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  skillCards.forEach(card => {
    if (card.getBoundingClientRect().top < triggerBottom) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
  projectCards.forEach(card => {
    if (card.getBoundingClientRect().top < triggerBottom) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ==============================
// Magnetic Hover Cards (Optional Clean Hover)
// ==============================
function magneticEffect(cards, intensity=20) {
  cards.forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width/2;
      const y = e.clientY - rect.top - rect.height/2;
      card.style.transform = `translate(${x/intensity}px, ${y/intensity}px) scale(1.05)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "translate(0,0) scale(1)";
    });
  });
}
magneticEffect(skillCards);
magneticEffect(projectCards);

// ==============================
// Day/Night Mode Toggle
// ==============================
const logo = document.querySelector(".logo");
logo.addEventListener("click", () => document.body.classList.toggle("day"));

// ==============================
// EmailJS Form Submission
// ==============================
const form = document.querySelector(".contact-form");
if(form){
  form.addEventListener("submit", e => {
    e.preventDefault();
    emailjs.sendForm("service_n0qslx6", "template_x8wk59n", form)
      .then(() => {
        alert("✅ Message sent!");
        form.reset();
      }, err => {
        alert("❌ Error sending message");
        console.log(err);
      });
  });
}
window.addEventListener('load', () => {
  document.querySelectorAll('.progress-bar div').forEach(bar => {
    const percentEl = bar.parentElement.previousElementSibling.querySelector('.percent');
    const width = bar.getAttribute('data-width');
    let current = 0;
    const target = parseInt(width);
    
    const interval = setInterval(() => {
      if(current >= target){
        clearInterval(interval);
        percentEl.textContent = width;
        return;
      }
      current++;
      bar.style.width = current + '%';
      percentEl.textContent = current + '%';
    }, 15); // Adjust speed
  });
});
let score = 0;
let timeLeft = 10;
let timerInterval;

const btn = document.getElementById("click-game-btn");
const scoreDisplay = document.getElementById("click-score");
const timerDisplay = document.getElementById("timer");
const resetBtn = document.getElementById("reset-btn");

// Start the game
btn.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = `Score: ${score}`;
  if (!timerInterval) startTimer();
});

// Timer function
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      btn.disabled = true;
      resetBtn.style.display = "inline-block";
      alert(`⏱ Time's up! Your score: ${score}`);
    }
  }, 1000);
}

// Reset game
resetBtn.addEventListener("click", () => {
  score = 0;
  timeLeft = 10;
  scoreDisplay.textContent = `Score: ${score}`;
  timerDisplay.textContent = timeLeft;
  btn.disabled = false;
  resetBtn.style.display = "none";
});
