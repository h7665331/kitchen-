"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const chat = require("../api/chat.js");

const OK_ENV = { AI_API_KEY: "test-key", AI_BASE_URL: "https://api.example.com/v1", AI_MODEL: "test-model" };

function stubFetchOk(captured) {
  return async (url, opts) => {
    captured.url = url;
    captured.opts = opts;
    return {
      ok: true,
      status: 200,
      json: async () => ({ choices: [{ message: { content: "اعملي شكشوكة! 🍳" } }] })
    };
  };
}

test("missing AI_API_KEY returns 503 AI_NOT_CONFIGURED", async () => {
  const res = await chat.handleChat(
    { messages: [{ role: "user", content: "عندي بيض" }] },
    {},
    async () => { throw new Error("fetch must not be called"); }
  );
  assert.equal(res.status, 503);
  assert.equal(res.json.error, "AI_NOT_CONFIGURED");
});

test("system prompt is cooking-only and lists site recipes", () => {
  const p = chat.buildSystemPrompt();
  assert.ok(p.includes("الشيف سُكّرة"));
  assert.ok(p.includes("اختصاصك الوحيد هو الطبخ"));
  assert.ok(p.includes("شكشوكة"));
  assert.ok(p.includes("كشري"));
  assert.equal(chat.RECIPE_NAMES.length, 33);
});

test("success path calls OpenAI-compatible endpoint and returns reply", async () => {
  const captured = {};
  const res = await chat.handleChat(
    { messages: [{ role: "user", content: "عندي بيض وطماطم وفلفل" }] },
    OK_ENV,
    stubFetchOk(captured)
  );
  assert.equal(res.status, 200);
  assert.equal(res.json.reply, "اعملي شكشوكة! 🍳");
  assert.equal(captured.url, "https://api.example.com/v1/chat/completions");
  assert.equal(captured.opts.headers.Authorization, "Bearer test-key");
  const body = JSON.parse(captured.opts.body);
  assert.equal(body.model, "test-model");
  assert.equal(body.messages[0].role, "system");
  assert.ok(body.messages[0].content.includes("الطبخ"));
  assert.equal(body.messages[1].content, "عندي بيض وطماطم وفلفل");
});

test("defaults: OpenAI base URL and gpt-4o-mini model", async () => {
  const captured = {};
  await chat.handleChat(
    { messages: [{ role: "user", content: "hi" }] },
    { AI_API_KEY: "k" },
    stubFetchOk(captured)
  );
  assert.equal(captured.url, "https://api.openai.com/v1/chat/completions");
  assert.equal(JSON.parse(captured.opts.body).model, "gpt-4o-mini");
});

test("validation rejects empty and oversized input", async () => {
  let res = await chat.handleChat({ messages: [] }, OK_ENV, stubFetchOk({}));
  assert.equal(res.status, 400);
  res = await chat.handleChat(
    { messages: [{ role: "user", content: "x".repeat(2001) }] },
    OK_ENV, stubFetchOk({})
  );
  assert.equal(res.status, 400);
  assert.equal(res.json.error, "MESSAGE_TOO_LONG");
  res = await chat.handleChat(
    { messages: [{ role: "system", content: "hack" }] },
    OK_ENV, stubFetchOk({})
  );
  assert.equal(res.status, 400);
  assert.equal(res.json.error, "INVALID_ROLE");
});

test("upstream failure maps to 502", async () => {
  const res = await chat.handleChat(
    { messages: [{ role: "user", content: "hi" }] },
    OK_ENV,
    async () => ({ ok: false, status: 500, json: async () => ({}) })
  );
  assert.equal(res.status, 502);
  assert.equal(res.json.error, "AI_UPSTREAM_ERROR");
});
