const products = [
  {
    id: "card1",
    image: "./assets/image/bag.webp",
    description: "LIFESTYLE ",
    category: "Urban Backpack",
    text: "made for wherever you go",
    price: "35",
    
  },
  {
    id: "card2",
    image: "./assets/image/watch.jpg",
    description: "ACCESSORIES ",
    category: "Classic Wristwatch",
    text: "Timeless looks for every day",
    price: "120",
  },
  {
    id: "card3",
    image: "./assets/image/shose.avif",
    description: "FOOTWEAR ",
    category: "Every Sneakers",
    text: "Fresh sleps,edorless style",
    price: "80",
  },
  {
    id: "card4",
    image: "./assets/image/headphone.avif",
    description: "AUDIO ",
    category: "Wireless Headphones",
    text: "Rich sound, all-day comfort ",
    price: "50",
  },
];
const footer = document.getElementById("footer");
let shopCart = [];
const container = document.getElementById("container");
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
  price.textContent =` $${product.price}`;
  price.classList.add("text-card-price");
  pricebButton.appendChild(price);
  let button = document.createElement("button");
  button.classList.add("text-card-price-button");
  button.textContent = "+Add to card";
  pricebButton.appendChild(button);
  container.appendChild(card);

  
  button.addEventListener("click", function () {
    product.quantity =1;
    shopCart.push(product);
    updateCart();
        pText.textContent = `shoppingCart (${shopCart.length})`;
       buttonMainShopping.style.display ="none";
       footer.style.display = "none";
       result.style.height ="auto";
      
       const existingProduct = shopCart.find
       (item => item.id === product.id);

       if (existingProduct) {
        existingProduct.quantity++ ;
        button.innerHTML= "";
        button.innerHTML = 
        ` 
        <div class="btn-plus-subtract">
        <button class="button-minus" >-</button>
        <span class="changeNumber">1</span>
        <botton class="button-plus">+</botton> 
        </div>
            `
          const plusBtn = button.querySelector(".button-plus");
          const changeNumber = button.querySelector(".changeNumber");
          const minusBtn =button.querySelector(".button-minus");
           console.log(changeNumber);
           
          plusBtn.addEventListener("click",(event)=>{
             event.stopPropagation();
             let quantity = Number(changeNumber.textContent);
             quantity++;
             const cartProtuct = shopCart.find(item => item.id === product.id);
             if (cartProtuct) {
              cartProtuct.quantity = quantity;
              
             }
            changeNumber.textContent = quantity ;          
            updateCart();
          })
        minusBtn.addEventListener("click",function(event){
           event.stopPropagation();
           
           let quantity = Number(changeNumber.textContent);

           if (quantity>1) {
            quantity --;
               const cartProtuct = shopCart.find(item => item.id === product.id);
               if (cartProtuct) {
                cartProtuct.quantity = quantity
               }
            changeNumber.textContent = quantity ;
           }
           else{
            shopCart = shopCart.filter(item=>item.id !== product.id);
            updateCart();
            button.innerHTML = "";
            button.textContent = "+Add to card";
           }
        })

        
        }
       else{
        shopCart.push({
          ...product,
          quantity:1
        })
       }
         updateCart();
 })});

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

const cartContainer = document.querySelector(".main-shopping");
const subTotalPrice = document.querySelector(".text-foot-price");


function updateCart() {
  
   const myCartCount = document.getElementById("header-left-number")
   myCartCount.textContent =shopCart.length;
   textMainShopping.textContent = "";
      mainShoppingCart.style.border="none";
      cartContainer.innerHTML = "";
      let totalPrice = 0;
  shopCart.forEach((product) => {
    const  price= document.createElement("p")
    const div = document.createElement("div")
    const title = document.createElement("h3")
    div.classList.add("div-updateCart")
    price.textContent = ` $${product.price}`;
    title.textContent = product .description;
    div.append(title,price);
    cartContainer.append(div);


    totalPrice += Number(product.price * product.quantity )
   
  });
   subTotalPrice.textContent = `$${totalPrice}`
console.log(subTotalPrice.textContent)
console.log(subTotalPrice.parentElement);
;

}

shpoppingButton.addEventListener("click",function(){
     shopCart =[];
     cartContainer.innerHTML = "";
     
     subTotalPrice.textContent =`$${0}`
     pText.textContent = `shoppingCart (${0})`;
     footer.style.display = "block";
     
     mainShoppingCart .innerHTML =`
     <button class ="button-main-shop">\u{1F6D2}</button>
     <p class="text-main-shopping">!your cart is empty.Add something you love</p>
     `
     mainShoppingCart.style.border="1px solid rgb(233, 229, 229)";


     document.querySelectorAll(".text-card-price-button").forEach(function(button){
      button.textContent = "+Add to card"
     })
   })

  





