const menuIcon = document.querySelector(".menu-icon");
const menu = document.querySelector("nav ul");


menuIcon.onclick = function() {

    menu.classList.toggle("active");

}