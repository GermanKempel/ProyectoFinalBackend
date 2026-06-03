const cartId = window.location.pathname.split("/")[2];
const modal = document.getElementById("payment-modal");
const confirmBtn = document.getElementById("confirm-payment");
const cancelBtn = document.getElementById("cancel-payment");
const modalTotal = document.getElementById("modal-total");
let selectedMethod = null;

function recalcTotal() {
  let total = 0;
  document.querySelectorAll(".product").forEach((row) => {
    const price = parseFloat(row.dataset.price);
    const qty = parseInt(row.querySelector(".qty-value").textContent);
    row.querySelector(".subtotal").textContent = `$${(price * qty).toFixed(2)}`;
    total += price * qty;
  });
  const totalEl = document.getElementById("total-price");
  if (totalEl) totalEl.textContent = total.toFixed(2);
  return total;
}

recalcTotal();

function openModal() {
  selectedMethod = null;
  confirmBtn.disabled = true;
  document.querySelectorAll(".payment-option").forEach((btn) => btn.classList.remove("border-primary", "bg-orange-50"));
  modalTotal.textContent = document.getElementById("total-price").textContent;
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

document.addEventListener("click", async (e) => {

  // Abrir modal de pago
  if (e.target.id === "buy" || e.target.closest("#buy")) {
    e.preventDefault();
    openModal();
    return;
  }

  // Seleccionar medio de pago
  if (e.target.closest(".payment-option")) {
    const btn = e.target.closest(".payment-option");
    document.querySelectorAll(".payment-option").forEach((b) => b.classList.remove("border-primary", "bg-orange-50"));
    btn.classList.add("border-primary", "bg-orange-50");
    selectedMethod = btn.dataset.method;
    confirmBtn.disabled = false;
    return;
  }

  // Confirmar pago
  if (e.target.id === "confirm-payment") {
    e.preventDefault();
    confirmBtn.disabled = true;
    confirmBtn.textContent = "Procesando...";

    const response = await fetch(`/api/carts/${cartId}/purchase`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentMethod: selectedMethod }),
    });

    const data = await response.json();

    if (response.ok) {
      await fetch(`/api/sessions/send-mail-ticket`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticket: data.ticket }),
      });
      closeModal();
      alert("Compra confirmada. Te enviamos el ticket por mail.");
      window.location.replace("/products");
    } else {
      confirmBtn.disabled = false;
      confirmBtn.textContent = "Confirmar pago →";
      alert("Error al procesar la compra");
    }
    return;
  }

  // Cancelar modal
  if (e.target.id === "cancel-payment" || e.target.id === "modal-backdrop") {
    closeModal();
    return;
  }

  // Eliminar producto
  if (e.target.classList.contains("delete-btn")) {
    e.preventDefault();
    const row = e.target.closest(".product");
    const productId = row.dataset.productId;

    const response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (response.ok) {
      window.location.reload();
    } else {
      alert("Error al eliminar el producto");
    }
    return;
  }

  // Disminuir cantidad
  if (e.target.classList.contains("qty-minus")) {
    const row = e.target.closest(".product");
    const qtyEl = row.querySelector(".qty-value");
    const current = parseInt(qtyEl.textContent);
    if (current <= 1) return;
    await updateQuantity(row, qtyEl, current - 1);
    return;
  }

  // Aumentar cantidad
  if (e.target.classList.contains("qty-plus")) {
    const row = e.target.closest(".product");
    const qtyEl = row.querySelector(".qty-value");
    await updateQuantity(row, qtyEl, parseInt(qtyEl.textContent) + 1);
    return;
  }
});

async function updateQuantity(row, qtyEl, newQty) {
  const productId = row.dataset.productId;

  const response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity: newQty }),
  });

  if (response.ok) {
    qtyEl.textContent = newQty;
    recalcTotal();
  } else {
    alert("Error al actualizar la cantidad");
  }
}
