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
  const image = p.ogImage || (/^https?:/.test(p.coverPhoto || "") ? p.coverPhoto : "");
  // Thiệp tiệc (mẫu 30–44): thôi nôi · sinh nhật · sự kiện
  const n = parseInt(String(p.templateId || "").replace(/^mau-/, ""), 10);
  const kind = n >= 30 && n <= 34 ? "tn" : n >= 35 && n <= 39 ? "sn" : n >= 40 && n <= 44 ? "sk" : "";
  const nm = String(p.groom || "").trim(), nick = String(p.nick || "").trim(), baby = nick || cr || nm;
  // Ngôn ngữ của khung xem trước: link riêng (&lang=) > ngôn ngữ chính của thiệp
  const LANGS = ["vi", "en", "zh", "tw", "ko", "ja", "th", "fr"];
  const lang = LANGS.includes(String(q.lang || "")) ? String(q.lang) : LANGS.includes(String(p.lang || "")) ? String(p.lang) : "vi";
  const L = {
    vi: { inv: "Trân trọng kính mời", wedT: "Wedding Invitation", tnT: "Mừng thôi nôi bé {n}", skT: "Thư mời", wed: " quý khách đến dự lễ cưới", tn: " quý khách đến dự tiệc thôi nôi của bé", sn: " bạn đến dự tiệc sinh nhật", sk: " Quý khách đến tham dự" },
    en: { inv: "Cordially invited", wedT: "Wedding Invitation", tnT: "{n}'s First Birthday", skT: "Invitation", wed: "You are cordially invited to our wedding", tn: "You are invited to our baby's first birthday party", sn: "You are invited to my birthday party", sk: "You are cordially invited" },
    zh: { inv: "诚挚邀请", wedT: "婚礼请柬", tnT: "{n}宝宝周岁宴", skT: "邀请函", wed: "诚挚邀请您参加我们的婚礼", tn: "诚邀您参加宝宝的周岁宴", sn: "诚邀您参加生日派对", sk: "诚挚邀请您莅临" },
    tw: { inv: "誠摯邀請", wedT: "婚禮請柬", tnT: "{n}寶寶週歲宴", skT: "邀請函", wed: "誠摯邀請您參加我們的婚禮", tn: "誠邀您參加寶寶的週歲宴", sn: "誠邀您參加生日派對", sk: "誠摯邀請您蒞臨" },
    ko: { inv: "정중히 초대합니다", wedT: "청첩장", tnT: "{n}의 돌잔치", skT: "초대장", wed: "저희 결혼식에 정중히 초대합니다", tn: "아기의 돌잔치에 초대합니다", sn: "생일 파티에 초대합니다", sk: "정중히 초대합니다" },
    ja: { inv: "ご招待", wedT: "結婚式招待状", tnT: "{n}ちゃん 1歳のお誕生日会", skT: "招待状", wed: "私たちの結婚式にご招待いたします", tn: "1歳のお誕生日会にご招待いたします", sn: "誕生日パーティーにご招待いたします", sk: "謹んでご招待申し上げます" },
    th: { inv: "ขอเรียนเชิญ", wedT: "การ์ดเชิญงานแต่งงาน", tnT: "วันเกิดครบ 1 ขวบของน้อง{n}", skT: "จดหมายเชิญ", wed: "ขอเรียนเชิญร่วมงานแต่งงานของเรา", tn: "ขอเชิญร่วมงานวันเกิดครบ 1 ขวบของน้อง", sn: "ขอเชิญร่วมงานวันเกิด", sk: "ขอเรียนเชิญร่วมงาน" },
    fr: { inv: "Vous êtes invité(e)", wedT: "Faire-part de mariage", tnT: "Premier anniversaire de {n}", skT: "Invitation", wed: "Vous êtes cordialement invité(e) à notre mariage", tn: "Vous êtes invité(e) au premier anniversaire de bébé", sn: "Vous êtes invité(e) à ma fête d'anniversaire", sk: "Vous êtes cordialement invité(e)" }
  }[lang];
  const MON = { en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."] };
  const dd = +d[2], mm = +d[1], yy = d[0];
  const dateL = d.length !== 3 ? "" : lang === "en" ? `${dd} ${MON.en[mm - 1]} ${yy}` : lang === "fr" ? `${dd} ${MON.fr[mm - 1]} ${yy}`
    : lang === "zh" || lang === "tw" || lang === "ja" ? `${yy}年${mm}月${dd}日` : lang === "ko" ? `${yy}년 ${mm}월 ${dd}일` : lang === "th" ? `${dd}/${mm}/${yy}` : dateTxt;
  // Lời mời bìa: lời mặc định thì dịch, lời bạn tự viết thì giữ nguyên
  const rawNote = String(p.coverNote || "").trim();
  const isDefNote = !rawNote || /^trân trọng kính mời$/i.test(rawNote);
  const note = lang === "vi" ? (rawNote || "Trân trọng kính mời") : isDefNote ? L.inv : rawNote;
  const title = kind === "tn" ? (lang === "vi" ? `Mừng thôi nôi bé ${baby}` : L.tnT.replace("{n}", baby))
    : kind === "sn" ? `Happy Birthday — ${nm}`
    : kind === "sk" ? `${String(p.evType || "").trim() || L.skT} — ${nm}`
    : L.wedT + " — " + (pair || "Thiệp Cưới");
  const what = L[kind || "wed"];
  const invite = guest ? `${note}: ${guest}` : lang === "vi" ? note + what : what;
  page(res, target, {
    title,
    desc: [invite, dateL, p.venue].filter(Boolean).join(" · "),
    image,
    jpg: !!p.ogImage,
    url: "https://" + (req.headers && req.headers.host ? req.headers.host : "thiepwedding.com") + "/" + slug
      + (q.k ? "?k=" + encodeURIComponent(String(q.k)) : q.khach ? "?khach=" + encodeURIComponent(String(q.khach)) : "")
      + (q.lang && LANGS.includes(String(q.lang)) ? ((q.k || q.khach) ? "&" : "?") + "lang=" + String(q.lang) : "")
  }, !q.khach && !q.k && !p._trialUntil);
};
