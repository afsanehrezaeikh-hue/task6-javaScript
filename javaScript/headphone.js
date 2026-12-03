//////////////////SELECT ELEMENTS FOR PRODUCT IMAGE////////////////
const galleryButtons = document.querySelectorAll(".gallery-btn");
const mainImage = document.querySelector(".gallery-main img");
const zoomButton = document.getElementById("zoom-btn");
const tabButtons =document.querySelectorAll(".btn-tab ")
const tabContent = document.querySelectorAll(".content-main");


/////////CHANGE MAIN IMAGE ON GALLERY//////////////
galleryButtons.forEach((button)=>{
    button.addEventListener("click",function () {
        
     const clickedImage = button.querySelector("img");
     galleryButtons.forEach((btn)=>{
        btn.classList.remove("active")
     })
     button.classList.add("active");
     mainImage.src = clickedImage.src;
        
    })
})
///////////////////CLICK IN ZOOM IN /////////////////

let isZoom= false;
zoomButton.addEventListener("click",function(){
    
    if (isZoom===false) {
        mainImage.classList.add("add-zoom");
        isZoom = true;
    }
    else{
        mainImage.classList.remove("add-zoom");
        isZoom = false;
    }
})

////////////////HANDLE TAB BUTTON CLICKS////////////////////////
tabButtons.forEach((tab)=>{
tab.addEventListener("click",function(){
const targetId = tab.dataset.tab;
const targetContent = document.getElementById(targetId);

tabContent.forEach((content)=>{
    content.classList.add("display-none")
})
    targetContent.classList.remove("display-none");
    tabButtons.forEach((button)=>{
    button.classList.remove("active");
});
tab.classList.add("active");
})
})

