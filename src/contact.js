
import locationImg from "./images/location.jpg";
export default function aboutPage(){

const about = document.createElement("div");
about.classList.add("about");

const aboutDiv = document.createElement("div");
aboutDiv.classList.add("about-div");
about.appendChild(aboutDiv);

const workers = document.createElement("div");
workers.classList.add("workers");
aboutDiv.appendChild(workers);
const aboutHeading1 = document.createElement("h3");
aboutHeading1.textContent = "Porter";
workers.appendChild(aboutHeading1);

const aboutPhone1 = document.createElement("p");
aboutPhone1.textContent = "+259175913967";
workers.appendChild(aboutPhone1);

const email1 = document.createElement("p");
email1.textContent = "friendshotelporter@papa.com";
workers.appendChild(email1);


const workers2 = document.createElement("div");
workers2.classList.add("workers");
aboutDiv.appendChild(workers2);
const aboutHeading2 = document.createElement("h3");
aboutHeading2.textContent = "Waiter";
workers2.appendChild(aboutHeading2);

const aboutPhone2 = document.createElement("p");
aboutPhone2.textContent = "+251975472072";
workers2.appendChild(aboutPhone2);

const email2 = document.createElement("p");
email2.textContent = "friendshotelwaiter@papa.com";
workers2.appendChild(email2);


const workers3 = document.createElement("div");
workers3.classList.add("workers");
aboutDiv.appendChild(workers3);
const aboutHeading3 = document.createElement("h3");
aboutHeading3.textContent = "Manager";
workers3.appendChild(aboutHeading3);

const aboutPhone3 = document.createElement("p");
aboutPhone3.textContent = "+251965289267";
workers3.appendChild(aboutPhone3);

const email3 = document.createElement("p");
email3.textContent = "friendshotelmanager@papa.com";
workers3.appendChild(email3);

const locationImage = document.createElement("img");
locationImage.src = locationImg;
locationImage.alt = "our location";
aboutDiv.appendChild(locationImage);

return about;

}