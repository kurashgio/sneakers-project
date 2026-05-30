const plus = document.querySelector(".plus");
const minus = document.querySelector(".minus");
const count = document.querySelector(".count");

const addToCart = document.querySelector(".add-to-cart");

const cartIcon = document.querySelector(".icon-cart");
const cartBox  = document.querySelector(".cart-box");
const cartInside = document.querySelector(".cart-inside");

let quantity = 0;
let cart = 0;

plus.addEventListener("click", () => {
  quantity++;
  count.textContent = quantity;
});

minus.addEventListener("click", () => {
  if (quantity > 0) {
    quantity--;
    count.textContent = quantity;
  }
});

addToCart.addEventListener("click", () => {
  cart += quantity;
  if(cart===0) {
    cartInside.textContent = "Your cart is empty";
  }
  else{
    let totalPrice = 125 * cart;

    cartInside.innerHTML = `
    <div class="cart-item">
      <img src="assets/image-product-1-thumbnail.jpg" alt="img" class="small-cart-img">
    <div class="cart-item-details">   
      <p class="cart-item-title">Fall Limited Edition Sneakers</p>
      <p class="cart-item-price">
        $125.00 x ${cart} <span class="cart-total">$${totalPrice}</span></p>
    </div>
      <img src="assets/icon-delete.svg" alt="delete" class="delete-icon">
    </div>
    <button class="checkout-btn">Checkout</button>
  `;

  const cartDelete = document.querySelector(".delete-icon");

  cartDelete.addEventListener("click", () => {
    cart = 0
    cartInside.innerHTML = "Your cart is empty.";
  });

 }
quantity = 0;
count.textContent= quantity;
});

cartIcon.addEventListener("click", () => {
  if(cartBox.style.display === "block"){
    cartBox.style.display = "none";
  }
  else{
    cartBox.style.display = "block";
  }
});

/**/

const category = document.querySelectorAll(".category");

category.forEach(item => {
  item.addEventListener("click", () => {
    category.forEach(nav => {
      nav.classList.remove("active");
    });
    item.classList.add("active");
  });
});

/**/ 

const mainImage = document.querySelector(".product-img");

const pic1 = document.querySelector(".pic1");
const pic2 = document.querySelector(".pic2");
const pic3 = document.querySelector(".pic3");
const pic4 = document.querySelector(".pic4");

pic1.addEventListener("click", () => {
  mainImage.src = "assets/image-product-1.jpg";
  currentImage = 1;
});

pic2.addEventListener("click", () => {
  mainImage.src = "assets/image-product-2.jpg";
  currentImage = 2;
});

pic3.addEventListener("click", () => {
  mainImage.src = "assets/image-product-3.jpg";
  currentImage = 3;
});

pic4.addEventListener("click", () => {
  mainImage.src = "assets/image-product-4.jpg";
  currentImage = 4;
});

/**/

const popup = document.querySelector(".popup");
const popupImg = document.querySelector(".popup-img");
const closeBtn = document.querySelector(".close-btn");

mainImage.addEventListener("click", () => {
  popup.style.display = "flex";
  popupImg.src = mainImage.src;
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});


const popupPic1 = document.querySelector(".popup-pic1");
const popupPic2 = document.querySelector(".popup-pic2");
const popupPic3 = document.querySelector(".popup-pic3");
const popupPic4 = document.querySelector(".popup-pic4");

const leftBtn = document.querySelector(".left-btn");
const rightBtn = document.querySelector(".right-btn");

let currentImage = 1;

popupPic1. addEventListener("click", () => {
  popupImg.src = "assets/image-product-1.jpg";
  currentImage = 1;
});

popupPic2.addEventListener("click", () => {
  popupImg.src = "assets/image-product-2.jpg";
  currentImage = 2;
})

popupPic3.addEventListener("click", () => {
  popupImg.src = "assets/image-product-3.jpg";
  currentImage = 3;
})

popupPic4.addEventListener("click", () => {
  popupImg.src = "assets/image-product-4.jpg";
  currentImage = 4;
})

rightBtn.addEventListener("click", () => {
  currentImage++;
  if(currentImage >4) {
    currentImage = 1;
  }
  popupImg.src = `assets/image-product-${currentImage}.jpg`;
});

leftBtn.addEventListener("click", () => {
  currentImage--;
  if(currentImage < 1) {
    currentImage = 4;
  }
  popupImg.src = `assets/image-product-${currentImage}.jpg`;
});

/* */

const iconMenu = document.querySelector(".icon-menu");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileClose = document.querySelector(".mobile-close");

const overlay = document.querySelector(".overlay");

iconMenu.addEventListener("click", () => {
  mobileMenu.style.display = "flex";
  overlay.style.display = "block";
});

mobileClose.addEventListener("click", () => {
  mobileMenu.style.display = "none";
  overlay.style.display = "none";
});

overlay.addEventListener("click", () => {
  mobileMenu.style.display = "none";
  overlay.style.display = "none";
});

console.log(iconMenu)

/**/ 
const leftArrow = document.querySelector(".left-arrow");
const rightArrow = document.querySelector(".right-arrow");

rightArrow.addEventListener("click", () => {
  currentImage++;
  if(currentImage > 4) {
    currentImage = 1;
  }
  mainImage.src = `assets/image-product-${currentImage}.jpg`;
});

leftArrow.addEventListener("click", () => {
  currentImage--;
  if(currentImage < 1) {
    currentImage = 4;
  }
  mainImage.src = `assets/image-product-${currentImage}.jpg`;
});



