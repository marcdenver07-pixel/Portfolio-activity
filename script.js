// =====  reveal favorite cards =====
const info = document.getElementById("statInfo");
document.querySelectorAll(".stat").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".stat").forEach(c => c.classList.remove("on"));
    card.classList.add("on");
    info.textContent = "> " + card.dataset.info;
  });
});