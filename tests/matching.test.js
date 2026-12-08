"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const M = require("../lib/matching.js");
const D = require("../data.js");

test("data integrity: 33 recipes, 33 fridge ingredients, 8 lessons", () => {
  assert.equal(D.RECIPES.length, 33);
  assert.equal(D.INGREDIENTS.length, 33);
  assert.equal(D.LESSONS.length, 8);
  const keys = new Set(D.INGREDIENTS.map((i) => i.key));
  assert.equal(keys.size, 33);
  for (const r of D.RECIPES) {
    assert.ok(r.name_ar && r.name_en, r.id + " names");
    assert.ok(r.photo.startsWith("https://images.unsplash.com/"), r.id + " photo");
    assert.ok(r.steps_ar.length >= 4, r.id + " steps_ar");
    assert.ok(r.steps_en.length >= 4, r.id + " steps_en");
    assert.ok(r.ingredients.length >= 3, r.id + " ingredients");
    for (const i of r.ingredients) {
      if (i.key) assert.ok(keys.has(i.key), r.id + " key " + i.key);
    }
  }
});

test("matchRecipes ranks shakshuka first for tomato+egg+bellpepper", () => {
  const results = M.matchRecipes(D.RECIPES, ["tomato", "egg", "bellpepper"]);
  assert.equal(results[0].recipe.id, "shakshuka");
  // shakshuka keyed ingredients: egg, tomato, onion, bellpepper, garlic, oil, spices = 7; have 3
  assert.equal(results[0].pct, Math.round((3 / 7) * 100));
  const missingKeys = results[0].missing.map((i) => i.key).sort();
  assert.deepEqual(missingKeys, ["garlic", "oil", "onion", "spices"]);
});

test("haveAll true when every keyed ingredient is selected", () => {
  const shakshuka = D.RECIPES.find((r) => r.id === "shakshuka");
  const allKeys = M.keyedIngredients(shakshuka).map((i) => i.key);
  const m = M.matchRecipe(shakshuka, new Set(allKeys));
  assert.equal(m.pct, 100);
  assert.equal(m.haveAll, true);
  assert.equal(m.missing.length, 0);
});

test("extras (keyless ingredients) are reported but not counted", () => {
  const mahshi = D.RECIPES.find((r) => r.id === "mahshi");
  const allKeys = M.keyedIngredients(mahshi).map((i) => i.key);
  const m = M.matchRecipe(mahshi, new Set(allKeys));
  assert.equal(m.haveAll, true);
  assert.ok(m.extras.length >= 2); // cabbage + herbs
});

test("empty selection gives 0% everywhere", () => {
  const results = M.matchRecipes(D.RECIPES, []);
  assert.ok(results.every((m) => m.pct === 0));
});

test("scaleAmount scales and rounds", () => {
  assert.equal(M.scaleAmount(2, 4, 8), 4);
  assert.equal(M.scaleAmount(0.5, 4, 6), 0.75);
  assert.equal(M.scaleAmount(null, 4, 8), null);
  assert.equal(M.scaleAmount(3, 0, 8), 3);
});

test("scaleIngredients doubles amounts for double servings, keeps nulls", () => {
  const koshari = D.RECIPES.find((r) => r.id === "koshari");
  const doubled = M.scaleIngredients(koshari.ingredients, koshari.servings, koshari.servings * 2);
  const rice = doubled.find((i) => i.key === "rice");
  assert.equal(rice.amount, 4);
  const spices = doubled.find((i) => i.unit === "taste");
  assert.equal(spices.amount, null);
});

test("formatAmount renders fractions nicely", () => {
  assert.equal(M.formatAmount(2), "2");
  assert.equal(M.formatAmount(0.5), "½");
  assert.equal(M.formatAmount(1.25), "1 ¼");
  assert.equal(M.formatAmount(0.75), "¾");
  assert.equal(M.formatAmount(1.3), "1.3");
  assert.equal(M.formatAmount(null), "");
});
