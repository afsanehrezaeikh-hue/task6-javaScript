const products = [
  {
    id: "card1",
    image: "./assets/image/new bag.webp",
    description: "LIFESTYLE ",
    category: "Urban Backpack",
    text: "made for wherever you go",
    price: 35,
    quantity: 0,
  },
  {
    id: "card2",
    image: "./assets/image/new watch.webp",
    description: "ACCESSORIES ",
    category: "Classic Wristwatch",
    text: "Timeless looks for every day",
    price: 120,
    quantity: 0,
  },
  {
    id: "card3",
    image: "./assets/image/new shose.webp",
    description: "FOOTWEAR ",
    category: "Every Sneakers",
    text: "Fresh sleps,edorless style",
    price: 80,
    quantity: 0,
  },
  {
    id: "card4",
    image: "./assets/image/new headphone.webp",
    description: "AUDIO ",
    category: "Wireless Headphones",
    text: "Rich sound, all-day comfort ",
    price: 50,
    quantity: 0,
  },
];
let shopCart = [];
const footer = document.getElementById("footer");
const container = document.getElementById("container");
const headerNumber = document.getElementById("header-left-number");
products.forEach(function (product) {
  let card = document.createElement("div");
  card.classList.add("card");
  let img = document.createElement("img");
  img.src = product.image;
  img.classList.add("img-card");
  card.appendChild(img);
  let description = document.createElement("p");
  description.textContent = product.description;
  description.classList.add("text-card");
  card.appendChild(description);
  let category = document.createElement("span");
  category.textContent = product.category;
  category.classList.add("text-card-span");
  card.appendChild(category);
  let text = document.createElement("p");
  text.textContent = product.text;
  text.classList.add("text-titel");
  card.appendChild(text);
  let pricebButton = document.createElement("div");
  pricebButton.classList.add("price-button");
  card.appendChild(pricebButton);
  let price = document.createElement("span");
  price.textContent = ` $${product.price}`;
  price.classList.add("text-card-price");
  pricebButton.appendChild(price);
  let AddToCard = document.createElement("button");
  AddToCard.classList.add("text-card-price-button");
  AddToCard.textContent = "+Add to card";
  AddToCard.dataset.id = product.id;
  pricebButton.appendChild(AddToCard);
  container.appendChild(card);
});

const result = document.getElementById("result");
let shoppingCart = document.createElement("div");
result.appendChild(shoppingCart);
shoppingCart.classList.add("shopping-Cart");

let shpoppingButton = document.createElement("button");
shpoppingButton.textContent = "Clear All";
shpoppingButton.classList.add("shopping-button");
shoppingCart.appendChild(shpoppingButton);

let shoppingText = document.createElement("div");
shoppingText.classList.add("shopping-text");
shoppingCart.appendChild(shoppingText);

let spanText = document.createElement("span");
spanText.textContent = "pay price";
spanText.classList.add("span-text");
shoppingText.appendChild(spanText);

let pText = document.createElement("p");
pText.classList.add("p-text");
pText.textContent = "shopping cart (0)";
shoppingText.appendChild(pText);

let mainShoppingCart = document.createElement("div");
mainShoppingCart.classList.add("main-shopping");
result.appendChild(mainShoppingCart);

let buttonMainShopping = document.createElement("button");
buttonMainShopping.classList.add("button-main-shop");
buttonMainShopping.textContent = "\u{1F6D2}";
mainShoppingCart.appendChild(buttonMainShopping);

let textMainShopping = document.createElement("p");
textMainShopping.classList.add("text-main-shopping");
textMainShopping.textContent = "!your cart is empty.Add something you love";
mainShoppingCart.appendChild(textMainShopping);

let footMainShooping = document.createElement("div");
footMainShooping.classList.add("foot-main-shop");
result.appendChild(footMainShooping);

let textFootMain = document.createElement("p");
textFootMain.classList.add("text-foot-shop");
textFootMain.textContent = "Subtotal";
footMainShooping.appendChild(textFootMain);

let textFootMainPrice = document.createElement("p");
textFootMainPrice.classList.add("text-foot-price");
textFootMainPrice.textContent = `$${0}`;
footMainShooping.appendChild(textFootMainPrice);

////////////////////////UPDATE PRODUCT BUTTONS ////////////////////////
function updateProductButtons() {
  const buttons = document.querySelectorAll(".text-card-price-button");
  buttons.forEach((button) => {
    const productId = button.dataset.id;
    const exsitingProduct = shopCart.find((item) => item.id === productId);
    if (exsitingProduct) {
      button.innerHTML = ` 
         <div class="btn-plus-subtract">
         <button class="button-minus" >-</button>
         <span class="changeNumber">${exsitingProduct.quantity}</span>
         <button class="button-plus">+</button> 
         </div>
           `;
    } else {
      button.textContent = "+Add to cart";
    }
  });
}
//////////////////////CREATE UPDATE NEW PRODUCT //////////////////////

const cartContainer = document.querySelector(".main-shopping");
console.log(cartContainer);

const subTotalPrice = document.querySelector(".text-foot-price");
function updateCart() {
  const totalQuantity = shopCart.reduce((total, product) => {
    return total + product.quantity;
  }, 0);
  headerNumber.textContent = totalQuantity;
  cartContainer.innerHTML = "";
  pText.textContent = `shopping cart (${totalQuantity})`;
  shopCart.forEach((product) => {
    const div = document.createElement("div");
    const quantity = document.createElement("span");
    const title = document.createElement("h3");
    const price = document.createElement("p");
    div.classList.add("div-updateCart");
    div.dataset.id = product.id;
    const buttonContainer = document.createElement("div");
    const minsBtn = document.createElement("button");
    const plusBtn = document.createElement("button");

    title.textContent = product.description;
    price.textContent = ` $${product.price}`;
    quantity.textContent = `Quantity:${product.quantity}`;

    minsBtn.textContent = " - ";
    plusBtn.textContent = " + ";

    minsBtn.classList.add("button-minus");
    plusBtn.classList.add("button-plus");
    buttonContainer.classList.add("btn-plus-subtract");

    buttonContainer.append(minsBtn, plusBtn);

    div.append(title, price, quantity, buttonContainer);
    cartContainer.append(div);
  });
  updateProductButtons();
  const total = calculateTotalPrice();
  subTotalPrice.textContent = `$${total}`;
}
////////////////////EVENT FOR PLUS AND MINES BUTTONS ///////////////////
cartContainer.addEventListener("click", function (event) {
  const button = event.target.closest(".button-plus , .button-minus");

  if (!button) return;
  const cartitem = event.target.closest(".div-updateCart");
  const productId = cartitem.dataset.id;
  const exisitingProduct = shopCart.find((item) => item.id === productId);
  if (!exisitingProduct) return;
  console.log("BEFORE:", exisitingProduct.quantity);
  console.log("after:", exisitingProduct.quantity);
  if (button.classList.contains("button-plus")) {
    exisitingProduct.quantity++;
  }

  if (button.classList.contains("button-minus")) {
    exisitingProduct.quantity--;

    if (exisitingProduct.quantity === 0) {
      shopCart = shopCart.filter((item) => item.id !== productId);
    }
  }
  updateCart();
});

//////////////////// CREATE CLICK FOR ADDTO CARDS///////////

const AddToCard = document.querySelectorAll(".text-card-price-button");
AddToCard.forEach((btn, index) => {
  btn.addEventListener("click", function () {
    const product = products[index];

    const existingProduct = shopCart.find((item) => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      product.quantity = 1;
      shopCart.push(product);
    }
    updateCart();
    pText.textContent = `shoppingCart (${shopCart.length})`;
    buttonMainShopping.style.display = "none";
    footer.classList.add("hide");
    result.classList.add("resultheight");
  });
});
/////////////// CREATE INCREASE QUANTITY///////////////////////////
// const plusBtn = AddToCard.querySelector(".button-plus");
//        const changeNumber = AddToCard.querySelector(".changeNumber");
//      const minusBtn =AddToCard.querySelector(".button-minus");
//        AddToCard.forEach((btn,index)=>{
//           plusBtn.addEventListener("click",(event)=>{
//             const product =products[index]
//           event.stopPropagation();
//           let quantity = Number(changeNumber.textContent);
//           quantity++;
//           const cartProtuct = shopCart.find(item => item.id === product.id);
//           if (cartProtuct) {
//            cartProtuct.quantity = quantity;

//           }
//          changeNumber.textContent = quantity ;
//         updateCart();
//       })
//        })

//////////////////// CALCULATETOTALPRICE/////////////////////////////

function calculateTotalPrice() {
  const totalPrice = shopCart.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);
  return totalPrice;
}

////////////////////// ACTIVE  THE "CLEAR  ALL" BUTTON //////////////
//////////////////////////CLEAR ALL FUNCTION /////////////////////////
function clearAll() {
  shopCart = [];
  cartContainer.innerHTML = "";

  headerNumber.textContent = 0;

  pText.textContent = `shoppingCart (${0})`;

  subTotalPrice.textContent = "$0";
  footer.classList.remove("hide");

  cartContainer.innerHTML = `
     <button class ="button-main-shop">\u{1F6D2}</button>
     <p class="text-main-shopping">!your cart is empty.Add something you love</p>
     `;
  result.classList.remove("resultheight");

  updateProductButtons();
}
shpoppingButton.addEventListener("click", clearAll);
