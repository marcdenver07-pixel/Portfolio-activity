// =====  reveal favorite cards in about me section =====
const info = document.getElementById("statInfo");
document.querySelectorAll(".stat").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".stat").forEach(c => c.classList.remove("on"));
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
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));