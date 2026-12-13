// Vercel Serverless Function (무료) — 대한민국 외교부 국가·지역별 안전공지 실시간 조회
// 공공데이터포털(data.go.kr)에서 '외교부_국가·지역별 안전공지' 무료 활용신청 후
// Vercel 프로젝트 Settings -> Environment Variables 에 MOFA_API_KEY 를 추가하면 자동 활성화됩니다.

export default async function handler(req, res) {
  const iso = (req.query.iso || "").toUpperCase().replace(/[^A-Z]/g, "");
  const apiKey = process.env.MOFA_API_KEY;

  if (!apiKey) {
    return res.status(200).json({ ok: false, reason: "MOFA_API_KEY not configured yet" });
  }
  if (!iso || iso.length !== 2) {
    return res.status(400).json({ ok: false, reason: "Invalid ISO country code" });
  }

  try {
    const endpoint = `https://apis.data.go.kr/1262000/CountrySafetyService6/getCountrySafetyList6?serviceKey=${encodeURIComponent(apiKey)}&returnType=JSON&numOfRows=3&pageNo=1&cond[country_iso_alp2::EQ]=${iso}`;
    const r = await fetch(endpoint);
    if (!r.ok) return res.status(200).json({ ok: false, reason: "Upstream error" });
    const data = await r.json();
    const item = data && data.data && data.data[0];
    if (!item) return res.status(200).json({ ok: false, reason: "No recent notice" });

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json({
      ok: true,
      iso,
      latestTitle: item.title || "",
      writtenDate: item.wrt_dt || ""
    });
  } catch (err) {
    return res.status(200).json({ ok: false, reason: "Fetch failed" });
  }
}
