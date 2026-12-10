import { products } from "./products.js";
import { loadCart, updateCartStorage } from "./cartStorage.js";

////////////CREATE SHOPPING CART/////////////////////////////////
let shopCart = loadCart();
console.log("Cart before adding:", shopCart);

//////////SAVE SHOPPING CART TO LOCAL STORAGE//////////////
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

//////////////////// CREATE CLICK FOR ADDTO CARDS///////////

const AddToCart = document.querySelectorAll(".text-card-price-button");
AddToCart.forEach((btn) => {
  btn.addEventListener("click", function () {
    shopCart = loadCart();
    const productId = btn.dataset.id;
    const product = products.find((item) => {
      return String(item.id) === String(productId);
    });
    const existingProduct = shopCart.find(
      (item) => String(item.id) === String(product.id),
    );

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      const cartProduct = {
        ...product,
        quantity: 1,
      };
      shopCart.push(cartProduct);
    }

    updateCartStorage(shopCart);

    window.location.href = "../html/shoppingCart.html";
  });
});

////////////////////EVENT DELEGATION FOR PRODUCT CARDS/////////

container.addEventListener("click", function (event) {
  if (event.target.closest(".text-card-price-button")) {
    return;
  }
  const card = event.target.closest(".card");
  if (!card) return;

  const productsId = card.dataset.id;

  window.location.href = `product.html?id=${productsId}`;
});
////////////////////ADD LOCATION///////////////
const headerLeft = document.getElementById("header-left");

headerLeft.addEventListener("click", function () {
  window.location.href = "../html/shoppingCart.html";
});
