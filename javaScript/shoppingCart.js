import { loadCart, updateCartStorage } from "./cartStorage.js";

let shopCart = loadCart();
const footer = document.getElementById("footer");
const headerNumber = document.getElementById("header-left-number");
const result = document.getElementById("result");

/////////CREATE ELEMENT FOR RESULT SECTION //////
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
footMainShoping.classList.add("foot-main-shopping");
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

//////////////////////CREATE UPDATE NEW PRODUCT //////////////////////

const cartContainer = document.querySelector(".main-shopping");

const subTotalPrice = document.querySelector(".text-foot-price");

function updateCart() {
  const totalQuantity = shopCart.reduce((total, product) => {
    return total + product.quantity;
  }, 0);
  headerNumber.textContent = totalQuantity;
  cartContainer.innerHTML = "";
  pText.textContent = `shopping cart (${totalQuantity})`;
  if (shopCart.length === 0) {
    cartContainer.append(buttonMainShopping, textMainShopping);
    buttonMainShopping.style.display = "";
    footer.classList.remove("hide");
    result.classList.remove("resultheight");
  } else {
    buttonMainShopping.style.display = "none";
    footer.classList.add("hide");
    result.classList.add("resultheight");
    shopCart.forEach((product) => {
      const div = document.createElement("div");
      const quantity = document.createElement("span");
      const title = document.createElement("h3");
      const price = document.createElement("p");
      const name = document.createElement("p");
      div.classList.add("div-updateCart");
      div.dataset.id = product.id;
      const buttonContainer = document.createElement("div");
      const minusBtn = document.createElement("button");
      const plusBtn = document.createElement("button");

      title.textContent = product.description;
      price.textContent = ` $${product.price}`;
      quantity.textContent = `Number:${product.quantity}`;
      name.textContent = `${product.category}`
      minusBtn.textContent = " - ";
      plusBtn.textContent = " + ";


      name.classList.add("product-name");
      minusBtn.classList.add("button-minus");
      plusBtn.classList.add("button-plus");
      buttonContainer.classList.add("btn-plus-subtract");

      buttonContainer.append(minusBtn, plusBtn);

      div.append(title, price,name,quantity, buttonContainer);
      cartContainer.append(div);
    });
  }

  const total = calculateTotalPrice();
  subTotalPrice.textContent = `$${total}`;
}
//////////////////// CALCULATETOTALPRICE/////////////////////////////


function calculateTotalPrice() {
  const totalPrice = shopCart.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);
  return totalPrice;
}
////////////////////EVENT FOR PLUS AND MINES BUTTONS ///////////////////
cartContainer.addEventListener("click", function (event) {
  const button = event.target.closest(".button-plus , .button-minus");

  if (!button) return;
  const cartitem = event.target.closest(".div-updateCart");
  const productId = cartitem.dataset.id;
  const exisitingProduct = shopCart.find(
    (item) => String(item.id) === productId,
  );
  if (!exisitingProduct) return;
  if (button.classList.contains("button-plus")) {
    exisitingProduct.quantity++;
  }

  if (button.classList.contains("button-minus")) {
    exisitingProduct.quantity--;

    if (exisitingProduct.quantity === 0) {
      shopCart = shopCart.filter((item) => String(item.id) !== productId);
    }
  }
  updateCartStorage(shopCart);
  updateCart();
});
updateCart();
////////////////////////// CLEAR ALL FUNCTION /////////////////////////

function clearAll() {
  shopCart = [];
  updateCartStorage(shopCart);

  updateCart();
}

shoppingButton.addEventListener("click", clearAll);
