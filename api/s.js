// =====================================================================
//  /api/s — mở LINK NGẮN của thiệp: www.thiepwedding.com/hung-hien-7k2p
//  vercel.json chuyển mọi đường dẫn dạng "chu-cai-so" về đây. Hàm tra tên
//  ngắn trong Supabase rồi chuyển khách sang link đầy đủ (kèm tên + ngày để
//  bìa thiệp hiện ngay). Tham số thêm như ?khach=... được giữ nguyên.
// =====================================================================

const SUPABASE_URL = "https://tqeezlymdpbsxhfgvhih.supabase.co";
const SUPABASE_KEY = "sb_publishable_xMQQTctDJjpMao0TPs9zNA_w6RfkJgt";   // khóa công khai

const shortPair = (n) => { const s = String(n || "").trim().split(/\s+/); return s.length >= 2 ? s.slice(-2).join(" ") : String(n || ""); };

function go(res, url, cache) {
  res.statusCode = 302;
  res.setHeader("Location", url);
  res.setHeader("Cache-Control", cache ? "public, max-age=0, s-maxage=120, stale-while-revalidate=600" : "no-store");
  res.end();
}

module.exports = async function handler(req, res) {
  const q = req.query || {};
  const slug = String(q.slug || "").toLowerCase().trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(slug) || slug.length > 60) return go(res, "/", false);

  let data = null;
  try {
    const r = await fetch(SUPABASE_URL + "/rest/v1/rpc/get_card_by_slug", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_slug: slug })
    });
    if (r.ok) data = await r.json();
  } catch (_) { data = null; }

  if (!data || !data.id) return go(res, "/", false);   // không có / đã hết hạn → về trang chủ

  const p = data.payload || {};
  const u = new URLSearchParams({ view: "1", id: data.id });
  if (p.templateId) u.set("mau", p.templateId);
  if (p.musicId) u.set("nhac", p.musicId);
  if (p.openSfxId) u.set("amthanh", p.openSfxId);
  const cr = shortPair(p.groom), cd = shortPair(p.bride);
  if (cr) u.set("cr", cr);
  if (cd) u.set("cd", cd);
  if (p.date) u.set("ngay", p.date);
  if (p.coverNote) u.set("loi", String(p.coverNote).trim());
  // Giữ tham số người gửi thêm vào (vd. ?khach=Anh Ba)
  for (const k of Object.keys(q)) if (k !== "slug" && !u.has(k)) u.set(k, String(q[k]));
  go(res, "/thiep-1.html?" + u.toString(), !q.khach);
};
