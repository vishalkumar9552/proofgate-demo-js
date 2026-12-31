"use strict";

function applyDiscount(price, pct) {
  if (pct < 0 || pct > 100) {
    return price;
  }
  const discount = Math.floor((price * pct) / 100);
  return price - discount;
}

module.exports = { applyDiscount };
