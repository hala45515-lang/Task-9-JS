let cardsDiv = document.querySelector(".cards");


const pizzas = [
  { name: "Margherita Pizza", description: "Classic Italian pizza with tomato sauce and mozzarella cheese.", img: "/italyan_pizza.webp" },
  { name: "Dört Peynirli Pizza", description: "Türk usulü dört peynirli lezzetli pizza.", img: "/dort-peynirli-pizza.jpg" },
  { name: "Karisik Pizza", description: "Zengin malzemeli nefis karisik pizza.", img: "/karisik_pizza.webp" }
];


for (let pizza of pizzas) {
 let card = document.createElement("div");
  card.setAttribute("class", "card");

  let name = document.createElement("h2");
  let nameText = document.createTextNode(pizza.name);
  name.appendChild(nameText);

  let desc = document.createElement("p");
  let descText = document.createTextNode(pizza.description);
  desc.appendChild(descText);

  let img = document.createElement("img");
  img.setAttribute("src", pizza.img); 
  img.setAttribute("alt", pizza.name);

  card.appendChild(img);
  card.appendChild(name);
  card.appendChild(desc);

  cardsDiv.appendChild(card);
}
document.body.appendChild(cardsDiv);
