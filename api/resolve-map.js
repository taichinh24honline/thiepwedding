// =====================================================================
//  /api/resolve-map?url=<link Google Maps>
//  Mở giúp link Google Maps (kể cả link rút gọn maps.app.goo.gl) và trả về
//  vị trí ghim: { ok: true, lat, lng } hoặc { ok: true, q: "tên địa điểm" }.
//  Chạy trên Vercel (không cần cài gì thêm).
// =====================================================================

// Chỉ cho phép mở link của Google Maps (chống lợi dụng làm proxy)
const ALLOWED_HOST = /^(maps\.app\.goo\.gl|goo\.gl|g\.co|maps\.google\.[a-z.]+|(www\.)?google\.[a-z.]+|consent\.google\.[a-z.]+)$/i;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

function okLatLng(a, b) {
  const lat = parseFloat(a), lng = parseFloat(b);
  if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  if (lat === 0 && lng === 0) return null;
  return { lat: +lat.toFixed(6), lng: +lng.toFixed(6) };
}

function safeDecode(s) {
  try { return decodeURIComponent(String(s).replace(/\+/g, " ")); } catch (_) { return String(s); }
}

// Đọc vị trí từ một địa chỉ (URL) Google Maps
function fromUrl(raw) {
  const s = safeDecode(raw);
  let m;
  if ((m = s.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
  if ((m = s.match(/[?&](?:q|query|ll|destination|daddr|center|sll)=\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
  if ((m = s.match(/\/(?:search|dir|place)\/[^?]*?(-?\d+\.\d+)\s*,\s*\+?(-?\d+\.\d+)/))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
  return null;
}
function nameFromUrl(raw) {
  const s = safeDecode(raw);
  let m;
  if ((m = s.match(/\/place\/([^/@?]+)/))) { const q = m[1].trim(); if (q) return q; }
  if ((m = s.match(/[?&](?:q|query)=([^&#]+)/i))) { const q = m[1].trim(); if (q && !/^-?\d+(\.\d+)?,/.test(q)) return q; }
  return "";
}
function viewportFromUrl(raw) {
  const m = safeDecode(raw).match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  return m ? okLatLng(m[1], m[2]) : null;
}

// Đọc vị trí từ nội dung trang Google Maps (khi địa chỉ không chứa toạ độ)
function fromHtml(html) {
  let m;
  const h = String(html || "");
  // Ảnh xem trước của trang luôn ghim đúng điểm: ...staticmap?center=LAT%2CLNG  hoặc  markers=LAT%2CLNG
  if ((m = h.match(/markers=(-?\d+\.\d+)(?:%2C|,)(-?\d+\.\d+)/))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
  if ((m = h.match(/center=(-?\d+\.\d+)(?:%2C|,)(-?\d+\.\d+)/))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
  if ((m = h.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
  // window.APP_INITIALIZATION_STATE=[[[khoảng_cách, KINH_ĐỘ, VĨ_ĐỘ]
  if ((m = h.match(/APP_INITIALIZATION_STATE=\[\[\[[-\d.]+,(-?\d+\.\d+),(-?\d+\.\d+)\]/))) { const r = okLatLng(m[2], m[1]); if (r) return r; }
  return null;
}

async function fetchWithTimeout(url, opts, ms) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, Object.assign({}, opts, { signal: ctl.signal })); }
  finally { clearTimeout(t); }
}

async function resolve(input) {
  let url = String(input || "").trim();
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  const hops = [];
  for (let i = 0; i < 6; i++) {
    let u;
    try { u = new URL(url); } catch (_) { return { ok: false, error: "Link không hợp lệ" }; }
    if (!ALLOWED_HOST.test(u.hostname)) return { ok: false, error: "Chỉ nhận link Google Maps" };
    hops.push(url);

    const direct = fromUrl(url);
    if (direct) return Object.assign({ ok: true, via: "url", finalUrl: url }, direct);

    const r = await fetchWithTimeout(url, {
      redirect: "manual",
      headers: { "User-Agent": UA, "Accept-Language": "vi,en;q=0.8", Accept: "text/html" }
    }, 7000);
    const loc = r.headers.get("location");
    if (r.status >= 300 && r.status < 400 && loc) {
      url = new URL(loc, url).toString();
      // Trang xin đồng ý cookie của Google: lấy link thật nằm trong tham số "continue"
      try {
        const nu = new URL(url);
        if (/^consent\./i.test(nu.hostname) && nu.searchParams.get("continue")) url = nu.searchParams.get("continue");
      } catch (_) {}
      continue;
    }
    // Không chuyển tiếp nữa: đọc trong nội dung trang
    const html = r.ok ? (await r.text()).slice(0, 2000000) : "";
    const fromPage = fromHtml(html);
    if (fromPage) return Object.assign({ ok: true, via: "page", finalUrl: url }, fromPage);
    const vp = viewportFromUrl(url);
    if (vp) return Object.assign({ ok: true, via: "viewport", finalUrl: url }, vp);
    const q = nameFromUrl(url);
    if (q) return { ok: true, via: "name", q, finalUrl: url };
    return { ok: false, error: "Không tìm thấy vị trí trong link", finalUrl: url };
  }
  return { ok: false, error: "Link chuyển tiếp quá nhiều lần", hops };
}

module.exports = async function handler(req, res) {
  const send = (code, obj, cache) => {
    res.statusCode = code;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    if (cache) res.setHeader("Cache-Control", "public, s-maxage=604800, max-age=86400");
    res.end(JSON.stringify(obj));
  };
  try {
    const q = (req.query && req.query.url) || new URL(req.url, "http://x").searchParams.get("url") || "";
    if (!q) return send(400, { ok: false, error: "Thiếu tham số url" });
    if (String(q).length > 2000) return send(400, { ok: false, error: "Link quá dài" });
    const out = await resolve(q);
    return send(out.ok ? 200 : 422, out, out.ok);
  } catch (e) {
    return send(502, { ok: false, error: "Không mở được link: " + (e && e.name === "AbortError" ? "quá thời gian" : (e && e.message) || "lỗi") });
  }
};

// Dùng cho kiểm thử
module.exports._internal = { resolve, fromUrl, fromHtml, nameFromUrl };
