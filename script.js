const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const burger = document.getElementById("burger");

function toggleMenu(open) {
  sidebar.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
}

burger.addEventListener("click", () => toggleMenu(true));
overlay.addEventListener("click", () => toggleMenu(false));
