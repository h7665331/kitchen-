// إيه في التلاجة — app logic
(function () {
  "use strict";
  var D = window.FRIDGE_DATA;
  var M = window.FridgeMatching;

  var state = {
    lang: localStorage.getItem("fridge-lang") || "ar",
    dark: localStorage.getItem("fridge-dark") === "1",
    favorites: new Set(JSON.parse(localStorage.getItem("fridge-favs") || "[]")),
    selected: new Set(),
    category: "all",
    search: "",
    favOnly: false,
    haveAllOnly: false,
    chatHistory: []
  };

  function t() { return D.I18N[state.lang]; }
  function recipeName(r) { return state.lang === "ar" ? r.name_ar : r.name_en; }
  function recipeSteps(r) { return state.lang === "ar" ? r.steps_ar : r.steps_en; }
  function recipeTip(r) { return state.lang === "ar" ? r.tip_ar : r.tip_en; }
  function recipeSubs(r) { return state.lang === "ar" ? r.subs_ar : r.subs_en; }
  function ingName(i) { return state.lang === "ar" ? i.ar : i.en; }
  function fridgeIngName(key) {
    var found = D.INGREDIENTS.filter(function (x) { return x.key === key; })[0];
    return found ? found[state.lang] || found.en : key;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  // ---------- i18n ----------
  function applyI18n() {
    var strings = t();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = strings.dir;
    $all("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (strings[key]) el.textContent = strings[key];
    });
    $("#searchInput").placeholder = strings.searchPlaceholder;
    $("#chatInput").placeholder = strings.chatPlaceholder;
    $all(".lang-switch button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === state.lang);
    });
  }

  // ---------- Hero / marquee / counters ----------
  function initHero() {
    $("#heroImg").src = D.HERO_IMAGE;
    var names = D.RECIPES.map(function (r) { return "🍽️ " + recipeName(r); });
    var track = names.concat(names).map(function (n) { return "<span>" + esc(n) + "</span>"; }).join("");
    $("#marqueeTrack").innerHTML = track;
  }

  function initCounters() {
    $all(".counter").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1200, 1);
        el.textContent = Math.round(target * p);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function initReveal() {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.12 });
    $all(".reveal").forEach(function (el) { obs.observe(el); });
  }

  // ---------- Cards ----------
  function recipeCard(r, match) {
    var strings = t();
    var fav = state.favorites.has(r.id);
    var html = '<article class="card reveal visible" data-recipe="' + r.id + '">';
    html += '<div class="card-img-wrap"><img src="' + r.photo + '" alt="' + esc(recipeName(r)) + '" loading="lazy">';
    html += '<button class="fav-btn" data-fav="' + r.id + '" aria-label="favorite">' + (fav ? "❤️" : "🤍") + "</button></div>";
    html += '<div class="card-body"><h3>' + esc(recipeName(r)) + "</h3>";
    html += '<div class="meta">';
    if (match) html += '<span class="badge match-badge">' + match.pct + "% " + strings.matchLabel + "</span>";
    html += "<span>⏱️ " + (r.prep + r.cook) + " " + strings.minute + "</span>";
    html += "<span>👥 " + r.servings + " " + strings.servingsLabel + "</span>";
    html += '<span class="badge">' + strings[r.difficulty] + "</span></div>";
    if (match && match.missing.length) {
      html += '<p class="missing-line">' + strings.missingLabel + ": " +
        match.missing.map(function (i) { return esc(fridgeIngName(i.key)); }).join("، ") + "</p>";
    }
    if (match && match.extras.length) {
      html += '<p class="extras-line">' + strings.extrasLabel + ": " +
        match.extras.map(function (i) { return esc(ingName(i)); }).join("، ") + "</p>";
    }
    html += "</div></article>";
    return html;
  }

  function bindCards(container) {
    container.querySelectorAll("[data-recipe]").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-fav]")) return;
        openRecipe(card.getAttribute("data-recipe"));
      });
    });
    container.querySelectorAll("[data-fav]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleFavorite(btn.getAttribute("data-fav"));
      });
    });
  }

  function toggleFavorite(id) {
    if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
    localStorage.setItem("fridge-favs", JSON.stringify(Array.from(state.favorites)));
    renderRecipes();
    renderFridgeResults();
  }

  // ---------- Lessons ----------
  function renderLessons() {
    $("#lessonsGrid").innerHTML = D.LESSONS.map(function (l) {
      var title = state.lang === "ar" ? l.title_ar : l.title_en;
      var intro = state.lang === "ar" ? l.intro_ar : l.intro_en;
      return '<article class="card lesson-card reveal" data-lesson="' + l.id + '">' +
        '<div class="emoji">' + l.emoji + "</div><h3>" + esc(title) + "</h3><p>" + esc(intro) + "</p></article>";
    }).join("");
    $all("[data-lesson]").forEach(function (card) {
      card.addEventListener("click", function () { openLesson(card.getAttribute("data-lesson")); });
    });
    initReveal();
  }

  function openLesson(id) {
    var l = D.LESSONS.filter(function (x) { return x.id === id; })[0];
    if (!l) return;
    var title = state.lang === "ar" ? l.title_ar : l.title_en;
    var intro = state.lang === "ar" ? l.intro_ar : l.intro_en;
    var steps = state.lang === "ar" ? l.steps_ar : l.steps_en;
    $("#lessonModalBody").innerHTML =
      "<h2>" + l.emoji + " " + esc(title) + "</h2><p>" + esc(intro) + "</p>" +
      '<ol class="steps-list">' + steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>";
    $("#lessonModal").hidden = false;
  }

  // ---------- Recipes ----------
  function renderCategories() {
    $("#categoryChips").innerHTML = D.CATEGORIES.map(function (c) {
      return '<button class="chip' + (state.category === c.id ? " active" : "") + '" data-cat="' + c.id + '">' +
        esc(c[state.lang] || c.en) + "</button>";
    }).join("");
    $all("[data-cat]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.category = chip.getAttribute("data-cat");
        renderCategories();
        renderRecipes();
      });
    });
  }

  function renderRecipes() {
    var q = state.search.trim().toLowerCase();
    var list = D.RECIPES.filter(function (r) {
      if (state.category !== "all" && r.category !== state.category) return false;
      if (state.favOnly && !state.favorites.has(r.id)) return false;
      if (q && r.name_ar.toLowerCase().indexOf(q) === -1 && r.name_en.toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    $("#recipesGrid").innerHTML = list.map(function (r) { return recipeCard(r, null); }).join("");
    bindCards($("#recipesGrid"));
  }

  var modalServings = 4;
  var modalRecipe = null;

  function openRecipe(id) {
    var r = D.RECIPES.filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    modalRecipe = r;
    modalServings = r.servings;
    renderRecipeModal();
    $("#recipeModal").hidden = false;
  }

  function renderRecipeModal() {
    var r = modalRecipe;
    var strings = t();
    var scaled = M.scaleIngredients(r.ingredients, r.servings, modalServings);
    var html = '<img class="hero-modal" src="' + r.photo + '" alt="' + esc(recipeName(r)) + '">';
    html += "<h2>" + esc(recipeName(r)) + "</h2>";
    html += '<div class="meta">' +
      '<span class="badge">⏱️ ' + strings.prepLabel + ": " + r.prep + " " + strings.minute + "</span>" +
      '<span class="badge">🔥 ' + strings.cookLabel + ": " + r.cook + " " + strings.minute + "</span>" +
      '<span class="badge">' + strings.difficultyLabel + ": " + strings[r.difficulty] + "</span></div>";
    html += '<div class="servings-row"><span>' + strings.servingsAdjust + ':</span>' +
      '<button id="srvMinus" aria-label="-">−</button><span id="srvVal">' + modalServings + '</span>' +
      '<button id="srvPlus" aria-label="+">+</button></div>';
    html += "<h3>" + strings.ingredientsLabel + '</h3><ul class="ing-list">';
    scaled.forEach(function (i) {
      var amt = i.amount === null ? strings.units.taste : M.formatAmount(i.amount) + " " + strings.units[i.unit];
      html += "<li><span>" + esc(ingName(i)) + "</span><strong>" + esc(amt) + "</strong></li>";
    });
    html += "</ul><h3>" + strings.stepsLabel + '</h3><ol class="steps-list">';
    recipeSteps(r).forEach(function (s) { html += "<li>" + esc(s) + "</li>"; });
    html += "</ol>";
    html += '<div class="callout"><strong>⭐ ' + strings.tipLabel + ":</strong> " + esc(recipeTip(r)) + "</div>";
    html += '<div class="callout"><strong>🔄 ' + strings.subsLabel + ":</strong> " + esc(recipeSubs(r)) + "</div>";
    $("#recipeModalBody").innerHTML = html;
    $("#srvMinus").addEventListener("click", function () {
      if (modalServings > 1) { modalServings--; renderRecipeModal(); }
    });
    $("#srvPlus").addEventListener("click", function () {
      if (modalServings < 50) { modalServings++; renderRecipeModal(); }
    });
  }

  // ---------- Fridge ----------
  function renderFridge() {
    $("#fridgeGroups").innerHTML = D.INGREDIENT_GROUPS.map(function (g) {
      var chips = D.INGREDIENTS.filter(function (i) { return i.group === g.id; }).map(function (i) {
        return '<button class="ing-chip' + (state.selected.has(i.key) ? " selected" : "") +
          '" data-ing="' + i.key + '">' + i.emoji + " " + esc(i[state.lang] || i.en) + "</button>";
      }).join("");
      return '<div class="fridge-group reveal"><h3>' + esc(g[state.lang] || g.en) + "</h3>" + chips + "</div>";
    }).join("");
    $all("[data-ing]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var key = chip.getAttribute("data-ing");
        if (state.selected.has(key)) state.selected.delete(key); else state.selected.add(key);
        chip.classList.toggle("selected");
        renderFridgeResults();
      });
    });
    initReveal();
  }

  function renderFridgeResults() {
    var hasSelection = state.selected.size > 0;
    $("#fridgeEmpty").style.display = hasSelection ? "none" : "block";
    if (!hasSelection) { $("#fridgeResults").innerHTML = ""; return; }
    var results = M.matchRecipes(D.RECIPES, Array.from(state.selected))
      .filter(function (m) { return m.pct > 0; });
    if (state.haveAllOnly) results = results.filter(function (m) { return m.haveAll; });
    $("#fridgeResults").innerHTML = results.map(function (m) { return recipeCard(m.recipe, m); }).join("");
    bindCards($("#fridgeResults"));
  }

  // ---------- Tools ----------
  var CONVERSIONS = { // grams per cup
    flour: 125, sugar: 200, rice: 185, butter: 227, cocoa: 100, milk: 240
  };

  function renderConverter() {
    var strings = t();
    $("#convItem").innerHTML = Object.keys(CONVERSIONS).map(function (k) {
      return '<option value="' + k + '">' + esc(strings.converterItems[k]) + "</option>";
    }).join("");
    updateConverter();
  }

  function updateConverter() {
    var strings = t();
    var item = $("#convItem").value;
    var amount = parseFloat($("#convAmount").value) || 0;
    var from = $("#convFrom").value;
    var gPerCup = CONVERSIONS[item];
    var grams;
    if (from === "g") grams = amount;
    else if (from === "cup") grams = amount * gPerCup;
    else if (from === "tbsp") grams = amount * (gPerCup / 16);
    else grams = amount * (gPerCup / 48);
    var cups = grams / gPerCup;
    var tbsp = cups * 16;
    var tsp = cups * 48;
    function fmt(v) { return M.formatAmount(Math.round(v * 100) / 100); }
    $("#convResult").innerHTML =
      "⚖️ " + fmt(grams) + " " + strings.gram + "<br>" +
      "🥛 " + fmt(cups) + " " + strings.cup + "<br>" +
      "🥄 " + fmt(tbsp) + " " + strings.tbsp + "<br>" +
      "🥄 " + fmt(tsp) + " " + strings.tsp;
  }

  var timer = { remaining: 0, interval: null, running: false };

  function fmtTime(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function beep() {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.35, 0.7].forEach(function (delay) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = 880;
        var start = ctx.currentTime + delay;
        gain.gain.setValueAtTime(0.25, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
        osc.start(start); osc.stop(start + 0.3);
      });
    } catch (e) { /* audio unavailable */ }
  }

  function initTimer() {
    function show() { $("#timerDisplay").textContent = fmtTime(timer.remaining); }
    $("#timerStart").addEventListener("click", function () {
      if (!timer.running) {
        if (timer.remaining <= 0) {
          timer.remaining = (parseInt($("#timerMin").value, 10) || 0) * 60 + (parseInt($("#timerSec").value, 10) || 0);
        }
        if (timer.remaining <= 0) return;
        timer.running = true;
        timer.interval = setInterval(function () {
          timer.remaining--;
          show();
          if (timer.remaining <= 0) {
            clearInterval(timer.interval);
            timer.running = false;
            beep();
            $("#timerDisplay").textContent = t().timerDone;
          }
        }, 1000);
      }
    });
    $("#timerPause").addEventListener("click", function () {
      clearInterval(timer.interval);
      timer.running = false;
    });
    $("#timerReset").addEventListener("click", function () {
      clearInterval(timer.interval);
      timer.running = false;
      timer.remaining = 0;
      show();
    });
    show();
  }

  function renderTip() {
    var now = new Date();
    var dayIndex = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    var tip = D.TIPS[dayIndex % D.TIPS.length];
    $("#dailyTip").textContent = state.lang === "ar" ? tip.ar : tip.en;
  }

  // ---------- Chat ----------
  function addMsg(text, cls) {
    var div = document.createElement("div");
    div.className = "msg " + cls;
    div.textContent = text;
    $("#chatMsgs").appendChild(div);
    $("#chatMsgs").scrollTop = $("#chatMsgs").scrollHeight;
    return div;
  }

  function renderChat() {
    var strings = t();
    $("#chatMsgs").innerHTML = "";
    addMsg(strings.chatWelcome, "bot");
    state.chatHistory.forEach(function (m) {
      addMsg(m.content, m.role === "user" ? "user" : "bot");
    });
    $("#chatQuick").innerHTML = ["quick1", "quick2", "quick3", "quick4"].map(function (k) {
      return '<button class="quick-chip" data-quick="' + k + '">' + esc(strings[k]) + "</button>";
    }).join("");
    $all("[data-quick]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        sendChat(t()[chip.getAttribute("data-quick")]);
      });
    });
  }

  function sendChat(text) {
    var strings = t();
    var clean = (text || "").trim();
    if (!clean) return;
    $("#chatInput").value = "";
    state.chatHistory.push({ role: "user", content: clean });
    addMsg(clean, "user");
    var typing = addMsg("", "bot");
    typing.innerHTML = '<span class="typing"><span></span><span></span><span></span></span>';
    var payload = { messages: state.chatHistory.slice(-20) };
    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().then(function (data) { return { status: res.status, data: data }; });
    }).then(function (result) {
      typing.remove();
      if (result.status === 503 && result.data && result.data.error === "AI_NOT_CONFIGURED") {
        addMsg(strings.chatNotConfigured, "system-note");
        state.chatHistory.pop();
        return;
      }
      if (result.status !== 200 || !result.data || !result.data.reply) {
        addMsg(strings.chatError, "system-note");
        state.chatHistory.pop();
        return;
      }
      state.chatHistory.push({ role: "assistant", content: result.data.reply });
      addMsg(result.data.reply, "bot");
    }).catch(function () {
      typing.remove();
      addMsg(strings.chatNotConfigured, "system-note");
      state.chatHistory.pop();
    });
  }

  // ---------- Wiring ----------
  function renderAll() {
    applyI18n();
    initHero();
    renderLessons();
    renderCategories();
    renderRecipes();
    renderFridge();
    renderFridgeResults();
    renderConverter();
    renderTip();
    renderChat();
    initReveal();
  }

  function init() {
    document.body.classList.toggle("dark", state.dark);
    $("#darkToggle").textContent = state.dark ? "☀️" : "🌙";

    $all(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        state.lang = b.getAttribute("data-lang");
        localStorage.setItem("fridge-lang", state.lang);
        renderAll();
      });
    });
    $("#darkToggle").addEventListener("click", function () {
      state.dark = !state.dark;
      localStorage.setItem("fridge-dark", state.dark ? "1" : "0");
      document.body.classList.toggle("dark", state.dark);
      $("#darkToggle").textContent = state.dark ? "☀️" : "🌙";
    });

    $("#searchInput").addEventListener("input", function (e) {
      state.search = e.target.value;
      renderRecipes();
    });
    $("#favOnly").addEventListener("change", function (e) {
      state.favOnly = e.target.checked;
      renderRecipes();
    });
    $("#haveAllToggle").addEventListener("change", function (e) {
      state.haveAllOnly = e.target.checked;
      renderFridgeResults();
    });
    $("#clearSelection").addEventListener("click", function () {
      state.selected.clear();
      renderFridge();
      renderFridgeResults();
    });

    ["convItem", "convAmount", "convFrom"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", updateConverter);
      document.getElementById(id).addEventListener("change", updateConverter);
    });

    $all("[data-close]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        btn.closest(".modal-overlay").hidden = true;
      });
    });
    $all(".modal-overlay").forEach(function (ov) {
      ov.addEventListener("click", function (e) {
        if (e.target === ov) ov.hidden = true;
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        $all(".modal-overlay").forEach(function (ov) { ov.hidden = true; });
        $("#chatPanel").hidden = true;
      }
    });

    $("#chatFab").addEventListener("click", function () {
      var panel = $("#chatPanel");
      panel.hidden = !panel.hidden;
      if (!panel.hidden) $("#chatInput").focus();
    });
    $("#chatClose").addEventListener("click", function () { $("#chatPanel").hidden = true; });
    $("#chatForm").addEventListener("submit", function (e) {
      e.preventDefault();
      sendChat($("#chatInput").value);
    });

    renderAll();
    initCounters();
    initTimer();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
