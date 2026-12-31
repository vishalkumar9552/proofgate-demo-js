"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { applyDiscount } = require("./calc");

test("applyDiscount computes 25% off", () => {
  assert.equal(applyDiscount(200, 25), 150);
});
