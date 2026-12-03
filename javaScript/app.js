import { products } from "./products.js";


////////////CREATE SHOPPING CART/////////////////////////////////
let shopCart = JSON.parse(localStorage.getItem("shopCart")) || [];
//////////SAVE SHOPPING CART TO LOCAL STORAGE//////////////
function updateCartStorage() {
  localStorage.setItem("shopCart", JSON.stringify(shopCart));
}

const footer = document.getElementById("footer");
const container = document.getElementById("container");
const headerNumber = document.getElementById("header-left-number");

products.forEach(function (product) {
  //////////CREATE ELEMENT///////////
  let card = document.createElement("div");
  let img = document.createElement("img");
  let description = document.createElement("p");
  let category = document.createElement("span");
  let text = document.createElement("p");
  let priceButton = document.createElement("div");
  let price = document.createElement("span");
  let AddToCart = document.createElement("button");
  card.dataset.id = product.id;
  ///////////ADD CLASS////////////
  card.classList.add("card");
  img.classList.add("img-card");
  description.classList.add("text-card");
  category.classList.add("text-card-span");
  text.classList.add("text-titel");
  priceButton.classList.add("price-button");
  price.classList.add("text-card-price");
  AddToCart.classList.add("text-card-price-button");
  /////////////ADD TEXTCONTENT////////////
  img.src = product.image;
  description.textContent = product.description;
  category.textContent = product.category;
  text.textContent = product.text;
  price.textContent = ` $${product.price}`;
  AddToCart.dataset.id = product.id;
  ///////////CREAT APPEND/////////////////
  card.appendChild(img);
  card.appendChild(description);
  card.appendChild(category);
  card.appendChild(text);
  card.appendChild(priceButton);
  priceButton.appendChild(price);
  AddToCart.textContent = "+Add to card";
  priceButton.appendChild(AddToCart);
  container.appendChild(card);
});
/////////CREATE ELEMENT FOR RESULT SECTION //////
const result = document.getElementById("result");
let shoppingCart = document.createElement("div");
let shoppingButton = document.createElement("button");
let shoppingText = document.createElement("div");
let spanText = document.createElement("span");
let pText = document.createElement("p");
let mainShoppingCart = document.createElement("div");
let buttonMainShopping = document.createElement("button");
let textMainShopping = document.createElement("p");
let footMainShoping = document.createElement("div");
let textFootMain = document.createElement("p");
let textFootMainPrice = document.createElement("p");
///////////ADD CLASS////////
shoppingCart.classList.add("shopping-Cart");
shoppingButton.classList.add("shopping-button");
spanText.classList.add("span-text");
pText.classList.add("p-text");
mainShoppingCart.classList.add("main-shopping");
buttonMainShopping.classList.add("button-main-shop");
shoppingText.classList.add("shopping-text");
textMainShopping.classList.add("text-main-shopping");
shoppingButton.classList.add("foot-main-shop");
textFootMain.classList.add("text-foot-shop");
textFootMainPrice.classList.add("text-foot-price");

//////////// ADD TEXT CONTENT //////
shoppingButton.textContent = "Clear All";
spanText.textContent = "pay price";
pText.textContent = "shopping cart (0)";
buttonMainShopping.textContent = "\u{1F6D2}";
textMainShopping.textContent = "!your cart is empty.Add something you love";
textFootMain.textContent = "Subtotal";
textFootMainPrice.textContent = `$${0}`;

////////////ADD APPEND/////////
result.appendChild(shoppingCart);
shoppingCart.appendChild(shoppingButton);
shoppingCart.appendChild(shoppingText);
shoppingText.appendChild(spanText);
shoppingText.appendChild(pText);
result.appendChild(mainShoppingCart);
mainShoppingCart.appendChild(buttonMainShopping);
mainShoppingCart.appendChild(textMainShopping);
result.appendChild(footMainShoping);
footMainShoping.appendChild(textFootMain);
footMainShoping.appendChild(textFootMainPrice);

////////////////////////UPDATE PRODUCT BUTTONS ////////////////////////
function updateProductButtons() {
  const buttons = document.querySelectorAll(".text-card-price-button");
  buttons.forEach((button) => {
    const productId = button.dataset.id;
    const existingProduct = shopCart.find((item) => item.id === productId);
    if (existingProduct) {
      button.innerHTML = ` 
         <div class="btn-plus-subtract">
         <button class="button-minus" >-</button>
         <span class="changeNumber">${existingProduct.quantity}</span>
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
  headerNumber.textContent = shopCart.length;
  cartContainer.innerHTML = "";
  pText.textContent = `shopping cart (${totalQuantity})`;
  cartContainer.innerHTML = "";
  if (shopCart.length === 0) {
    cartContainer.append(buttonMainShopping, textMainShopping);
    buttonMainShopping.style.display = "";
    footer.classList.remove("hide");
    result.classList.remove("resultheigt");
  } else {
    buttonMainShopping.style.display = "none";
    footer.classList.add("hide");
    result.classList.add("resultheight");
    shopCart.forEach((product) => {
      const div = document.createElement("div");
      const quantity = document.createElement("span");
      const title = document.createElement("h3");
      const price = document.createElement("p");
      div.classList.add("div-updateCart");
      div.dataset.id = product.id;
      const buttonContainer = document.createElement("div");
      const minusBtn = document.createElement("button");
      const plusBtn = document.createElement("button");

      title.textContent = product.description;
      price.textContent = ` $${product.price}`;
      quantity.textContent = `Quantity:${product.quantity}`;

      minusBtn.textContent = " - ";
      plusBtn.textContent = " + ";

      minusBtn.classList.add("button-minus");
      plusBtn.classList.add("button-plus");
      buttonContainer.classList.add("btn-plus-subtract");

      buttonContainer.append(minusBtn, plusBtn);

      div.append(title, price, quantity, buttonContainer);
      cartContainer.append(div);
    });
  }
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
  if (button.classList.contains("button-plus")) {
    exisitingProduct.quantity++;
  }

  if (button.classList.contains("button-minus")) {
    exisitingProduct.quantity--;

    if (exisitingProduct.quantity === 0) {
      shopCart = shopCart.filter((item) => item.id !== productId);
    }
  }
  updateCartStorage();
  updateCart();
});

//////////////////// CREATE CLICK FOR ADDTO CARDS///////////

const AddToCart = document.querySelectorAll(".text-card-price-button");
AddToCart.forEach((btn, index) => {
  btn.addEventListener("click", function () {
    shopCart=JSON.parse(localStorage.getItem("shopCart")) || [];
    const product = products[index];

    const existingProduct = shopCart.find((item) => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      product.quantity = 1;
      shopCart.push(product);
    }
  
    updateCartStorage();
    
      window.location.href ="../html/shoppingCart.html"
  
  });
});

//////////////////// CALCULATETOTALPRICE/////////////////////////////

function calculateTotalPrice() {
  const totalPrice = shopCart.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);
  return totalPrice;
}

////////////////////EVENT DELEGATION FOR PRODUCT CARDS/////////

container.addEventListener("click", function (event) {
  if (event.target.classList.contains("text-card-price-button")) {
    return;
  }
  const card = event.target.closest(".card");
  if (!card) {
    return;
  }
  const productsId = card.dataset.id;

  const selectedProduct = products.find(
    (product) => String(product.id) === productsId,
  );

  navigateToHeadphone(selectedProduct);
  navigateToShoes(selectedProduct);
  navigateToWatch(selectedProduct);
  navigateToBag(selectedProduct);
});
////////////// CREATE NAVIGAT TO  HEADPHONE////////////////////////
function navigateToHeadphone(selectedProduct) {
  if (!selectedProduct) return;

  if (selectedProduct.category === "Wireless Headphones") {
    window.location.href = `../html/headphone.html?id=${selectedProduct.id}`;
  }
}


////////////////////CREATE NAVIGATE TO  SHOSE///////////////////////
function navigateToShoes(selectedProduct) {
  if (!selectedProduct) return;
  if (selectedProduct.category === "Every Sneakers") {
    window.location.href = `../html/shose.html?=${selectedProduct.id}`;
  }

}
//////////////////////CREATE NAVIGATE TO WATCH//////////////////
function navigateToWatch(selectedProduct) {
  if (!selectedProduct) return;
  if (selectedProduct.category === "Classic Wristwatch") {
    window.location.href = `../html/watch.html?=${selectedProduct.id}`;
  }


}
//////////////////CREATE NAVIGATE TO BAG ////////////////////
function navigateToBag(selectedProduct) {
  if (!selectedProduct) return;
  if (selectedProduct.category === "Urban Backpack") {
    window.location.href = `../html/bag.html?=${selectedProduct.id}`;
  }

}
