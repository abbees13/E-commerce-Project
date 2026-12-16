const blindbox = [
  {
    figurename: "SKULLPANDA",
    series: "Where time Dwells",
    price: 19.99,
    type: "Art Figure",
    img: "./img/time.avif",
  },
  {
    figurename: "SKULLPANDA",
    series: "Petals in Four Acts",
    price: 19.99,
    type: "Art Figure",
    img: "./img/petals.avif",
  },
  {
    figurename: "SKULLPANDA",
    series: "The Mirage",
    price: 21.99,
    type: "Art Figure",
    img: "./img/mirage.avif",
  },
  {
    figurename: "SKULLPANDA",
    series: "You Found Me!",
    price: 29.99,
    type: "Plush Pendant",
    img: "./img/found.avif",
  },
  {
    figurename: "SKULLPANDA",
    series: "L'impressionnisme",
    price: 29.99,
    type: "Plush Pendant",
    img: "./img/l'impressionisme.avif",
  },
  {
    figurename: "SKULLPANDA",
    series: "My Little Pony",
    price: 36.99,
    type: "Plush Pendant",
    img: "./img/pony.avif",
  },
  {
    figurename: "Hirono",
    series: "Tamed Wildgrass",
    price: 19.99,
    type: "Art Figure",
    img: "./img/tamed.avif",
  },
  {
    figurename: "Hirono",
    series: "Echo",
    price: 19.99,
    type: "Art Figure",
    img: "./img/echo.avif",
  },
  {
    figurename: "Hirono",
    series: "The Other One",
    price: 19.99,
    type: "Art Figure",
    img: "./img/other.avif",
  },
  {
    figurename: "Hirono",
    series: "Road Journal",
    price: 29.99,
    type: "Plush Pendant",
    img: "./img/road.avif",
  },
  {
    figurename: "Hirono",
    series: "Mist-Walker",
    price: 29.99,
    type: "Plush Pendant",
    img: "./img/mistwalker.avif",
  },
  {
    figurename: "Hirono",
    series: "After Dark",
    price: 29.99,
    type: "Plush Pendant",
    img: "./img/dark.avif",
  },
  {
    figurename: "Twinkle Twinkle",
    series: "Live the Ordinary",
    price: 19.99,
    type: "Art Figure",
    img: "./img/ordinary.avif",
  },
  {
    figurename: "Twinkle Twinkle",
    series: "Crush On You",
    price: 19.99,
    type: "Art Figure",
    img: "./img/crush.avif",
  },
  {
    figurename: "We are Twinkle Twinkle",
    price: 19.99,
    type: "Art Figure",
    img: "./img/we.avif",
  },
  {
    figurename: "Twinkle Twinkle",
    series: "Sweet Dreams Forecast",
    price: 19.99,
    type: "Plush Pendant",
    img: "./img/dreams.avif",
  },
  {
    figurename: "Twinkle Twinkle",
    series: "Be a Little Star",
    price: 21.99,
    type: "Plush Pendant",
    img: "./img/little.png",
  },
  {
    figurename: "Twinkle Twinkle",
    series: "Savor the Moment",
    price: 17.99,
    type: "Plush Pendant",
    img: "./img/savour.avif",
  },
  {
    figurename: "Dimoo",
    series: "The Missing Day",
    price: 19.99,
    type: "Art Figure",
    img: "./img/missing.avif",
  },
  {
    figurename: "Dimoo",
    series: "Shapes in Nature",
    price: 19.99,
    type: "Art Figure",
    img: "./img/shapes.avif",
  },
  {
    figurename: "Dimoo",
    series: "Moments in Bloom",
    price: 19.99,
    type: "Art Figure",
    img: "./img/bloom.avif",
  },
  {
    figurename: "Dimoo",
    series: "Memories We Hold",
    price: 19.99,
    type: "Art Figure",
    img: "./img/memories.avif",
  },
  {
    figurename: "Dimoo",
    series: "Journal of New Life",
    price: 26.99,
    type: "Plush Pendant",
    img: "./img/journal.avif",
  },
  {
    figurename: "Dimoo",
    series: "The Secret Theatre Club",
    price: 29.99,
    type: "Plush Pendant",
    img: "./img/threatre.avif",
  },
  {
    figurename: "CHAKA",
    series: "Stitch by Stitch",
    price: 19.99,
    type: "Art Figure",
    img: "./img/stitch.avif",
  },
  {
    figurename: "CHAKA",
    series: "Luminous Reverie",
    price: 19.99,
    type: "Art Figure",
    img: "./img/luminous.avif",
  },
  {
    figurename: "CHAKA",
    series: "Candlelit Wander",
    price: 19.99,
    type: "Art Figure",
    img: "./img/candlelit.avif",
  },
  {
    figurename: "CHAKA",
    series: "Candle Whisper",
    price: 19.99,
    type: "Art Figure",
    img: "./img/whisper.avif",
  },
  {
    figurename: "CHAKA",
    series: "Light Sprite",
    price: 19.99,
    type: "Art Figure",
    img: "./img/light.png",
  },
];
const shoppingcart = [];

function getNormalisedCategory(type){
  const normalised = type.toLowerCase();
  if(normalised.startsWith("art")) {return "art";}
  if(normalised.startsWith("plush")) {return "plush"}
  return normalised;
}

function inject(blindbox) {
  const container = document.querySelector(".container");
  blindbox.forEach((blindbox) => {
    const category = getNormalisedCategory(blindbox.type);

    container.insertAdjacentHTML(
      "beforeend",
      ` <div class = "card" data-item="${blindbox.series}" data-category="${category}">
        <img src = ${blindbox.img}
        alt = "${blindbox.figurename} ~ ${blindbox.series} figure"/>
        <h2 class = "card-header"> ${blindbox.figurename} ~ ${blindbox.series}</h2>
        <p> $${blindbox.price} </p>
        <button class="addcart-btn">Add to Cart</button>
      </div>`,
    );
  });
}
inject(blindbox);

const buttons = document.querySelectorAll(".addcart-btn"); //add
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    let x = event.target.closest(".card").getAttribute("data-item");
    const result = blindbox.find((box) => `${box.series}` === x);
    shoppingcart.push(result);
    let index = shoppingcart.length - 1; //data-item
    insertItem(index, result);
    totalOfCart(shoppingcart);
  }));
    
const cart = document.querySelector(".cart"); //remove
cart.addEventListener("click", function (event){
  const removebutton = event.target.closest(".remove-btn")
    if(!removebutton){return;}
  const itemEl = removebutton.closest(".item")
    if(!itemEl){return;}
  const indexEl = Number(itemEl.getAttribute("data-item"));
    if(Number.isNaN(indexEl) || indexEl < 0 || indexEl >= shoppingcart.length) {return;}
    shoppingcart.splice(indexEl, 1);
   renderCart();
   
function renderCart() {
  cart.querySelectorAll(".item").forEach((el) => el.remove());
  shoppingcart.forEach((item, index) => {
    insertItem(index, item);
  });
  totalOfCart(shoppingcart);
}
})

function insertItem(index, item) { //cart item
  cart.insertAdjacentHTML(
    "beforeend",
    `<div class = "item" data-item="${index}"> 
            <h2>${item.figurename} ~ ${item.series}</h2>
           <p>${item.price} |</p> <button class = "remove-btn">-</button>
        </div>`,
  );
}

  const totalAmount = document.querySelector("#totalp"); //total
function totalOfCart(cart){
  let total = 0;
  for (let i = 0; i < cart.length; i++){
    total += cart[i].price;
  }
    const roundedTotal = (Math.round(total*100)/100).toFixed(2);
  if (totalAmount) {
    totalAmount.textContent = `Total: $${roundedTotal}`;
   }
  return Number(roundedTotal);
}


const popcart = document.querySelector("#shop"); //hide and show cart
popcart.addEventListener("click", function () {
  popCart();
});
function popCart() {
  if (cart.style.display === "none") {
    cart.style.display = "flex";
  } else {
    cart.style.display = "none";
  }
}
//im just confused here now ; filter portion
//----------------------------------------------
const filterbtn = document.querySelectorAll(".fill-btn"); //filter items
filterbtn.forEach((button) =>
  button.addEventListener("click", function (event) {
   // const clickedBtn = event.currentTarget;
    const selectFilter = event.currentTarget.getAttribute("data-filter");
    const cards = document.querySelectorAll(".container .card")
    console.log("selectFilter:", selectFilter);
      cards.forEach((card) => {
        const cardCat = card.getAttribute("data-item");
    console.log("card:", card.getAttribute("data-item"), "category:", cardCat)
        const shouldShow = selectFilter === "all" || cardCat === selectFilter;
        card.style.display = shouldShow ? "" : "none";
      });
  })
); 

//issues : remvoe, total, filter