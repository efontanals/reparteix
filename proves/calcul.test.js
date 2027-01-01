const test = require("node:test");
const assert = require("node:assert/strict");
const { reparteix } = require("../web/calcul.js");

test("reparteix un import exacte", () => {
  assert.deepEqual(reparteix(30, 3).parts, [10, 10, 10]);
});

test("afegeix la propina abans de repartir", () => {
  const { total, parts } = reparteix(50, 2, 10);
  assert.equal(total, 55);
  assert.deepEqual(parts, [27.5, 27.5]);
});

test("rebutja dades impossibles", () => {
  assert.throws(() => reparteix(0, 2));
  assert.throws(() => reparteix(10, 0));
  assert.throws(() => reparteix(10, 2, -5));
});
test("no es perd cap cèntim", () => {
  assert.deepEqual(reparteix(10, 3).parts, [3.34, 3.33, 3.33]);
});
