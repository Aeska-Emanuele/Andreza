const menuIcon = document.querySelector(".menu-icon");
const menu = document.querySelector("nav ul");


console.log(menuIcon);
console.log(menu);

menuIcon.addEventListener("click", () => {
    alert("Script carregou");
    menu.classList.toggle("active");
});