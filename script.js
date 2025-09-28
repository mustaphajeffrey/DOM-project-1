// Get all product cards
const cards = document.querySelectorAll(".card");

// Function to update the total price
function updateTotal() {
  let total = 0;
  document.querySelectorAll(".card").forEach((c) => {
    const q = parseInt(c.querySelector(".quantity").textContent);
    const price = parseFloat(c.querySelector(".unit-price").textContent);
    total += q * price;
  });
  document.querySelector(".total").textContent = total + " $";
}

// Loop through each card
cards.forEach((card) => {
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const quantitySpan = card.querySelector(".quantity");
  const deleteBtn = card.querySelector(".fa-trash-alt");
  const heartBtn = card.querySelector(".fa-heart");

  // Increase quantity
  plusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantitySpan.textContent);
    quantity++;
    quantitySpan.textContent = quantity;
    updateTotal();
  });

  // Decrease quantity (not below 0)
  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
      updateTotal();
    }
  });

  // Delete item (remove the card)
  deleteBtn.addEventListener("click", () => {
    card.remove();
    updateTotal();
  });

  // Like item (toggle heart color)
  heartBtn.addEventListener("click", () => {
    heartBtn.classList.toggle("liked");
  });
});

// Call once to set initial total
updateTotal();
