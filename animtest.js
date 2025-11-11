const hamburger = document.querySelector(".hamburger-menu");
const navLinks = document.querySelector(".topmenu_list");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show-menu");
});