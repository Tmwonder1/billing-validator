const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateSubtotal, calculateTotal } = require("./validator");

test("calculates subtotal for valid items", () => {
  const items = [
    { name: "Hosting", price: 50, qty: 2 },
    { name: "Domain", price: 15, qty: 1 }
  ];
  assert.equal(calculateSubtotal(items), 115);
});

test("calculates total with tax", () => {
  const items = [{ name: "Consulting", price: 200, qty: 1 }];
  assert.equal(calculateTotal(items, 0.08), 216);
});

test("rejects negative item price", () => {
  assert.throws(() => calculateSubtotal([{ name: "Bad", price: -10, qty: 1 }]));
});