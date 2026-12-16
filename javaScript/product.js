const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const tabName = params.get("tab");
import { products } from "./products.js";
import { loadCart, updateCartStorage } from "./cartStorage.js";
const productTittle = document.getElementById("product-title");
const productPrice = document.getElementById("product-price");
const productDescription = document.getElementById("descript");
const descriptionTab = document.getElementById("description");
const specificationsTab = document.getElementById("specifications");
const reviewsTab = document.getElementById("reviews");
const gallery = document.querySelector(".gallery-thumbnails");
const mainImage = document.querySelector(".gallery-main img");
const addToCartButton = document.getElementById("add-to-cart-btn");
/////////////LOAD SHOPPING CART//////////////////
let shopCart = loadCart();

/////////////////FIND SELECTED PRODUCT////////////////////
const selectedProduct = products.find((product) => {
  return product.id === productId;
});
///////////////CHECK SELECTED PRODUCT////////////////
if (!selectedProduct) {
  document.body.textContent = "Product not found!";
  throw new Error("Product not found");
}
/////////////////ADD PRODUCT CONTENT//////////////////
productTittle.textContent = selectedProduct.category;
productPrice.textContent = `$${selectedProduct.price}`;
productDescription.textContent = selectedProduct.text;
descriptionTab.textContent = selectedProduct.text;

//////////////////////DISPLAY PRODUCT SPECIFICATIONS///////
specificationsTab.innerHTML = "";
selectedProduct.specifications.forEach(function (specification) {
  const p = document.createElement("p");
  p.textContent = specification;
  specificationsTab.appendChild(p);
});
//////////DISPLAY PRODUCT REVIEWS/////////////
reviewsTab.innerHTML = "";
selectedProduct.reviews.forEach((review) => {
  const p = document.createElement("p");
  p.textContent = review;
  reviewsTab.appendChild(p);
});

//////////////////// HANDLE PRODUCT TABS ////////////////////

const tabsHeader = document.getElementById("btn-tabs");

const allTabButtons = document.querySelectorAll(".btn-tab");
const allTabContent = document.querySelectorAll(".content-main");


// SHOW SELECTED TAB
function showTab(tabName) {

  // HIDE ALL CONTENTS
  allTabContent.forEach((content) => {
    content.classList.add("display-none");
  });

  // REMOVE ACTIVE CLASS FROM ALL BUTTONS
  allTabButtons.forEach((button) => {
    button.classList.remove("active");
  });

  // FIND SELECTED CONTENT
  const activeContent = [...allTabContent].find((content) => {
    return content.id === tabName;
  });

  // FIND SELECTED BUTTON
  const activeButton = [...allTabButtons].find((button) => {
    return button.dataset.tab === tabName;
  });

  // SHOW SELECTED CONTENT
  if (activeContent) {
    activeContent.classList.remove("display-none");
  }

  // ACTIVATE SELECTED BUTTON
  if (activeButton) {
    activeButton.classList.add("active");
  }

}
// READ TAB FROM URL
function getActiveTab() {

  const params = new URLSearchParams(window.location.search);

  const tabName = params.get("tab");

  const validTabs = ["description", "specifications", "reviews"];

  return validTabs.includes(tabName) ? tabName : "description";

}


// SHOW TAB WHEN PAGE LOADS
showTab(getActiveTab());


// HANDLE TAB CLICK
tabsHeader.addEventListener("click", function(event) {

  const clickedButton = event.target.closest(".btn-tab");

  if (!clickedButton) return;

  const clickedTab = clickedButton.dataset.tab;

  const currentUrl = new URL(window.location.href);

  currentUrl.searchParams.set("tab", clickedTab);

  window.history.pushState({}, "", currentUrl);

  showTab(clickedTab);

});


// HANDLE BACK AND FORWARD
window.addEventListener("popstate", function() {

  showTab(getActiveTab());

});
////////////////////SHOW MAIN IMAGE//////////////
mainImage.src = selectedProduct.image;
mainImage.alt = selectedProduct.category;

//////////////////////CREATE GALLERY THUMBNAILS////////////
gallery.innerHTML = "";

selectedProduct.images.forEach((image, index) => {
  const button = document.createElement("button");
  button.classList.add("gallery-btn");
  if (index === 0) {
    button.classList.add("active");
  }
  const img = document.createElement("img");
  img.src = image;
  img.alt = selectedProduct.category;
  button.appendChild(img);
  gallery.appendChild(button);
});
/////////////////////////CHANGE MAIN IMAGE////////////////
gallery.addEventListener("click", function (event) {
  const clickeButton = event.target.closest(".gallery-btn");
  if (!clickeButton) {
    return;
  }
  const clickImage = clickeButton.querySelector("img");
  mainImage.src = clickImage.src;
  const allButtons = gallery.querySelectorAll(".gallery-btn");
  allButtons.forEach(function (button) {
    button.classList.remove("active");
  });
  clickeButton.classList.add("active");
});
///////////////////IMAGE ZOOM /////////////////
const zoomButton = document.getElementById("zoom-btn");
zoomButton.addEventListener("click", function () {
  mainImage.classList.toggle("add-zoom");
});
///////////////////ADD PRODUCT TO CART /////////////////
const headerNumber = document.getElementById("header-left-number");
addToCartButton.addEventListener("click", function () {
  const existingProduct = shopCart.find((product) => {
    return product.id === selectedProduct.id;
  });
  if (existingProduct) {
    existingProduct.quantity += selectedQuantity;
  } else {
    shopCart.push({
      ...selectedProduct,
      quantity: selectedQuantity,
    });
  }
  ///////SAVE CART
  updateCartStorage(shopCart);
    ///////GO TO SHOPPING CART PAGE
  window.location.href = "./shoppingCart.html";
});

function updateHeaderCartQuantity() {
  const headerNumber = document.getElementById("header-left-number");

  const shopCart = loadCart();

  const totalQuantity = shopCart.reduce((total, product) => {
    return total + product.quantity;
  }, 0);

  headerNumber.textContent = totalQuantity;
}
updateHeaderCartQuantity();
///////////////ADD PAGE SHOW //////////////
window.addEventListener("pageshow",function(){
  updateHeaderCartQuantity();
});

///////////////////PRODUCT QUANTITY/////////////////////////////
let selectedQuantity = 1;
const quantityValue = document.getElementById("quantity-value");
const quantityPlus = document.getElementById("quantity-plus");
const quantityMinus = document.getElementById("quantity-minus");
///////////////INCREASE QUANTITY //////////////////
quantityPlus.addEventListener("click", function () {
  selectedQuantity++;
  quantityValue.textContent = selectedQuantity;
 
});
///////////////////DECREASE QUANTITY//////////////
quantityMinus.addEventListener("click", function () {
  if (selectedQuantity > 1) {
    selectedQuantity--;
    quantityValue.textContent = selectedQuantity;
    headerNumber.textContent = selectedQuantity;
  }
});
////////////////////ADD LOCATION///////////////
const headerLeft = document.getElementById("header-left");

headerLeft.addEventListener("click", function () {
  window.location.href = "../html/shoppingCart.html";
});
