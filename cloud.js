/* =====================================================================
   cloud.js — phần dùng chung cho index.html và thiep-1.html
   (cấu hình, kết nối Supabase, upload ảnh, lưu/đọc thiệp, RSVP)
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- CẤU HÌNH — SỬA Ở ĐÂY ---------- */
  const CONFIG = {
    SUPABASE_URL: "https://tqeezlymdpbsxhfgvhih.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_xMQQTctDJjpMao0TPs9zNA_w6RfkJgt",
    BUCKET: "wedding-photos",

    SITE_DOMAIN: "thiepwedding.com",          // tên miền hiển thị trên trang
    SITE_URL: "https://thiepwedding.com",     // địa chỉ chính: mọi link gửi khách đều bắt đầu bằng địa chỉ này
    PRICE_TEXT: "199.000đ",                   // giá hiển thị cho khách
    VALID_TEXT: "Thiệp hoạt động 12 tháng",   // thời hạn hiển thị cho khách

    // Tài khoản NHẬN TIỀN của bạn (khách chuyển khoản vào đây)
    PAY_BANK_ID: "VCB",                       // mã ngân hàng theo VietQR (VCB, MB, TCB, ACB...)
    PAY_BANK_NAME: "Vietcombank",
    PAY_ACC: "CHƯA_CẤU_HÌNH",                 // số tài khoản
    PAY_HOLDER: "CHƯA CẤU HÌNH",              // tên chủ tài khoản (IN HOA, không dấu)

    ZALO_PHONE: "CHƯA_CẤU_HÌNH",              // số Zalo hỗ trợ (VD: 0901234567)

    // Nút "Xem mẫu" sẽ mở THIỆP THẬT này (phải là thiệp đã kích hoạt, status='paid').
    // Dán id đầy đủ của thiệp vào đây, ví dụ: "thiep-1a2b3c4d5e6f7a8b9c0d". Để trống = dùng thiệp mẫu có sẵn.
    SAMPLE_CARD_ID: ""
  };
  /* ------------------------------------------- */

  /* ---------- luôn dùng tên miền chính ---------- */
  const SITE = new URL(CONFIG.SITE_URL);
  // Ai mở bằng địa chỉ *.vercel.app hoặc www. sẽ được chuyển sang tên miền chính (giữ nguyên đường dẫn & tham số)
  (function redirectToMainDomain() {
    const h = location.hostname.toLowerCase();
    if (h === SITE.hostname) return;
    if (h.endsWith(".vercel.app") || h === "www." + SITE.hostname) {
      location.replace(SITE.origin + location.pathname + location.search + location.hash);
    }
  })();
  // Gốc dùng để tạo link: tên miền chính khi chạy trên web thật, địa chỉ hiện tại khi chạy thử trên máy
  function siteBase() {
    const h = location.hostname.toLowerCase();
    const isLocal = !h || h === "localhost" || h === "127.0.0.1" || location.protocol === "file:";
    return isLocal ? location.origin : SITE.origin;
  }

  /* ---------- kết nối Supabase: không bao giờ để trang đứng chờ ----------
     1) Tải thư viện supabase-js ở chế độ nền: jsdelivr trước, sau 2,5 giây chưa xong thì tải song song unpkg.
     2) Cả hai không tải được → dùng bộ kết nối dự phòng gọi thẳng API của Supabase. */
  const LIB_SOURCES = [
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
    "https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js"
  ];
  const hasLib = () => !!(window.supabase && typeof window.supabase.createClient === "function");

  // Bộ kết nối dự phòng: chỉ những gì trang này dùng (rpc, đọc 1 thiệp, tải ảnh lên)
  function miniClient(url, key) {
    const base = url.replace(/\/+$/, "");
    const headers = { apikey: key, Authorization: "Bearer " + key };
    async function call(path, opts) {
      const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = ctl ? setTimeout(() => ctl.abort(), 30000) : null;
      try {
        const r = await fetch(base + path, Object.assign({}, opts, { signal: ctl && ctl.signal }));
        const text = await r.text();
        let body = null;
        try { body = text ? JSON.parse(text) : null; } catch (_) { body = text; }
        if (!r.ok) {
          const err = body && typeof body === "object" ? body : { message: String(body || r.statusText) };
          if (err.statusCode == null) err.statusCode = String(r.status);
          return { data: null, error: err };
        }
        return { data: body, error: null };
      } catch (e) {
        return { data: null, error: { message: e && e.name === "AbortError" ? "Failed to fetch (timeout)" : "Failed to fetch" } };
      } finally { if (timer) clearTimeout(timer); }
    }
    return {
      rpc: (fn, args) => call("/rest/v1/rpc/" + encodeURIComponent(fn), {
        method: "POST", headers: Object.assign({ "Content-Type": "application/json" }, headers), body: JSON.stringify(args || {})
      }),
      from: (table) => ({
        select: (cols) => {
          const filters = [];
          const q = {
            eq: (c, v) => { filters.push(encodeURIComponent(c) + "=eq." + encodeURIComponent(v)); return q; },
            maybeSingle: async () => {
              const r = await call("/rest/v1/" + encodeURIComponent(table) + "?select=" + encodeURIComponent(cols) + (filters.length ? "&" + filters.join("&") : ""),
                { method: "GET", headers: Object.assign({ Accept: "application/json" }, headers) });
              return r.error ? r : { data: Array.isArray(r.data) ? (r.data[0] || null) : r.data, error: null };
            }
          };
          return q;
        }
      }),
      storage: {
        from: (bucket) => ({
          upload: (path, blob, opt) => call("/storage/v1/object/" + bucket + "/" + path, {
            method: "POST",
            headers: Object.assign({
              "Content-Type": (opt && opt.contentType) || (blob && blob.type) || "application/octet-stream",
              "cache-control": "max-age=" + ((opt && opt.cacheControl) || "3600"),
              "x-upsert": String(!!(opt && opt.upsert))
            }, headers),
            body: blob
          }),
          getPublicUrl: (path) => ({ data: { publicUrl: base + "/storage/v1/object/public/" + bucket + "/" + path } })
        })
      }
    };
  }

  // Tải thư viện: bắt đầu với jsdelivr; sau 2,5 giây chưa xong thì tải song song unpkg; nguồn nào xong trước dùng nguồn đó
  function fetchLibFast() {
    return new Promise((resolve) => {
      let done = false, failed = 0;
      LIB_SOURCES.forEach((src, i) => {
        setTimeout(async () => {
          if (done) return;
          try {
            const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
            const t = setTimeout(() => ctl && ctl.abort(), 8000);
            const r = await fetch(src, { signal: ctl && ctl.signal, mode: "cors", credentials: "omit" });
            const code = r.ok ? await r.text() : "";
            clearTimeout(t);
            if (!r.ok || !code) throw new Error("HTTP " + r.status);
            if (done) return;
            done = true;
            const el = document.createElement("script");
            el.text = code;
            document.head.appendChild(el);
            resolve(true);
          } catch (_) {
            if (++failed === LIB_SOURCES.length && !done) { done = true; resolve(false); }
          }
        }, i * 2500);
      });
    });
  }

  let clientMode = "";
  const clientReady = (async () => {
    if (!hasLib()) { try { await fetchLibFast(); } catch (_) {} }
    if (hasLib()) {
      try { clientMode = "supabase-js"; return window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY); }
      catch (e) { console.error("Không khởi tạo được supabase-js:", e); }
    }
    clientMode = "mini";
    return miniClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
  })();
  const need = () => clientReady;

  /* ---------- tiện ích ---------- */
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function safeSrc(v) {
    const s = String(v || "");
    return /^(https?:\/\/|data:image\/(png|jpe?g|webp|gif);base64,)/i.test(s) ? s : "";
  }
  function hex(n) {
    const a = new Uint8Array(n);
    crypto.getRandomValues(a);
    return Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  const newId = () => "thiep-" + hex(10);          // 20 ký tự ngẫu nhiên, khó đoán
  const newKey = () => hex(16);                    // khóa chỉnh sửa 32 ký tự
  const orderCode = (id) => String(id || "").slice(-6).toUpperCase();

  function keyStore(id) { return "tw_editkey_" + id; }
  function getKey(id) { try { return localStorage.getItem(keyStore(id)) || ""; } catch (_) { return ""; } }
  function setKey(id, key) { try { localStorage.setItem(keyStore(id), key); } catch (_) {} }

  function withTimeout(promise, ms, label) {
    return Promise.race([
      promise,
      new Promise((_, rej) => setTimeout(() => rej(new Error((label || "Thao tác") + " quá thời gian chờ")), ms))
    ]);
  }

  /* ---------- nén & upload ảnh ---------- */
  // Nén ảnh: ưu tiên WebP (nhẹ hơn JPEG ~30–50%), máy không hỗ trợ thì dùng JPEG.
  // Không bao giờ trả về ảnh nặng hơn ảnh gốc.
  function compress(dataUrl, maxSide, quality, preferWebp) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const ow = img.naturalWidth || 1, oh = img.naturalHeight || 1;
        const k = Math.min(1, maxSide / Math.max(ow, oh));
        const w = Math.max(1, Math.round(ow * k)), h = Math.max(1, Math.round(oh * k));
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);   // PNG trong suốt → nền trắng
        ctx.drawImage(img, 0, 0, w, h);
        let out = "";
        try {
          if (preferWebp) {
            const webp = c.toDataURL("image/webp", quality);
            if (webp.startsWith("data:image/webp")) out = webp;
          }
          if (!out) out = c.toDataURL("image/jpeg", quality);
        } catch (_) { out = dataUrl; }
        const sameSize = k === 1;
        const origOk = /^data:image\/(jpeg|webp)/i.test(dataUrl);
        if (sameSize && origOk && out.length >= dataUrl.length) out = dataUrl;
        resolve(out);
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  }
  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  function dataUrlToBlob(d) {
    const i = d.indexOf(",");
    const mime = (d.slice(5, i).split(";")[0]) || "image/jpeg";
    const bin = atob(d.slice(i + 1));
    const u = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) u[k] = bin.charCodeAt(k);
    return new Blob([u], { type: mime });
  }

  const uploadCache = new Map();   // dataURL gốc -> URL công khai

  async function uploadOne(cardId, dataUrl, isQr) {
    const cacheKey = (isQr ? "q|" : "p|") + dataUrl;
    if (uploadCache.has(cacheKey)) return uploadCache.get(cacheKey);
    // QR giữ JPEG chất lượng cao để máy quét đọc tốt; ảnh cưới dùng WebP
    const packed = await compress(dataUrl, isQr ? 900 : 1200, isQr ? 0.92 : 0.8, !isQr);
    const mime = (packed.match(/^data:([^;,]+)/) || [])[1] || "image/jpeg";
    const ext = mime === "image/webp" ? "webp" : mime === "image/png" ? "png" : "jpg";
    const hash = (await sha256Hex(packed)).slice(0, 24);
    const path = cardId + "/" + hash + "." + ext;
    const { error } = await (await need()).storage.from(CONFIG.BUCKET).upload(path, dataUrlToBlob(packed), {
      contentType: mime, cacheControl: "31536000", upsert: false
    });
    if (error && !/exist|duplicate|409/i.test(String(error.message || "") + String(error.statusCode || ""))) {
      throw new Error("Không tải được ảnh lên máy chủ: " + (error.message || "lỗi không rõ"));
    }
    const url = (await need()).storage.from(CONFIG.BUCKET).getPublicUrl(path).data.publicUrl;
    uploadCache.set(cacheKey, url);
    return url;
  }

  // Duyệt toàn bộ payload, đổi mọi ảnh base64 thành URL trong Storage.
  async function externalizeImages(node, cardId, parentKey, progress, counter) {
    if (typeof node === "string") {
      if (!node.startsWith("data:image/")) return node;
      const isQr = /^qr/i.test(parentKey || "");
      const url = await uploadOne(cardId, node, isQr);
      counter.done++;
      if (progress) progress(counter.done, counter.total);
      return url;
    }
    if (Array.isArray(node)) {
      const out = [];
      for (const it of node) out.push(await externalizeImages(it, cardId, parentKey, progress, counter));
      return out;
    }
    if (node && typeof node === "object") {
      const out = {};
      for (const k of Object.keys(node)) out[k] = await externalizeImages(node[k], cardId, k, progress, counter);
      return out;
    }
    return node;
  }
  function countImages(node) {
    if (typeof node === "string") return node.startsWith("data:image/") ? 1 : 0;
    if (Array.isArray(node)) return node.reduce((s, x) => s + countImages(x), 0);
    if (node && typeof node === "object") return Object.keys(node).reduce((s, k) => s + countImages(node[k]), 0);
    return 0;
  }

  /* ---------- lưu / đọc thiệp ---------- */
  // Ném lỗi nếu thất bại — người gọi PHẢI xử lý để không cấp link hỏng.
  async function saveCard(payload, editKey, progress) {
    if (!payload || !payload.cardId) throw new Error("Thiếu mã thiệp");
    if (!editKey) throw new Error("Thiếu khóa chỉnh sửa");
    const clean = JSON.parse(JSON.stringify(payload));
    delete clean.editKey;
    const counter = { done: 0, total: countImages(clean) };
    const lean = await externalizeImages(clean, clean.cardId, "", progress, counter);
    const { error } = await (await need()).rpc("save_card", { p_id: lean.cardId, p_payload: lean, p_edit_key: editKey });
    if (error) {
      if (/forbidden/i.test(error.message)) throw new Error("Không có quyền sửa thiệp này (sai khóa chỉnh sửa).");
      throw new Error("Lưu thiệp thất bại: " + error.message);
    }
    return lean;
  }

  async function loadPublic(cardId) {
    if (!cardId) return null;
    // Cách mới (an toàn): hàm get_card_public chỉ trả đúng 1 thiệp đã kích hoạt
    const r = await (await need()).rpc("get_card_public", { p_id: cardId });
    if (!r.error) return r.data || null;
    // Dự phòng khi Supabase chưa chạy file supabase-bao-mat.sql
    if (!/get_card_public|PGRST202|could not find/i.test(String(r.error.message || "") + String(r.error.code || ""))) return null;
    const { data, error } = await (await need()).from("wedding_cards").select("payload").eq("id", cardId).maybeSingle();
    if (error || !data) return null;
    return data.payload;
  }

  async function loadForEditor(cardId, editKey) {
    if (!cardId || !editKey) return null;
    const { data, error } = await (await need()).rpc("get_card_editor", { p_id: cardId, p_edit_key: editKey });
    if (error || !data) return null;
    return data;   // { payload, status }
  }

  /* ---------- RSVP ---------- */
  async function submitRsvp(cardId, name, attend, wish) {
    const { error } = await (await need()).rpc("submit_rsvp", {
      p_card_id: cardId, p_name: name, p_attend: attend, p_wish: wish
    });
    if (error) throw new Error(error.message);
  }
  async function listRsvps(cardId, editKey) {
    const { data, error } = await (await need()).rpc("list_rsvps", { p_card_id: cardId, p_edit_key: editKey });
    if (error) throw new Error(error.message);
    return data || [];
  }

  /* ---------- thanh toán thủ công (VietQR) ---------- */
  function paymentQrUrl(id) {
    const amount = String(CONFIG.PRICE_TEXT).replace(/[^\d]/g, "");
    const info = "THIEP " + orderCode(id);
    return "https://img.vietqr.io/image/" + encodeURIComponent(CONFIG.PAY_BANK_ID) + "-" +
      encodeURIComponent(CONFIG.PAY_ACC) + "-compact.png?amount=" + amount +
      "&addInfo=" + encodeURIComponent(info) + "&accountName=" + encodeURIComponent(CONFIG.PAY_HOLDER);
  }
  function paymentConfigured() {
    return !/CHƯA/i.test(CONFIG.PAY_ACC + CONFIG.ZALO_PHONE);
  }

  /* ---------- đọc vị trí từ link Google Maps / toạ độ ---------- */
  function okLatLng(a, b) {
    const lat = parseFloat(a), lng = parseFloat(b);
    if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
    if (lat === 0 && lng === 0) return null;
    return { lat: +lat.toFixed(6), lng: +lng.toFixed(6) };
  }
  // Trả về {lat,lng} hoặc {q:"tên địa điểm"} hoặc null
  function parseMapLink(raw) {
    let s = String(raw || "").trim();
    if (!s) return null;
    try { s = decodeURIComponent(s.replace(/\+/g, " ")); } catch (_) {}
    let m;
    // Dãy toạ độ dán thẳng: "10.7946, 106.6670"
    if ((m = s.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[,;\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/))) return okLatLng(m[1], m[2]);
    // Vị trí ghim chính xác trong link dài: !3dLAT!4dLNG
    if ((m = s.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
    // ?q=LAT,LNG  ?query=  ?ll=  ?destination=  ?daddr=
    if ((m = s.match(/[?&](?:q|query|ll|destination|daddr|center|sll)=\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
    // /search/LAT,LNG
    if ((m = s.match(/\/(?:search|dir)\/[^?]*?(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
    // /place/TÊN/  (khi link không có toạ độ ghim)
    if ((m = s.match(/\/place\/([^/@?]+)/))) { const q = m[1].trim(); if (q) return { q }; }
    // @LAT,LNG = tâm khung nhìn (gần đúng)
    if ((m = s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/))) { const r = okLatLng(m[1], m[2]); if (r) return r; }
    // ?q=tên  ?query=tên  ?destination=tên
    if ((m = s.match(/[?&](?:q|query|destination|daddr)=([^&#]+)/i))) { const q = m[1].trim(); if (q) return { q }; }
    return null;
  }
  function isShortMapLink(raw) {
    return /^(https?:\/\/)?(maps\.app\.goo\.gl|goo\.gl\/maps|g\.co\/kgs|maps\.google\.com\/\?cid=)/i.test(String(raw || "").trim());
  }

  window.TW = {
    client: need, clientMode: () => clientMode,
    siteBase,
    parseMapLink, isShortMapLink,
    CONFIG, esc, safeSrc, newId, newKey, orderCode, getKey, setKey, withTimeout,
    saveCard, loadPublic, loadForEditor, submitRsvp, listRsvps, paymentQrUrl, paymentConfigured
  };
})();
