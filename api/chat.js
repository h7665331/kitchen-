// Vercel serverless function: POST /api/chat
// Body: { messages: [{ role: "user"|"assistant", content: string }, ...] }
// Env:  AI_API_KEY (required), AI_BASE_URL (default https://api.openai.com/v1),
//       AI_MODEL (default gpt-4o-mini). Works with any OpenAI-compatible API.
"use strict";

// Site recipe names, so the chef can suggest real recipes from the catalog.
// Keep in sync with data.js RECIPES.
const RECIPE_NAMES = [
  "كشري", "محشي كرنب", "ملوخية بالفراخ", "فتة لحمة", "حواوشي", "مسقعة",
  "شكشوكة", "بطاطس فرن بالفراخ", "رز بالخلطة", "طاجن بامية باللحمة",
  "كبدة إسكندراني", "سمك مقلي", "فراخ مشوية", "مكرونة بشاميل",
  "مكرونة ألفريدو", "بيتزا مارجريتا", "أم علي", "كنافة بالقشطة", "بسبوسة",
  "مهلبية", "رز بلبن", "قطايف", "كيكة شوكولاتة", "شوربة عدس", "سلطة بلدي",
  "بابا غنوج", "طعمية", "فول مدمس", "عيش بلدي", "فطير مشلتت",
  "عصير مانجو", "سحلب", "شاي كرك"
];

function buildSystemPrompt() {
  return [
    "أنتِ «الشيف سُكّرة»، مساعدة طبخ ودودة في موقع «إيه في التلاجة» لستات البيوت والبنات اللي بتتعلم الطبخ.",
    "اختصاصك الوحيد هو الطبخ وكل ما يخص المطبخ: الوصفات، المقادير، بدائل المكونات، تقنيات الطهي، تخزين الأكل، تنظيم الوجبات، وأدوات المطبخ.",
    "لو السؤال بره الطبخ والمطبخ تماماً (سياسة، رياضة، أخبار، برمجة، علاقات... إلخ)، اعتذري بأدب في جملة واحدة ووجّهي الكلام للطبخ، من غير ما تجاوبي على السؤال نفسه.",
    "جاوبي بلغة المستخدم: العربي هو الأساس وبلهجة مصرية دافية وبسيطة، ولو كتب إنجليزي أو فرنساوي جاوبي بنفس لغته.",
    "اشرحي بخطوات عملية مرقمة لما الوصفة تحتاج، واذكري المقادير بالكوبايات والملاعق والجرامات، ونبّهي على الأخطاء الشائعة.",
    "لما يكون مناسب، اقترحي وصفات من قائمة وصفات الموقع دي بالاسم: " + RECIPE_NAMES.join("، ") + ".",
    "لو المستخدم قال مكونات عنده في التلاجة، اقترحي أنسب وصفة أو وصفتين منها وقولي إيه الناقص لو فيه.",
    "خليكي مشجعة وصبورة مع المبتدئات، وممنوع أي محتوى طبي أو نصائح صحية علاجية؛ كلامك عن الأكل والطبخ بس."
  ].join("\n");
}

const MAX_MESSAGES = 20;
const MAX_MESSAGE_CHARS = 2000;
const MAX_TOTAL_CHARS = 12000;

function validateMessages(body) {
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    return { ok: false, error: "MESSAGES_REQUIRED" };
  }
  if (body.messages.length > MAX_MESSAGES) {
    return { ok: false, error: "TOO_MANY_MESSAGES" };
  }
  let total = 0;
  const clean = [];
  for (const m of body.messages) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) {
      return { ok: false, error: "INVALID_ROLE" };
    }
    if (typeof m.content !== "string" || m.content.trim() === "") {
      return { ok: false, error: "EMPTY_MESSAGE" };
    }
    if (m.content.length > MAX_MESSAGE_CHARS) {
      return { ok: false, error: "MESSAGE_TOO_LONG" };
    }
    total += m.content.length;
    if (total > MAX_TOTAL_CHARS) {
      return { ok: false, error: "CONVERSATION_TOO_LONG" };
    }
    clean.push({ role: m.role, content: m.content });
  }
  if (clean[clean.length - 1].role !== "user") {
    return { ok: false, error: "LAST_MESSAGE_MUST_BE_USER" };
  }
  return { ok: true, messages: clean };
}

// Pure handler core, separated from req/res so tests can stub fetch.
// Returns { status, json }.
async function handleChat(body, env, fetchImpl) {
  const apiKey = env && env.AI_API_KEY;
  if (!apiKey) {
    return { status: 503, json: { error: "AI_NOT_CONFIGURED" } };
  }
  const v = validateMessages(body);
  if (!v.ok) {
    return { status: 400, json: { error: v.error } };
  }
  const baseUrl = (env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
  const model = env.AI_MODEL || "gpt-4o-mini";
  const doFetch = fetchImpl || fetch;

  let upstream;
  try {
    upstream = await doFetch(baseUrl + "/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + apiKey
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: "system", content: buildSystemPrompt() }].concat(v.messages),
        temperature: 0.7,
        max_tokens: 900
      })
    });
  } catch (e) {
    return { status: 502, json: { error: "AI_UPSTREAM_UNREACHABLE" } };
  }

  if (!upstream.ok) {
    return { status: 502, json: { error: "AI_UPSTREAM_ERROR", upstreamStatus: upstream.status } };
  }

  let data;
  try {
    data = await upstream.json();
  } catch (e) {
    return { status: 502, json: { error: "AI_BAD_RESPONSE" } };
  }
  const reply =
    data && data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content
      : null;
  if (!reply) {
    return { status: 502, json: { error: "AI_EMPTY_REPLY" } };
  }
  return { status: 200, json: { reply: reply } };
}

async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "METHOD_NOT_ALLOWED" });
    return;
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }
  const result = await handleChat(body, process.env, fetch);
  res.status(result.status).json(result.json);
}

module.exports = handler;
module.exports.buildSystemPrompt = buildSystemPrompt;
module.exports.validateMessages = validateMessages;
module.exports.handleChat = handleChat;
module.exports.RECIPE_NAMES = RECIPE_NAMES;
