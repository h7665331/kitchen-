// Fridge matching engine + servings scaler.
// Works in the browser (window.FridgeMatching) and in Node (module.exports),
// so the exact same logic powers the site and the tests.
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory();
  } else {
    root.FridgeMatching = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Ingredients that participate in fridge matching (have a fridge key).
  function keyedIngredients(recipe) {
    return (recipe.ingredients || []).filter(function (i) { return !!i.key; });
  }

  // Extra ingredients with no fridge key (e.g. cabbage for mahshi):
  // shown to the user but not counted in the match percentage.
  function extraIngredients(recipe) {
    return (recipe.ingredients || []).filter(function (i) { return !i.key; });
  }

  function matchRecipe(recipe, selectedSet) {
    var keyed = keyedIngredients(recipe);
    var have = keyed.filter(function (i) { return selectedSet.has(i.key); });
    var missing = keyed.filter(function (i) { return !selectedSet.has(i.key); });
    var pct = keyed.length ? Math.round((have.length / keyed.length) * 100) : 100;
    return {
      recipe: recipe,
      pct: pct,
      haveCount: have.length,
      totalKeyed: keyed.length,
      missing: missing,
      extras: extraIngredients(recipe),
      haveAll: missing.length === 0
    };
  }

  // Rank recipes: highest match % first, then fewest missing ingredients.
  function matchRecipes(recipes, selectedKeys) {
    var set = new Set(selectedKeys || []);
    return (recipes || [])
      .map(function (r) { return matchRecipe(r, set); })
      .sort(function (a, b) {
        return b.pct - a.pct || a.missing.length - b.missing.length;
      });
  }

  function scaleAmount(amount, baseServings, targetServings) {
    if (amount === null || amount === undefined) return null;
    if (!baseServings || baseServings <= 0) return amount;
    var v = (amount * targetServings) / baseServings;
    return Math.round(v * 100) / 100;
  }

  function scaleIngredients(ingredients, baseServings, targetServings) {
    return (ingredients || []).map(function (i) {
      var copy = {};
      for (var k in i) copy[k] = i[k];
      copy.amount = scaleAmount(i.amount, baseServings, targetServings);
      return copy;
    });
  }

  // Human-friendly amount: integers plain, fractions to 1 decimal,
  // common fractions shown as ¼ ½ ¾ when very close.
  function formatAmount(v) {
    if (v === null || v === undefined) return "";
    var whole = Math.floor(v);
    var frac = v - whole;
    var fracStr = "";
    if (Math.abs(frac - 0.25) < 0.03) fracStr = "¼";
    else if (Math.abs(frac - 0.5) < 0.03) fracStr = "½";
    else if (Math.abs(frac - 0.75) < 0.03) fracStr = "¾";
    else if (frac > 0.03) return String(Math.round(v * 10) / 10);
    if (fracStr) return (whole > 0 ? whole + " " : "") + fracStr;
    return String(whole);
  }

  return {
    keyedIngredients: keyedIngredients,
    extraIngredients: extraIngredients,
    matchRecipe: matchRecipe,
    matchRecipes: matchRecipes,
    scaleAmount: scaleAmount,
    scaleIngredients: scaleIngredients,
    formatAmount: formatAmount
  };
});
