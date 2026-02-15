// ================= LOADER =================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  loader.style.opacity = "0";
  setTimeout(() => loader.style.display = "none", 500);
});

// ================= TYPED.JS =================
var typed = new Typed(".typed", {
  strings: ["Full-Stack .NET Developer", "Backend Specialist", "API Builder"],
  typeSpeed: 60,
  backSpeed: 40,
  loop: true
});

// ================= NAVBAR SCROLL =================
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  nav.classList.toggle("scrolled", window.scrollY > 50);

  // Animate Cards
  document.querySelectorAll('.card').forEach(card => {
    if(card.getBoundingClientRect().top < window.innerHeight * 0.8){
      card.classList.add('show');
    }
  });

  // Animate Skills
  document.querySelectorAll('.skill-progress span').forEach(skill => {
    if(skill.parentElement.getBoundingClientRect().top < window.innerHeight * 0.8){
      skill.style.width = skill.dataset.level;
    }
  });
});

// ================= DARK / LIGHT TOGGLE =================
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.innerText = document.body.classList.contains("light") ? "☀️" : "🌙";
});

// ================= LANGUAGE TOGGLE =================
const langToggle = document.getElementById("lang-toggle");
let currentLang = "en";
langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  document.querySelectorAll("[data-en]").forEach(el=>{
    el.textContent = el.dataset[currentLang];
  });
  langToggle.textContent = currentLang === "en" ? "AR" : "EN";
  document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
});

// ================= SMOOTH SCROLL =================
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e=>{
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    if(window.innerWidth<=768) document.querySelector(".nav-links").classList.remove("active");
  });
});

// ================= SCROLLREVEAL =================
ScrollReveal().reveal('.section h2',{origin:'top',distance:'50px',duration:1000,delay:200});
ScrollReveal().reveal('.about-container,.skills-grid,.card-container,.contact-links',{origin:'bottom',distance:'50px',duration:1000,delay:400});

// ================= PROJECT FILTER =================
const filterBtns = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project');
filterBtns.forEach(btn => {
  btn.addEventListener('click', ()=>{
    filterBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    projects.forEach(p=>{
      if(cat === 'all' || p.dataset.category === cat) p.style.display='flex';
      else p.style.display='none';
    });
  });
});

// ================= PROJECT MODAL =================
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const closeModal = document.querySelector(".close-modal");

document.querySelectorAll(".project").forEach(project=>{
  project.addEventListener("click", ()=>{
    modal.style.display = "flex";
    modalTitle.textContent = project.querySelector("h3").textContent;
    modalDesc.textContent = project.querySelector("p").textContent;
  });
});
closeModal.addEventListener("click", ()=> modal.style.display="none");
window.addEventListener("click", e=>{
  if(e.target==modal) modal.style.display="none";
});

// ================= PARTICLE BACKGROUND =================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particlesArray;
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
  constructor(){
    this.x = Math.random()*canvas.width;
    this.y = Math.random()*canvas.height;
    this.size = Math.random()*3+1;
    this.speedX = Math.random()*1-0.5;
    this.speedY = Math.random()*1-0.5;
  }
  update(){
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x>canvas.width)this.x=0;
    if(this.x<0)this.x=canvas.width;
    if(this.y>canvas.height)this.y=0;
    if(this.y<0)this.y=canvas.height;
  }
  draw(){
    ctx.fillStyle='rgba(59,130,246,0.7)';
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
    ctx.fill();
  }
}
function initParticles(){particlesArray=[];for(let i=0;i<100;i++){particlesArray.push(new Particle());}}
function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particlesArray.forEach(p=>{p.update();p.draw();});
  requestAnimationFrame(animateParticles);
}
window.addEventListener('resize',()=>{
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;
  initParticles();
});
initParticles();
animateParticles();

// ================= TESTIMONIALS SLIDER =================
const testimonials = document.querySelectorAll(".testimonial");
let testimonialIndex = 0;
function showTestimonial(){
  testimonials.forEach(t=>t.classList.remove("active"));
  testimonials[testimonialIndex].classList.add("active");
  testimonialIndex = (testimonialIndex+1)%testimonials.length;
}
setInterval(showTestimonial,5000);

// ================= MOBILE MENU =================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", ()=> navLinks.classList.toggle("active"));