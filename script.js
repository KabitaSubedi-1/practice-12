// ===== Starter data (edit these) =====
const PROJECTS = [
  {
    title: "Fake Review Detector",
    desc: "NLP classifier with a clean UI that labels reviews as genuine/fake.",
    tags: ["Java", "NLP", "Web"],
    link: "https://github.com/yourname/fake-review-detector"
  },
  {
    title: "Spring Boot REST API",
    desc: "CRUD API with validation, layered architecture, and tests.",
    tags: ["Spring Boot", "REST", "JUnit"],
    link: "https://github.com/yourname/spring-rest-api"
  },
  {
    title: "Portfolio Website",
    desc: "Fast, simple portfolio website hosted on GitHub Pages.",
    tags: ["HTML", "CSS", "JS"],
    link: "https://github.com/yourname/portfolio"
  }
];

// ===== Utilities =====
const $ = (sel) => document.querySelector(sel);

function toast(message){
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("show");
  window.clearTimeout(toast._timer);
  toast._timer = window.setTimeout(() => t.classList.remove("show"), 2500);
}

function setTheme(theme){
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  $("#themeBtn .icon").textContent = theme === "light" ? "☀️" : "🌙";
}

// ===== Render projects =====
function renderProjects(){
  const grid = $("#projectGrid");
  grid.innerHTML = "";
  for(const p of PROJECTS){
    const el = document.createElement("article");
    el.className = "project";
    el.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="project__meta">
        ${p.tags.map(t => `<span class="pill2">${t}</span>`).join("")}
        <a class="linkbtn" href="${p.link}" target="_blank" rel="noreferrer">Open ↗</a>
      </div>
    `;
    grid.appendChild(el);
  }
}

// ===== Fake dashboard stats =====
function animateNumber(el, target){
  const start = 0;
  const duration = 700;
  const t0 = performance.now();
  function tick(now){
    const p = Math.min(1, (now - t0) / duration);
    const val = Math.round(start + (target - start) * (p * (2 - p))); // easeOut
    el.textContent = val.toLocaleString();
    if(p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initStats(){
  const visits = Number(localStorage.getItem("visits") || 0) + 1;
  localStorage.setItem("visits", String(visits));

  animateNumber($("#statStars"), 128);
  animateNumber($("#statVisits"), visits);
  animateNumber($("#statCoffee"), 42);
}

// ===== Mini code preview =====
function initCodePreview(){
  const code = `// Example: smooth scroll + dark mode
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))
      ?.scrollIntoView({ behavior: 'smooth' });
  });
});`;
  const el = $("#codeBlock");
  el.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += code[i] || "";
    i++;
    if(i >= code.length) clearInterval(timer);
  }, 8);
}

// ===== Contact form (local demo) =====
function initForm(){
  const form = $("#contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const msg = String(fd.get("message") || "").trim();

    if(!name || !email || !msg){
      toast("Please fill in all fields.");
      return;
    }
    toast("Message sent (demo).");
    form.reset();
  });
}

// ===== Theme button =====
function initTheme(){
  const saved = localStorage.getItem("theme");
  if(saved === "light" || saved === "dark"){
    setTheme(saved);
  }else{
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    setTheme(prefersLight ? "light" : "dark");
  }
  $("#themeBtn").addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || "dark";
    setTheme(current === "dark" ? "light" : "dark");
  });
}

// ===== Boot =====
$("#year").textContent = String(new Date().getFullYear());
renderProjects();
initStats();
initCodePreview();
initForm();
initTheme();