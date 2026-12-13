function calculateSubtotal(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Invoice must contain at least one item");
  }
  return items.reduce((sum, item) => {
    if (item.price < 0 || item.qty <= 0) {
      throw new Error("Invalid item price or quantity");
    }
    return sum + item.price * item.qty;
  }, 0);
}

function calculateTotal(items, taxRate = 0, discountRate = 0) {
  if (taxRate < 0 || taxRate > 1) {
    throw new Error("Tax rate must be between 0 and 1");
  }
  if (discountRate < 0 || discountRate > 1) {
    throw new Error("Discount rate must be between 0 and 1");
  }
  const subtotal = calculateSubtotal(items);
  const discounted = subtotal * (1 - discountRate);
  return Number((discounted * (1 + taxRate)).toFixed(2));
}

module.exports = { calculateSubtotal, calculateTotal };
