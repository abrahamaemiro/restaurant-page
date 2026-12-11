
    import doroImg from "./images/doro.jpg";
    import beyaynetuImg from "./images/beyeaynet.jpg";
    import duletImg from "./images/dulet.jpg";
    import kochoImg from "./images/kocho.png";
    import kitfoImg from "./images/kitfo.jpg";
    import mahiberawiImg from "./images/mahiberawi.jpg";
    import shiroImg from "./images/shiro.jpg";
    import TibsImg from "./images/tibs.png";
    import coffeImg from "./images/coffee.jpg";
    import tellaImg from "./images/tella.jpg";
    import wineImg from "./images/wine.jpg";
    import tejImg from "./images/tej.jpg";



export default function menuPage(){
    const menu = document.createElement("div");
    menu.classList.add("ourMenu");

    const menuHeader1 = document.createElement("h1");
    menuHeader1.textContent = "Main dishes";
    menu.appendChild(menuHeader1);


    const menuDiv = document.createElement("div");
    menuDiv.classList.add("menu");
    menu.appendChild(menuDiv);


    const card1 = document.createElement("div");
    card1.classList.add("cards");

    const doroImage = document.createElement("img");
    doroImage.src = doroImg;
    doroImage.alt = "an ethiopian food picture";
    card1.appendChild(doroImage);
    const card1heading = document.createElement("h2");
    card1heading.textContent = "Doro Wet";
    card1.appendChild(card1heading);
    const card1paragraph = document.createElement("p");
    card1paragraph.textContent = "Tender chicken simmered in rich, spicy berbere sauce.";
    card1.appendChild(card1paragraph);
    menuDiv.appendChild(card1);
    const menuButton1 = document.createElement("button");
    menuButton1.textContent = "Add+";
    menuButton1.classList.add("menuButton");
    card1.appendChild(menuButton1);


    const card2 = document.createElement("div");
    card2.classList.add("cards");
    menuDiv.appendChild(card2);

    const kitfoImage = document.createElement("img");
    kitfoImage.src = kitfoImg;
    kitfoImage.alt = "an ethiopian food picture"
    card2.appendChild(kitfoImage);
    const card2heading = document.createElement("h2");
    card2heading.textContent = "Kitfo";
    card2.appendChild(card2heading);
    const card2paragraph = document.createElement("p");
    card2paragraph.textContent = "minced beef with specy ethiopian butter.";
    card2.appendChild(card2paragraph);
        const menuButton2 = document.createElement("button");
    menuButton2.textContent = "Add+";
    menuButton2.classList.add("menuButton");
    card2.appendChild(menuButton2);

        const card3 = document.createElement("div");
    card3.classList.add("cards");
    menuDiv.appendChild(card3);

    const mahiberawiImage = document.createElement("img");
    mahiberawiImage.src = mahiberawiImg;
    mahiberawiImage.alt = "an ethiopian food picture";
    card3.appendChild(mahiberawiImage);
    const card3heading = document.createElement("h2");
    card3heading.textContent = "Mahiberawi";
    card3.appendChild(card3heading);
    const card3paragraph = document.createElement("p");
    card3paragraph.textContent = "A delicious plater made for shering";
    card3.appendChild(card3paragraph);
        const menuButton3 = document.createElement("button");
    menuButton3.textContent = "Add+";
    menuButton3.classList.add("menuButton");
    card3.appendChild(menuButton3);

        const card4 = document.createElement("div");
    card4.classList.add("cards");
    menuDiv.appendChild(card4);

    const shiroImage = document.createElement("img");
    shiroImage.src = shiroImg;
    shiroImage.alt = "an ethiopian food picture"
    card4.appendChild(shiroImage);
    const card4heading = document.createElement("h2");
    card4heading.textContent = "Shiro";
    card4.appendChild(card4heading);
    const card4paragraph = document.createElement("p");
    card4paragraph.textContent = "Smooth checke pea stew with rich spice.";
    card4.appendChild(card4paragraph);
    const menuButton4 = document.createElement("button");
    menuButton4.textContent = "Add+";
    menuButton4.classList.add("menuButton");
    card4.appendChild(menuButton4);

        const card5 = document.createElement("div");
    card5.classList.add("cards");
    menuDiv.appendChild(card5);

    const TibsImage = document.createElement("img");
    TibsImage.src = TibsImg;
    TibsImage.alt = "an ethiopian food picture"
    card5.appendChild(TibsImage);
    const card5heading = document.createElement("h2");
    card5heading.textContent = "Tibs";
    card5.appendChild(card5heading);
    const card5paragraph = document.createElement("p");
    card5paragraph.textContent = "A tender beef sauteed with onions and spices";
    card5.appendChild(card5paragraph);
    const menuButton5 = document.createElement("button");
    menuButton5.textContent = "Add+";
    menuButton5.classList.add("menuButton");
    card5.appendChild(menuButton5);

        const card6 = document.createElement("div");
    card6.classList.add("cards");
    menuDiv.appendChild(card6);

    const duletImage = document.createElement("img");
    duletImage.src = duletImg;
    doroImage.alt = "an ethiopian food picture"
    card6.appendChild(duletImage);
    const card6heading = document.createElement("h2");
    card6heading.textContent = "Dulet";
    card6.appendChild(card6heading);
    const card6paragraph = document.createElement("p");
    card6paragraph.textContent = "A flavorful ethiopian traditional dish seasoned with aromatic spices";
    card6.appendChild(card6paragraph);
    const menuButton6 = document.createElement("button");
    menuButton6.textContent = "Add+";
    menuButton6.classList.add("menuButton");
    card6.appendChild(menuButton6);


        const card7 = document.createElement("div");
    card7.classList.add("cards");
    menuDiv.appendChild(card7);

    const kochoImage = document.createElement("img");
    kochoImage.src = kochoImg;
    kitfoImage.alt = "an ethiopian food picture"
    card7.appendChild(kochoImage);
    const card7heading = document.createElement("h2");
    card7heading.textContent = "kocho";
    card7.appendChild(card7heading);
    const card7paragraph = document.createElement("p");
    card7paragraph.textContent = "A traditional fermented Enset bread.";
    card7.appendChild(card7paragraph);
    const menuButton7 = document.createElement("button");
    menuButton7.textContent = "Add+";
    menuButton7.classList.add("menuButton");
    card7.appendChild(menuButton7);


        const card8 = document.createElement("div");
    card8.classList.add("cards");

    const beyaynetuImage = document.createElement("img");
    beyaynetuImage.src = beyaynetuImg;
    beyaynetuImage.alt = "an ethiopian food picture"
    card8.appendChild(beyaynetuImage);
    const card8heading = document.createElement("h2");
    card8heading.textContent = "Beyaynetu";
    card8.appendChild(card8heading);
    const card8paragraph = document.createElement("p");
    card8paragraph.textContent = "A colorful mix of ethiopian vigitarian dish.";
    card8.appendChild(card8paragraph);
    menuDiv.appendChild(card8);
    const menuButton8 = document.createElement("button");
    menuButton8.textContent = "Add+";
    menuButton8.classList.add("menuButton");
    card8.appendChild(menuButton8);


    const menuHeader2 = document.createElement("h1");
    menuHeader2.textContent = "Beherages";
    menu.appendChild(menuHeader2);

    //   behaverages

    const menuDiv2 = document.createElement("div");
    menuDiv2.classList.add("menu");
    menu.appendChild(menuDiv2);

    const drink1 = document.createElement("div");
    drink1.classList.add("cards");

    const coffeImage = document.createElement("img");
    coffeImage.src = coffeImg;
    coffeImage.alt = "an ethiopian drink";
    drink1.appendChild(coffeImage);
    const drink1heading = document.createElement("h2");
    drink1heading.textContent = "Coffee";
    drink1.appendChild(drink1heading);
    const drink1paragraph = document.createElement("p");
    drink1paragraph.textContent = "Rich, aromatic Ethiopian tradition coffee.";
    drink1.appendChild(drink1paragraph);
    menuDiv2.appendChild(drink1);
    const menuButton9 = document.createElement("button");
    menuButton9.textContent = "Add+";
    menuButton9.classList.add("menuButton");
    drink1.appendChild(menuButton9);


    const drink2 = document.createElement("div");
    drink2.classList.add("cards");
    const tejImage = document.createElement("img");
    tejImage.src = tejImg;
    tejImage.alt = "an ethiopian drink";
    drink2.appendChild(tejImage);
    const drink2heading = document.createElement("h2");
    drink2heading.textContent = "Tej";
    drink2.appendChild(drink2heading);
    const drink2paragraph = document.createElement("p");
    drink2paragraph.textContent = "Naturally sweet with a delightful honey flavor.";
    drink2.appendChild(drink2paragraph);
    menuDiv2.appendChild(drink2);
    const menuButton10 = document.createElement("button");
    menuButton10.textContent = "Add+";
    menuButton10.classList.add("menuButton");
    drink2.appendChild(menuButton10);

    const drink3 = document.createElement("div");
    drink3.classList.add("cards");

    const wineImage = document.createElement("img");
    wineImage.src = wineImg;
    wineImage.alt = "an ethiopian drink";
    drink3.appendChild(wineImage);
    const drink3heading = document.createElement("h2");
    drink3heading.textContent = "Wine";
    drink3.appendChild(drink3heading);
    const drink3paragraph = document.createElement("p");
    drink3paragraph.textContent = "sweet, refreshing, freeshly served grape juice.";
    drink3.appendChild(drink3paragraph);
    menuDiv2.appendChild(drink3);
    const menuButton11 = document.createElement("button");
    menuButton11.textContent = "Add+";
    menuButton11.classList.add("menuButton");
    drink3.appendChild(menuButton11);


    const drink4 = document.createElement("div");
    drink4.classList.add("cards");

    const tellaImage = document.createElement("img");
    tellaImage.src = tellaImg;
    tellaImage.alt = "an ethiopian drink";
    drink4.appendChild(tellaImage);
    const drink4heading = document.createElement("h2");
    drink4heading.textContent = "Tella";
    drink4.appendChild(drink4heading);
    const drink4paragraph = document.createElement("p");
    drink4paragraph.textContent = "Traditional Ethiopian fermented grain drink with a distinctive flavor.";
    drink4.appendChild(drink4paragraph);
    menuDiv2.appendChild(drink4);
    const menuButton12 = document.createElement("button");
    menuButton12.textContent = "Add+";
    menuButton12.classList.add("menuButton");
    drink4.appendChild(menuButton12);

return menu;

}