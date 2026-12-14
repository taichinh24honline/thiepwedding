// =====================================================================
//  /api/sepay-webhook — SePay gọi vào đây mỗi khi tài khoản có tiền vào.
//  Chuyển giao dịch sang Supabase (hàm sepay_payment) để tự kích hoạt thiệp.
//  API Key do SePay gửi trong header "Authorization: Apikey ..." và được
//  Supabase kiểm tra (không lưu API Key ở đây).
// =====================================================================

const SUPABASE_URL = "https://tqeezlymdpbsxhfgvhih.supabase.co";
const SUPABASE_KEY = "sb_publishable_xMQQTctDJjpMao0TPs9zNA_w6RfkJgt";   // khóa công khai

function send(res, code, obj) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(obj));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") { try { return JSON.parse(req.body); } catch (_) { return null; } }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8") || "null"); } catch (_) { return null; }
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return send(res, 200, { ok: true, note: "SePay webhook dang hoat dong" });

  const auth = String(req.headers["authorization"] || "");
  const m = auth.match(/^\s*Apikey\s+(.+?)\s*$/i);
  if (!m) return send(res, 401, { success: false, error: "Thieu API Key" });

  const tx = await readBody(req);
  if (!tx || typeof tx !== "object") return send(res, 400, { success: false, error: "Du lieu khong hop le" });

  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 20000);
    const r = await fetch(SUPABASE_URL + "/rest/v1/rpc/sepay_payment", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_key: m[1], p_tx: tx }),
      signal: ctl.signal
    });
    clearTimeout(t);
    const out = await r.json().catch(() => null);
    if (!r.ok || !out) return send(res, 500, { success: false, error: "Loi may chu du lieu" });   // SePay sẽ gửi lại
    if (out.ok === false) return send(res, 401, { success: false, error: "Sai API Key" });
    // Đã nhận (kể cả giao dịch không khớp thiệp nào) → báo thành công để SePay không gửi lại
    return send(res, 200, { success: true });
  } catch (e) {
    return send(res, 500, { success: false, error: "Khong ket noi duoc may chu du lieu" });
  }
};
