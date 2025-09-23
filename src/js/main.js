var burger = document.querySelector(".header-burger-icon");
var menu = document.querySelector(".header-burger-menu");

function toggleMenu() {
  menu.classList.toggle("is-active");
}
burger.addEventListener("click", toggleMenu);

const toggleDarkModeBtn = document.querySelector("#dark-mode-btn");
const toggleLightModeBtn = document.querySelector("#light-mode-btn");

toggleDarkModeBtn.addEventListener("click", function () {
  document.querySelector("html").setAttribute("data-theme", "dark");
});
toggleLightModeBtn.addEventListener("click", function () {
  document.querySelector("html").setAttribute("data-theme", "light");
});

const toggleDarkModeBtn2 = document.querySelector("#dark-mode-btn-2");
const toggleLightModeBtn2 = document.querySelector("#light-mode-btn-2");

toggleDarkModeBtn2.addEventListener("click", function () {
  document.querySelector("html").setAttribute("data-theme", "dark");
});

toggleLightModeBtn2.addEventListener("click", function () {
  document.querySelector("html").setAttribute("data-theme", "light");
});
