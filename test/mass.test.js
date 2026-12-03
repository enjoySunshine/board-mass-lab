const test = require("node:test");
const assert = require("node:assert/strict");
const { centerOfMass } = require("../index.js");
const { polygon, point, featureCollection } = require("@turf/helpers");

test("a board returns one point and keeps the written name", () => {
  const board = polygon([[[0, 0], [6, 0], [6, 2], [2, 2], [2, 5], [0, 5], [0, 0]]], { name: "panel" });
  const found = centerOfMass(board, { properties: { name: "mark" } });
  assert.equal(found.geometry.type, "Point");
  assert.equal(found.properties.name, "mark");
  assert.equal(board.properties.name, "panel");
  assert.equal(board.geometry.coordinates[0][0][0], 0);
  assert.ok(Number.isFinite(found.geometry.coordinates[0]));
  assert.ok(Number.isFinite(found.geometry.coordinates[1]));
});

test("a single pin stays on its own coordinates", () => {
  const pin = point([1, 2], { name: "old" });
  const found = centerOfMass(pin, { properties: { name: "new" } });
  assert.deepEqual(found.geometry.coordinates, [1, 2]);
  assert.equal(found.properties.name, "new");
  assert.equal(pin.properties.name, "old");
});

test("one more lamp inside the others leaves the point unchanged", () => {
  const four = featureCollection([
    point([0, 0]),
    point([4, 0]),
    point([4, 3]),
    point([0, 3])
  ]);
  const five = featureCollection([
    point([0, 0]),
    point([4, 0]),
    point([4, 3]),
    point([0, 3]),
    point([1, 1])
  ]);
  assert.deepEqual(centerOfMass(five).geometry.coordinates, centerOfMass(four).geometry.coordinates);
});
