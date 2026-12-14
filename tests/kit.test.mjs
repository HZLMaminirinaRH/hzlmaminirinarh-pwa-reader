import test from "node:test";
import assert from "node:assert/strict";
import * as kit from "../src/index.js";

test("exports all 4 modules", () => {
  assert.equal(typeof kit.initTts, "function");
  assert.equal(typeof kit.initPinchZoom, "function");
  assert.equal(typeof kit.initFavorites, "function");
  assert.equal(typeof kit.createHybridSw, "function");
});

test("initTts returns null safely when elements are missing", () => {
  assert.equal(kit.initTts({}), null);
});
