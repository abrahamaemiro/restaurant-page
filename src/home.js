
export default function homePage(){
     const container = document.createElement("div");
     container.classList.add("home");

     const homeDiv1 = document.createElement("div");
     container.appendChild(homeDiv1);
     const h1 = document.createElement("h1");
     h1.textContent = "Friends Ethiopian Restaurant";
     homeDiv1.appendChild(h1);

     const homeDiv2 = document.createElement("div");
     container.appendChild(homeDiv2);
    const h2 = document.createElement("h2");
    h2.textContent = "Where Tradition Meets Taste, and Every Meal Feels Like Home.";
    homeDiv2.appendChild(h2);


     const homeDiv3 = document.createElement("div");
     container.appendChild(homeDiv3);
    const description = document.createElement("p");
    description.textContent = "Welcome to Friends Ethiopian Restaurant, where every dish tells a story and every visit creates a Ethiopian cuisine, prepared with passion and served with genuine hospitality.";
    homeDiv3.appendChild(description);

    const homeDiv4 = document.createElement("div");
    homeDiv4.classList.add("home-div4");
    container.appendChild(homeDiv4);


    const hours = document.createElement("h3");
    hours.textContent = "Hours";
    homeDiv4.appendChild(hours);

    const hourParagraph1 = document.createElement("p");
    hourParagraph1.textContent = "Monday: 8Am to 9Pm";
    homeDiv4.appendChild(hourParagraph1);

    const hourParagraph2 = document.createElement("p");
    hourParagraph2.textContent = "Tuesday: 8Am to 9Pm";
    homeDiv4.appendChild(hourParagraph2);

    const hourParagraph3 = document.createElement("p");
    hourParagraph3.textContent = "Friday: 8Am to 9Pm";
    homeDiv4.appendChild(hourParagraph3);

    const hourParagraph4 = document.createElement("p");
    hourParagraph4.textContent = "Saturday: 9Am to 11Pm";
    homeDiv4.appendChild(hourParagraph4);

    const hourParagraph5 = document.createElement("p");
    hourParagraph5.textContent = "Sunday: 10Am to 6Pm";
    homeDiv4.appendChild(hourParagraph5);
  
    // const menuButton = document.createElement("button");
    // menuButton.textContent = "MENU";
    // menuButton.classList.add("menuButton");
    // container.appendChild(menuButton);
    return container;

}
