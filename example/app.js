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
    type: "Plush Pendants",
    img: "./img/found.avif",
  },
  {
    figurename: "SKULLPANDA",
    series: "L'impressionnisme",
    price: 29.99,
    type: "Plush Pendants",
    img: "./img/l'impressionisme.avif",
  },
  {
    figurename: "SKULLPANDA",
    series: "My Little Pony",
    price: 36.99,
    type: "Plush Pendants",
    img: "./img/pony.avif",
  },
  {
    figurename: "Hirono",
    series: "Tamed Wildgrass",
    price: 19.99,
    type: "Art Figures",
    img: "./img/tamed.avif",
  },
  {
    figurename: "Hirono",
    series: "Echo",
    price: 19.99,
    type: "Art Figures",
    img: "./img/echo.avif",
  },
  {
    figurename: "Hirono",
    series: "The Other One",
    price: 19.99,
    type: "Art Figures",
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

function inject(blindbox) {
  blindbox.forEach((blindbox) => {
    const container = document.querySelector(".container");
    container.insertAdjacentHTML(
      "beforeend",
      ` <div class = "card" data-item="${blindbox.series}" data-category="${blindbox.type}">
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

const buttons = document.querySelectorAll(".addcart-btn");
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    let x = event.target.closest(".card").getAttribute("data-item");
    const result = blindbox.find((box) => `${box.series}` === x);
    shoppingcart.push(result);
    let index = shoppingcart.length - 1;
    insertItem(index, result);

    const removeitem = Array.from(document.getElementsByClassName("item"))
      .filter((div) => div.getAttribute("data-item") == index)[0]
      .querySelector(".remove-btn");
    //console.log(removeitem);
    removeitem.addEventListener("click", function (event) {
      let y = event.target.closest(".item").getAttribute("data-item");
      console.log(y);
      //------------------------------------------ rmeove funcitonpls?
      for (let i = 0; i < shoppingcart.length; i++) {
        if (shoppingcart[i].index === y) {
          shoppingcart.splice(i, 1);
          return;
        }
      }
      //--------------------------------------------
    });
  }),
);

const cart = document.querySelector(".cart");
function insertItem(index, item) {
  cart.insertAdjacentHTML(
    "beforeend",
    `<div class = "item" data-item="${index}"> 
            <h2>${item.figurename} ~ ${item.series}</h2>
           <p>${item.price} |</p> <button class = "remove-btn">-</button>
        </div>`,
  );
}

const popcart = document.querySelector("#shop");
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

/* const filterbtn = document.querySelectorAll(".filters");
filterbtn.forEach((fill) =>
  fill.addEventListener("click", function (category) {
    let cardCat = category.target
      .closest(".card")
      .getAttribute("data-category");
    if (category === cardCat || category === "all") {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  }),
); */

/* function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (category === cardCat || category === "all") {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}
filterByCat("all"); */

/* let total = 0;
function addTotal() {
  let total = 0;
}
 */
