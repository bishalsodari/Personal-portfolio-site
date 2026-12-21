// Change this to your real email so the contact form can reach you
const CONTACT_EMAIL = "bishalsodariaus@gmail.com";

const header = document.getElementById("header");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Header turns white after scrolling past the top
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
function setMenu(open) {
  nav.classList.toggle("open", open);
  header.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// Fade-in on scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Contact form: validates, then opens the visitor's email app
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  note.classList.remove("error");

  if (!name || !email || !message) {
    note.textContent = "Please fill in your name, email and message.";
    note.classList.add("error");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    note.textContent = "Please enter a valid email address.";
    note.classList.add("error");
    return;
  }

  const subject = encodeURIComponent("Website enquiry from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
  note.textContent = "Opening your email app to send the message.";
  form.reset();
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Lightbox for result screenshots
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
function closeLb() { lb.hidden = true; lbImg.src = ""; }
document.querySelectorAll(".shot").forEach((btn) => {
  btn.addEventListener("click", () => {
    lbImg.src = btn.dataset.full;
    lbImg.alt = btn.querySelector("img").alt;
    lb.hidden = false;
  });
});
lb.addEventListener("click", closeLb);
document.getElementById("lbClose").addEventListener("click", closeLb);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

// Tools section: switch groups, click for a note, drag to rearrange
const toolsTabs = document.querySelectorAll("[data-tools-tab]");
const toolsPanels = document.querySelectorAll("[data-tools-panel]");
const toolsNote = document.getElementById("toolsNote");
toolsTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    toolsTabs.forEach((t) => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
    toolsPanels.forEach((panel) => { panel.hidden = panel.dataset.toolsPanel !== tab.dataset.toolsTab; });
  });
});
let draggedTool = null;
document.querySelectorAll(".tool-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".tool-card.selected").forEach((c) => c.classList.remove("selected"));
    card.classList.add("selected");
    if (toolsNote) toolsNote.textContent = card.querySelector("strong").textContent + ": " + card.dataset.note;
  });
  card.addEventListener("dragstart", () => { draggedTool = card; card.classList.add("dragging"); });
  card.addEventListener("dragend", () => { card.classList.remove("dragging"); draggedTool = null; });
  card.addEventListener("dragover", (e) => {
    e.preventDefault();
    if (!draggedTool || draggedTool === card || draggedTool.parentElement !== card.parentElement) return;
    const cards = [...card.parentElement.children];
    if (cards.indexOf(draggedTool) < cards.indexOf(card)) card.after(draggedTool); else card.before(draggedTool);
  });
});
