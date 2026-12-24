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
const esc = (t) => String(t || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Trang trung gian: Zalo / Facebook / Messenger đọc ảnh + tiêu đề; người thật được chuyển ngay vào thiệp
function page(res, target, meta, cache) {
  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="/favicon.png?v=3" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="thiepwedding.com">
<meta property="og:url" content="${esc(meta.url)}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.desc)}">
${meta.image ? `<meta property="og:image" content="${esc(meta.image)}">
<meta property="og:image:secure_url" content="${esc(meta.image)}">
${meta.jpg ? `<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(meta.image)}">` : ""}
<meta name="twitter:title" content="${esc(meta.title)}">
<script>location.replace(${JSON.stringify(target).replace(/</g, "\\u003c")});</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6efe4;font:16px system-ui,sans-serif;color:#7a6658}</style>
</head><body><a href="${esc(target)}" style="color:#7a6658">Mở thiệp cưới…</a></body></html>`;
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  // Lưu sẵn ở máy chủ Vercel 10 phút (còn dùng bản cũ trong lúc làm mới) → Zalo / Facebook đọc được ngay
  res.setHeader("Cache-Control", cache ? "public, max-age=0, s-maxage=600, stale-while-revalidate=86400" : "no-store");
  res.end(html);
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
  if (p.nick) u.set("nick", String(p.nick).trim().slice(0, 24));
  // Giữ tham số người gửi thêm vào (vd. ?khach=Anh Ba)
  for (const k of Object.keys(q)) if (k !== "slug" && !u.has(k)) u.set(k, String(q[k]));
  const target = "/thiep-1.html?" + u.toString();

  // Tiêu đề + ảnh hiện khi dán link vào Zalo / Facebook / Messenger
  const pair = [cr, cd].filter(Boolean).join(" & ");
  const d = String(p.date || "").split("-");
  const dateTxt = d.length === 3 ? `${d[2]}/${d[1]}/${d[0]}` : "";
  // Link riêng từng khách (?k=mã) → tên lấy từ máy chủ; ?khach= chỉ nhận với thiệp đã mua
  let kName = "";
  if (q.k) {
    try {
      const r = await fetch(SUPABASE_URL + "/rest/v1/rpc/get_guest", {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ p_card: data.id, p_code: String(q.k) })
      });
      if (r.ok) kName = String((await r.json()) || "");
    } catch (_) { kName = ""; }
  }
  const guest = String(kName || (!p._trialUntil && q.khach) || p.guest || "").trim();
  const note = String(p.coverNote || "Trân trọng kính mời").trim();
  const image = p.ogImage || (/^https?:/.test(p.coverPhoto || "") ? p.coverPhoto : "");
  // Thiệp tiệc (mẫu 30–44): thôi nôi · sinh nhật · sự kiện
  const n = parseInt(String(p.templateId || "").replace(/^mau-/, ""), 10);
  const kind = n >= 30 && n <= 34 ? "tn" : n >= 35 && n <= 39 ? "sn" : n >= 40 && n <= 44 ? "sk" : "";
  const nm = String(p.groom || "").trim(), nick = String(p.nick || "").trim();
  const title = kind === "tn" ? `Mừng thôi nôi bé ${nick || cr || nm}`
    : kind === "sn" ? `Happy Birthday — ${nm}`
    : kind === "sk" ? `${String(p.evType || "Thư mời").trim()} — ${nm}`
    : "Wedding Invitation — " + (pair || "Thiệp Cưới");
  const what = kind === "tn" ? " quý khách đến dự tiệc thôi nôi của bé" : kind === "sn" ? " bạn đến dự tiệc sinh nhật" : kind === "sk" ? " Quý khách đến tham dự" : " quý khách đến dự lễ cưới";
  page(res, target, {
    title,
    desc: [guest ? `${note}: ${guest}` : note + what, dateTxt, p.venue].filter(Boolean).join(" · "),
    image,
    jpg: !!p.ogImage,
    url: "https://" + (req.headers && req.headers.host ? req.headers.host : "thiepwedding.com") + "/" + slug
      + (q.k ? "?k=" + encodeURIComponent(String(q.k)) : q.khach ? "?khach=" + encodeURIComponent(String(q.khach)) : "")
  }, !q.khach && !q.k && !p._trialUntil);
};
