// =====  reveal favorite cards in about me section =====
const info = document.getElementById("statInfo");
const stats = document.querySelectorAll(".stat");

stats.forEach(card => {
  card.addEventListener("click", () => {
    stats.forEach(c => c.classList.remove("on"));
    card.classList.add("on");
    info.textContent = "> " + card.dataset.info;
  });
});

// ===== copy email in contact section =====
const mailBtn = document.getElementById("copyMail");
const copied = document.getElementById("copied");

mailBtn.addEventListener("click", () => {
  navigator.clipboard.writeText("marcdenver07@gmail.com")
    .then(() => copied.textContent = "> email copied. send me a message!")
    .catch(() => copied.textContent = "> couldn't copy, please type it manually.");
});

// ===== Scroll reveal =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== certificate popup viewer =====
const box = document.getElementById("lightbox");
const boxImg = document.getElementById("lightboxImg");

document.querySelectorAll(".cert img").forEach(img => {
  img.addEventListener("click", () => {
    boxImg.src = img.src;
    boxImg.alt = img.alt;
    box.classList.add("open");
  });
});

box.addEventListener("click", () => box.classList.remove("open"));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") box.classList.remove("open");
});
box.addEventListener("click", () => box.classList.remove("open"));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") box.classList.remove("open");
});