const cartData = document.getElementById("cart-data");
const cartId = cartData.getAttribute("data-cart-id");

document.addEventListener("click", async (e) => {

  // Agregar al carrito
  if (e.target.classList.contains("purchase-button")) {
    e.preventDefault();
    const productEl = e.target.closest("[data-product-id]");
    const productId = productEl.dataset.productId;
    const quantityInput = productEl.querySelector('input[type="number"]');
    const quantity = quantityInput ? quantityInput.value : 1;

    const response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ quantity }),
    });
    const data = await response.json();
    if (response.ok) {
      alert("Producto añadido al carrito ✓");
    } else {
      alert("Error al agregar el producto");
      console.error(data);
    }
  }

  // Finalizar compra
  if (e.target.classList.contains("finalizar-compra-button")) {
    e.preventDefault();
    window.location.replace(`/carts/${cartId}`);
  }

});

// Logout
const logoutButton = document.getElementById("logout-button");
logoutButton?.addEventListener("click", async (e) => {
  e.preventDefault();
  const response = await fetch("/api/sessions/logout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    }
  });
  if (response.ok) {
    window.location.replace('/');
  } else {
    alert("Error al cerrar sesión");
  }
});