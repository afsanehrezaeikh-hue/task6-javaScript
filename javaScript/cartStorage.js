export function loadCart() {
  return JSON.parse(localStorage.getItem("shopCart")) || [];
}
export function updateCartStorage(cart) {
  localStorage.setItem("shopCart", JSON.stringify(cart));
}
