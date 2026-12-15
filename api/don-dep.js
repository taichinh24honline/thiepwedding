// =====================================================================
//  /api/don-dep — Vercel tự gọi mỗi ngày (xem vercel.json) để XOÁ HẲN thiệp
//  đã hết hạn lưu trữ: xoá ảnh trong Storage + xoá thiệp, danh sách khách.
//
//  Cần 1 biến môi trường trên Vercel (Settings → Environment Variables):
//    SUPABASE_SERVICE_ROLE_KEY = khoá "service_role" / "secret" của Supabase
//  (KHÔNG dán khoá này vào code hay GitHub.)
//  Tuỳ chọn: CRON_SECRET = chuỗi bí mật bất kỳ → chỉ Vercel Cron gọi được.
// =====================================================================

const SUPABASE_URL = "https://tqeezlymdpbsxhfgvhih.supabase.co";
const BUCKET = "wedding-photos";

function send(res, code, obj) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(obj));
}

module.exports = async function handler(req, res) {
  const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!KEY) return send(res, 500, { ok: false, error: "Chưa cài SUPABASE_SERVICE_ROLE_KEY trên Vercel" });
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers["authorization"] !== `Bearer ${secret}`) return send(res, 401, { ok: false, error: "unauthorized" });

  const H = { apikey: KEY, "Content-Type": "application/json" };
  if (KEY.startsWith("eyJ")) H.Authorization = `Bearer ${KEY}`;      // khoá kiểu cũ (JWT)
  const call = async (path, method, body) => {
    const r = await fetch(SUPABASE_URL + path, { method, headers: H, body: body ? JSON.stringify(body) : undefined });
    const txt = await r.text();
    let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (_) { data = txt; }
    if (!r.ok) throw new Error(`${path} → ${r.status} ${typeof data === "string" ? data : JSON.stringify(data)}`);
    return data;
  };

  const report = { ok: true, cards: 0, files: 0, errors: [] };
  try {
    const ids = await call("/rest/v1/rpc/tw_expired_cards", "POST", { p_limit: 200 });
    if (!Array.isArray(ids) || !ids.length) return send(res, 200, report);
    const done = [];
    for (const id of ids) {
      try {
        // Ảnh của thiệp nằm trong thư mục <id>/ của bucket
        const list = await call(`/storage/v1/object/list/${BUCKET}`, "POST", { prefix: id, limit: 1000, offset: 0 });
        const paths = (list || []).filter((o) => o && o.name).map((o) => `${id}/${o.name}`);
        if (paths.length) {
          await call(`/storage/v1/object/${BUCKET}`, "DELETE", { prefixes: paths });
          report.files += paths.length;
        }
        done.push(id);
      } catch (e) {
        report.errors.push(`${id}: ${e.message}`);
      }
    }
    if (done.length) report.cards = await call("/rest/v1/rpc/tw_delete_cards", "POST", { p_ids: done });
    return send(res, 200, report);
  } catch (e) {
    return send(res, 500, { ok: false, error: e.message, ...report });
  }
};
