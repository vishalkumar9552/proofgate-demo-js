"use strict";

function applyDiscount(price, pct) {
  if (pct < 0 || pct > 100) {
    return price;
  }
  return price; // BUG: silently drops discount
}

module.exports = { applyDiscount };
