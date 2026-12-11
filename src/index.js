import homePage from "./home.js";
import menuPage from "./menu.js";
import aboutPage from "./contact.js";
import "./style.css";

const container = document.querySelector("#container");
container.appendChild(homePage());


const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
    homeButton.style.color = "#ffffff";
    aboutButton.style.color = "#ffffff";
    menuButton.style.color = "#e0a526";

    container.innerHTML = "";
    container.appendChild(menuPage());
});

const homeButton = document.querySelector(".home-button");
homeButton.addEventListener("click", () => {
    menuButton.style.color = "#ffffff";
    aboutButton.style.color = "#ffffff";
    homeButton.style.color = "#e0a526";
    container.innerHTML = "";
    container.appendChild(homePage());
});

const aboutButton = document.querySelector(".about-button");
aboutButton.addEventListener("click", () => {
    homeButton.style.color = "#ffffff";
    menuButton.style.color = "#ffffff";
    aboutButton.style.color = "#e0a526";
    container.innerHTML = "";
    container.appendChild(aboutPage());
});

