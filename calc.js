"use strict";

function applyDiscount(price, pct) {
  if (pct < 0 || pct > 100) {
    return price;
  }
  return price - Math.floor((price * pct) / 100);
}

module.exports = { applyDiscount };
