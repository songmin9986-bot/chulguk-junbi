// Vercel Serverless Function — 출국준비 AI 도우미 (방문자 키 입력 불필요)
// Vercel 프로젝트 Settings -> Environment Variables 에 GEMINI_API_KEY 를 추가하고 Redeploy 하면 자동 활성화됩니다.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, reason: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ ok: false, reason: "GEMINI_API_KEY not configured" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const question = String(body.question || "").trim().slice(0, 500);
    const country = String(body.country || "해외").trim().slice(0, 50);

    if (!question) {
      return res.status(400).json({ ok: false, reason: "Empty question" });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const promptText = `당신은 한국인 해외여행 전문 가이드 '출국준비 AI'입니다. 현재 사용자가 보고 있는 국가는 '${country}'입니다. 불필요한 인사 없이 핵심만 간결하고 실용적인 한국어로 답변하세요. 질문: ${question}`;

    const r = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }]
      })
    });

    if (!r.ok) {
      return res.status(200).json({ ok: false, reason: `Upstream HTTP ${r.status}` });
    }

    const data = await r.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!reply) {
      return res.status(200).json({ ok: false, reason: "Empty AI reply" });
    }

    return res.status(200).json({ ok: true, reply });
  } catch (err) {
    return res.status(200).json({ ok: false, reason: "Server error" });
  }
}
