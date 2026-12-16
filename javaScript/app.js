import { products } from "./products.js";
import { loadCart, updateCartStorage } from "./cartStorage.js";

////////////CREATE SHOPPING CART/////////////////////////////////
let shopCart = loadCart();


//////////SAVE SHOPPING CART TO LOCAL STORAGE//////////////
const footer = document.getElementById("footer");
const container = document.getElementById("container");
const headerNumber = document.getElementById("header-left-number");

///////CALCULATE TOTAL QUANTITY///////
window.addEventListener("pageshow",function(){
  shopCart=loadCart()
const totalQuantity = shopCart.reduce((total, product) => {
  return total + product.quantity;
}, 0);

headerNumber.textContent = totalQuantity;
})

////////////create renderProducts//////
function renderProducts(productsArray) {
  container.innerText = "";
  ///////////create product//////////////////
  productsArray.forEach(function (product) {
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
}
renderProducts(products);

//////////////////// CREATE CLICK FOR ADDTO CARDS///////////
//////////////////// EVENT DELEGATION ////////////////////

container.addEventListener("click", function (event) {
  // CHECK ADD TO CART BUTTON
  const addButton = event.target.closest(".text-card-price-button");

  if (addButton) {
    shopCart = loadCart();

    const productId = addButton.dataset.id;

    const product = products.find((item) => {
      return item.id === productId;
    });

    const existingProduct = shopCart.find((item) => {
      return item.id === productId;
    });

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      shopCart.push({
        ...product,
        quantity: 1,
      });
    }

    updateCartStorage(shopCart);

    window.location.href = "../html/shoppingCart.html";

    return;
  }

  // OPEN PRODUCT DETAIL PAGE
  const card = event.target.closest(".card");

  if (!card) return;

  const productsId = card.dataset.id;

  window.location.href = `product.html?id=${productsId}`;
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
//////////SEARCH PRODUCTS///////////////////
const inputSearchFilter = document.getElementById("input-search-filter");
function searchProducts() {
  const searchText = inputSearchFilter.value.trim().toLowerCase();
  const filteredProducts = products.filter((product)=>{

    return product.description.toLowerCase().includes(searchText) || product.category.toLowerCase().includes(searchText)
    
  })
   renderProducts(filteredProducts);
 
}
///////LISTEN FOR CHANGES IN THE SEARCH INPUT////
inputSearchFilter.addEventListener("input",function(){
  searchProducts();
})
///////////SELECT ALL CATEGORY FILTER BUTTONS/////
const filterButtons = document.querySelectorAll("[data-category]");
filterButtons.forEach((button)=>{
  button.addEventListener("click",function(){
  const selectedCategory = button.dataset.category;
  const filteredProducts = products.filter(function(product){
    return selectedCategory ==="all" || product.description.trim().toUpperCase()===selectedCategory;
  })
  renderProducts(filteredProducts)
  })
})