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
    PRICE_TEXT: "149.000đ",                   // giá thấp nhất hiển thị cho khách
    VALID_TEXT: "Thiệp hoạt động 12 tháng",   // (cũ, không dùng nữa — xem PLANS)

    // 3 GÓI — đổi giá ở đây VÀ trong supabase-3-goi.sql (hàm tw_plan_price)
    TRIAL_DAYS: 3, TRIAL_GUESTS: 5,
    PLANS: {
      le:     { name: "Gói Cơ Bản",  price: 149000, list: 199000, returning: 49000, store: "Hiện 1 năm",
                cards: "1 thiệp · hiện 1 năm",
                perks: ["1 thiệp, hiện 1 năm, album 10 ảnh", "Không giới hạn khách mời (link riêng từng người)", "Tất cả mẫu, nhạc, hiệu ứng, bản đồ, QR mừng cưới",
                        "Xác nhận tham dự, sổ lưu bút, xuất danh sách Excel"] },
      caocap: { name: "Gói Cao Cấp", price: 299000, list: 399000, store: "Lưu trữ vĩnh viễn", popular: true,
                cards: "Kèm thiệp nhà trai + nhà gái · lưu vĩnh viễn",
                perks: ["Tất cả của Gói Cơ Bản", "Lưu vĩnh viễn — thiệp không bao giờ hết hạn", "Kèm 2 thiệp: nhà trai + nhà gái",
                        "Album 30 ảnh, video YouTube, tự tải nhạc riêng", "Tự đặt tên link, bỏ dòng thương hiệu"] },
      vip:    { name: "Gói Trọn Gói", price: 499000, list: 599000, store: "Lưu trữ vĩnh viễn",
                cards: "Làm hộ 100% · không giới hạn thiệp cùng cặp đôi",
                perks: ["Tất cả của Gói Cao Cấp", "Album 60 ảnh", "Bên mình dựng thiệp giúp 100% — gửi ảnh & thông tin qua Zalo",
                        "Không giới hạn thiệp cùng cặp đôi: ăn hỏi, vu quy, thành hôn, báo hỷ…", "Hỗ trợ ưu tiên"] },
      studio: { name: "Gói Studio (cũ)", price: 399000, store: "Lưu trữ 1 năm", cards: "Gói cũ", perks: [], hidden: true }
    },
    PLAN_ORDER: ["le", "caocap", "vip"],
    // Thiệp tiệc (thôi nôi · sinh nhật · sự kiện — mẫu 30–44): 1 gói, giá riêng
    PARTY_PLAN: { name: "Gói Thiệp Tiệc", price: 99000, list: 149000, store: "Hiện 1 năm",
                  cards: "1 thiệp · hiện 1 năm",
                  perks: ["1 thiệp thôi nôi / sinh nhật / sự kiện, hiện 1 năm", "Không giới hạn khách mời (link riêng từng người)",
                          "Nhạc, hiệu ứng, bản đồ, album 10 ảnh", "Xác nhận tham dự, sổ lưu bút, xuất danh sách Excel"] },
    ALBUM_MAX: { le: 10, studio: 10, caocap: 30, vip: 60, draft: 60 },

    // ĐỢT GIẢM GIÁ — phải khớp supabase-giam-gia-tet.sql (hàm tw_sale_pct_at). Hết hạn là tự về giá cũ.
    // Áp dụng 3 gói cưới + thiệp tiệc; giá khách quen (returning) giữ nguyên. Giá làm tròn xuống nghìn đồng.
    SALE: { pct: 35, from: "2026-12-25T00:00:00+07:00", until: "2027-02-06T00:00:00+07:00",
            title: "Giảm 35% đón Tết", endText: "05/02/2027" },

    // Tài khoản NHẬN TIỀN của bạn (khách chuyển khoản vào đây)
    PAY_BANK_ID: "VPB",                       // mã ngân hàng theo VietQR (VPB = VPBank)
    PAY_BANK_NAME: "VPBank",
    PAY_ACC: "123999994444",                  // số tài khoản (đã liên kết SePay để tự kích hoạt)
    PAY_HOLDER: "TRAN MANH HUNG",             // tên chủ tài khoản (IN HOA, không dấu)

    ZALO_PHONE: "0878665588",                 // số Zalo hỗ trợ

    // Nút "Xem mẫu" sẽ mở THIỆP THẬT này (phải là thiệp đã kích hoạt, status='paid').
    // Dán id đầy đủ của thiệp vào đây, ví dụ: "thiep-1a2b3c4d5e6f7a8b9c0d". Để trống = dùng thiệp mẫu có sẵn.
    SAMPLE_CARD_ID: ""
  };
  /* ------------------------------------------- */

  /* ---------- đợt giảm giá: đổi giá hiển thị (máy chủ tính tiền theo cùng mốc giờ) ---------- */
  (function applySale() {
    const S = CONFIG.SALE, now = Date.now();
    CONFIG.SALE_ON = !!(S && now >= Date.parse(S.from) && now < Date.parse(S.until));
    if (!CONFIG.SALE_ON) return;
    const cut = (v) => Math.floor(v * (100 - S.pct) / 100000) * 1000;
    ["le", "caocap", "vip"].forEach((k) => { const p = CONFIG.PLANS[k]; p.list = p.price; p.price = cut(p.price); });
    const q = CONFIG.PARTY_PLAN; q.list = q.price; q.price = cut(q.price);
    CONFIG.PRICE_TEXT = CONFIG.PLANS.le.price.toLocaleString("vi-VN").replace(/,/g, ".") + "đ";
  })();

  /* ---------- luôn dùng tên miền chính ---------- */
  const SITE = new URL(CONFIG.SITE_URL);
  // Chỉ chuyển từ địa chỉ *.vercel.app sang tên miền chính.
  // KHÔNG tự chuyển giữa "www." và không "www." — việc đó để Vercel lo, tránh hai bên đẩy qua lại gây tải lại liên tục.
  (function redirectToMainDomain() {
    const h = location.hostname.toLowerCase();
    if (!h.endsWith(".vercel.app")) return;
    // Chốt an toàn: đã chuyển trong 15 giây gần đây thì không chuyển nữa
    try {
      const last = +sessionStorage.getItem("tw_redirect_at") || 0;
      if (Date.now() - last < 15000) return;
      sessionStorage.setItem("tw_redirect_at", String(Date.now()));
    } catch (_) {}
    location.replace(SITE.origin + location.pathname + location.search + location.hash);
  })();
  // Gốc dùng để tạo link: tên miền chính khi chạy trên web thật, địa chỉ hiện tại khi chạy thử trên máy
  function siteBase() {
    const h = location.hostname.toLowerCase();
    const isLocal = !h || h === "localhost" || h === "127.0.0.1" || location.protocol === "file:";
    return isLocal ? location.origin : SITE.origin;
  }

  let sbClient = null;
  try {
    sbClient = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
  } catch (e) {
    console.error("Không khởi tạo được Supabase:", e);
  }
  // Nếu thư viện không tải được, trang vẫn chạy (nhạc, giao diện...) chỉ các chức năng lưu/đọc báo lỗi.
  function need() {
    if (!sbClient) throw new Error("Không kết nối được máy chủ. Hãy tải lại trang.");
    return sbClient;
  }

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
    const { error } = await need().storage.from(CONFIG.BUCKET).upload(path, dataUrlToBlob(packed), {
      contentType: mime, cacheControl: "31536000", upsert: false
    });
    if (error && !/exist|duplicate|409/i.test(String(error.message || "") + String(error.statusCode || ""))) {
      throw new Error("Không tải được ảnh lên máy chủ: " + (error.message || "lỗi không rõ"));
    }
    const url = need().storage.from(CONFIG.BUCKET).getPublicUrl(path).data.publicUrl;
    uploadCache.set(cacheKey, url);
    return url;
  }

  // Duyệt toàn bộ payload, đổi mọi ảnh base64 thành URL trong Storage.
  async function externalizeImages(node, cardId, parentKey, progress, counter) {
    if (typeof node === "string") {
      if (!node.startsWith("data:image/")) return node;
      const isQr = /^qr/i.test(parentKey || "");
      const url = await uploadOne(cardId, node, isQr);
      // Cùng 1 ảnh xuất hiện nhiều chỗ (album + danh sách ảnh) chỉ tính 1 lần
      if (!counter.seen.has(node)) {
        counter.seen.add(node);
        counter.done++;
        if (progress) progress(counter.done, counter.total);
      }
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
  // Đếm số ảnh KHÁC NHAU cần tải lên
  function countImages(node, set) {
    set = set || new Set();
    if (typeof node === "string") { if (node.startsWith("data:image/")) set.add(node); }
    else if (Array.isArray(node)) node.forEach((x) => countImages(x, set));
    else if (node && typeof node === "object") Object.keys(node).forEach((k) => countImages(node[k], set));
    return set.size;
  }

  /* ---------- ảnh xem trước khi gửi link qua Zalo / Facebook ---------- */
  // Ảnh JPEG 1200×630: ảnh bìa hiện trọn vẹn ở giữa, nền là chính ảnh đó phóng to + phủ mờ
  function makeOgImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      if (!/^data:/.test(src)) img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const W = 1200, H = 630, c = document.createElement("canvas");
          c.width = W; c.height = H;
          const g = c.getContext("2d");
          const iw = img.naturalWidth || 1, ih = img.naturalHeight || 1;
          // nền: phủ kín khung
          const kc = Math.max(W / iw, H / ih);
          g.drawImage(img, (W - iw * kc) / 2, (H - ih * kc) / 2, iw * kc, ih * kc);
          g.fillStyle = "rgba(246,239,228,.72)"; g.fillRect(0, 0, W, H);
          // ảnh chính: hiện trọn vẹn
          const k = Math.min((W - 80) / iw, (H - 60) / ih);
          const w = iw * k, h = ih * k, x = (W - w) / 2, y = (H - h) / 2;
          g.shadowColor = "rgba(60,40,20,.35)"; g.shadowBlur = 28; g.shadowOffsetY = 8;
          g.fillStyle = "#fff"; g.fillRect(x - 8, y - 8, w + 16, h + 16);
          g.shadowColor = "transparent";
          g.drawImage(img, x, y, w, h);
          resolve(c.toDataURL("image/jpeg", 0.84));
        } catch (_) { resolve(""); }   // ảnh khác nguồn không đọc được → bỏ qua
      };
      img.onerror = () => resolve("");
      img.src = src;
    });
  }
  async function uploadOgImage(cardId, src) {
    const jpg = await makeOgImage(src);
    if (!jpg) return "";
    const path = cardId + "/og-" + (await sha256Hex(jpg)).slice(0, 20) + ".jpg";
    const { error } = await need().storage.from(CONFIG.BUCKET).upload(path, dataUrlToBlob(jpg), {
      contentType: "image/jpeg", cacheControl: "31536000", upsert: false
    });
    if (error && !/exist|duplicate|409/i.test(String(error.message || "") + String(error.statusCode || ""))) return "";
    return need().storage.from(CONFIG.BUCKET).getPublicUrl(path).data.publicUrl;
  }

  /* ---------- lưu / đọc thiệp ---------- */
  // Ném lỗi nếu thất bại — người gọi PHẢI xử lý để không cấp link hỏng.
  async function saveCard(payload, editKey, progress) {
    if (!payload || !payload.cardId) throw new Error("Thiếu mã thiệp");
    if (!editKey) throw new Error("Thiếu khóa chỉnh sửa");
    const clean = JSON.parse(JSON.stringify(payload));
    delete clean.editKey;
    const counter = { done: 0, total: countImages(clean), seen: new Set() };
    const lean = await externalizeImages(clean, clean.cardId, "", progress, counter);
    // Ảnh xem trước khi chia sẻ link — chỉ làm lại khi đổi ảnh bìa; lỗi cũng không chặn việc lưu
    if (lean.coverPhoto && /^https?:/.test(lean.coverPhoto) && lean.ogFor !== lean.coverPhoto) {
      try {
        const src = /^data:image\//.test(payload.coverPhoto || "") ? payload.coverPhoto : lean.coverPhoto;
        const og = await withTimeout(uploadOgImage(lean.cardId, src), 20000, "Ảnh chia sẻ");
        if (og) { lean.ogImage = og; lean.ogFor = lean.coverPhoto; }
      } catch (_) {}
    }
    const { error } = await need().rpc("save_card", { p_id: lean.cardId, p_payload: lean, p_edit_key: editKey });
    if (error) {
      if (/forbidden/i.test(error.message)) throw new Error("Không có quyền sửa thiệp này (sai khóa chỉnh sửa).");
      if (/names_locked/i.test(error.message)) throw new Error(NAMES_LOCKED_MSG);
      if (/bad_names/i.test(error.message)) throw new Error(BAD_NAMES_MSG);
      throw new Error("Lưu thiệp thất bại: " + error.message);
    }
    return lean;
  }

  async function loadPublic(cardId) {
    if (!cardId) return null;
    // Dùng lại kết quả đã tải sẵn ngay khi trang vừa mở (nhanh hơn, không hỏi máy chủ 2 lần)
    const pre = window.__twPublicPrefetch;
    if (pre && pre.id === cardId) {
      window.__twPublicPrefetch = null;
      try { const d = await pre.p; if (d && typeof d === "object") return d; } catch (_) {}
    }
    // Đọc đúng 1 thiệp đã kích hoạt qua hàm an toàn get_card_public (không cho tải hàng loạt)
    const r = await need().rpc("get_card_public", { p_id: cardId });
    if (!r.error) return r.data || null;
    // Dự phòng khi Supabase chưa chạy đoạn SQL bảo mật
    if (!/get_card_public|PGRST202|could not find/i.test(String(r.error.message || "") + String(r.error.code || ""))) return null;
    const { data, error } = await need().from("wedding_cards").select("payload").eq("id", cardId).maybeSingle();
    if (error || !data) return null;
    return data.payload;
  }

  async function loadForEditor(cardId, editKey) {
    if (!cardId || !editKey) return null;
    const { data, error } = await need().rpc("get_card_editor", { p_id: cardId, p_edit_key: editKey });
    if (error || !data) return null;
    return data;   // { payload, status }
  }

  /* ---------- RSVP ---------- */
  async function submitRsvp(cardId, name, attend, wish) {
    const { error } = await need().rpc("submit_rsvp", {
      p_card_id: cardId, p_name: name, p_attend: attend, p_wish: wish
    });
    if (error) throw new Error(error.message);
  }
  async function listRsvps(cardId, editKey) {
    const { data, error } = await need().rpc("list_rsvps", { p_card_id: cardId, p_edit_key: editKey });
    if (error) throw new Error(error.message);
    return data || [];
  }

  /* ---------- Tên cô dâu chú rể: khoá sau kích hoạt, chặn tên giả ---------- */
  const NAMES_LOCKED_MSG = "Thiệp đã kích hoạt nên không đổi được tên cô dâu chú rể (chỉ sửa được dấu). Thiệp cho cặp đôi khác cần tạo thiệp mới.";
  const BAD_NAMES_MSG = "Vui lòng nhập đúng tên thật của cô dâu và chú rể (không dùng \"Cô Dâu\", \"Chú Rể\"...).";
  const BAD_NAME_LIST = ["codau","chure","nhatrai","nhagai","groom","bride","tencodau","tenchure","ten","name","hoten",
    "codauchure","churecodau","chong","khach","khachmoi",
    "abc","abcd","xyz","test","demo","thiepmau","sample","none","null"];
  function normName(t) {
    // Giữ cả chữ Trung / Hàn / Nhật / Thái…; chỉ bỏ dấu tiếng Việt, khoảng trắng và dấu câu (giống máy chủ)
    return String(t || "").toLowerCase().replace(/[đ]/g, "d").replace(/[œ]/g, "o").replace(/[æ]/g, "a").normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC")
      .replace(/[\s!-\/:-@\[-`{-~·•…–—‘’“”。，、・！？（）《》「」]/g, "");
  }
  // Loại thiệp theo mã mẫu: cuoi | tn (thôi nôi 30–34) | sn (sinh nhật 35–39) | sk (sự kiện 40–44)
  function kindOf(id) {
    const n = parseInt(String(id || "").replace(/^mau-/, ""), 10);
    return n >= 30 && n <= 34 ? "tn" : n >= 35 && n <= 39 ? "sn" : n >= 40 && n <= 44 ? "sk" : "cuoi";
  }
  function badName(t) {
    const n = normName(t);
    return n.length < 2 || /^[0-9]+$/.test(n) || /^(.)\1+$/.test(n) || BAD_NAME_LIST.includes(n);
  }
  // Cùng cặp đôi = trùng cả 2 tên (bỏ dấu; cho phép đảo thứ tự) — giống máy chủ
  function sameCouple(g1, b1, g2, b2) {
    const a = normName(g1), b = normName(b1), c = normName(g2), d = normName(b2);
    if (!a || !b) return false;
    return (a === c && b === d) || (a === d && b === c);
  }

  /* ---------- Thiệp mẫu quảng bá (admin chọn) ---------- */
  async function getShowcase() {
    try {
      const { data, error } = await need().rpc("get_showcase");
      return (!error && data && typeof data === "object") ? data : {};
    } catch (_) { return {}; }
  }

  /* ---------- Sổ lưu bút ---------- */
  async function listWishes(cardId, before) {
    const { data, error } = await need().rpc("list_wishes", { p_card_id: cardId, p_limit: 30, p_before: before || null });
    if (error) throw new Error(error.message);
    return data || [];
  }
  async function hideWish(cardId, editKey, id, hidden) {
    const { error } = await need().rpc("hide_wish", { p_card_id: cardId, p_edit_key: editKey, p_id: id, p_hidden: hidden !== false });
    if (error) throw new Error(error.message);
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
    return !/CHƯA/i.test(CONFIG.PAY_ACC);
  }
  function zaloConfigured() {
    return !/CHƯA/i.test(CONFIG.ZALO_PHONE);
  }
  // Trạng thái thiệp (draft | paid) — dùng để tự nhận biết khi khách đã chuyển khoản
  async function cardStatus(cardId, editKey) {
    if (!cardId || !editKey) return null;
    const { data, error } = await need().rpc("get_card_status", { p_id: cardId, p_edit_key: editKey });
    if (!error) return data || null;
    const full = await loadForEditor(cardId, editKey);   // dự phòng khi chưa chạy SQL thanh toán
    return full ? full.status : null;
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

  // Đọc vị trí từ link Google Maps; link rút gọn được mở giúp bởi /api/resolve-map (chạy trên Vercel)
  const mapCache = new Map();
  async function resolveMapLink(raw) {
    const s = String(raw || "").trim();
    if (!/^https?:\/\//i.test(s)) return null;
    const local = parseMapLink(s);
    if (local && local.lat != null) return local;
    if (mapCache.has(s)) return mapCache.get(s);
    let out = local || null;
    try {
      const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const t = setTimeout(() => ctl && ctl.abort(), 15000);
      const r = await fetch("/api/resolve-map?v=4&url=" + encodeURIComponent(s), { signal: ctl && ctl.signal });
      clearTimeout(t);
      const j = await r.json();
      if (j && j.ok) out = j.lat != null ? { lat: j.lat, lng: j.lng } : (j.q ? Object.assign({ q: j.q }, j.cid ? { cid: String(j.cid) } : {}, j.ftid ? { ftid: String(j.ftid) } : {}) : out);
    } catch (_) {}
    mapCache.set(s, out);
    return out;
  }
  function validPin(p) {
    if (!p || typeof p !== "object") return null;
    if (p.lat != null && isFinite(p.lat) && isFinite(p.lng) && Math.abs(p.lat) <= 90 && Math.abs(p.lng) <= 180) return { lat: +p.lat, lng: +p.lng };
    if (typeof p.q === "string" && p.q.trim()) return Object.assign({ q: p.q.trim() },
      /^\d{5,25}$/.test(String(p.cid || "")) ? { cid: String(p.cid) } : {},
      /^0x[0-9a-f]+:0x[0-9a-f]+$/i.test(String(p.ftid || "")) ? { ftid: String(p.ftid) } : {});
    return null;
  }

  // ===== GÓI CƯỚC & TÀI KHOẢN KHÁCH =====
  const fmtVnd = (n) => Number(n || 0).toLocaleString("vi-VN").replace(/,/g, ".") + "đ";
  const ACC_LS = "tw_account";
  function getAccount() {
    try { const a = JSON.parse(localStorage.getItem(ACC_LS) || "null"); if (a && /^tk-[a-f0-9]{20}$/.test(a.id) && a.key) return a; } catch (_) {}
    return null;
  }
  function setAccount(acc) {
    try { localStorage.setItem(ACC_LS, JSON.stringify({ id: acc.id, key: acc.key })); } catch (_) {}
  }
  function ensureAccount() {
    let a = getAccount();
    if (!a) { a = { id: "tk-" + hex(10), key: hex(16) }; setAccount(a); }
    return a;
  }
  // ===== ĐĂNG NHẬP (Google / Facebook / Số điện thoại / Email) =====
  // Phương thức nào đã bật trên Supabase thì mới hiện nút
  let authSettingsP = null;
  function authProviders() {
    if (!authSettingsP) {
      authSettingsP = fetch(CONFIG.SUPABASE_URL + "/auth/v1/settings", { headers: { apikey: CONFIG.SUPABASE_ANON_KEY } })
        .then((r) => (r.ok ? r.json() : {})).then((j) => {
          const e = (j && j.external) || {};
          return { google: !!e.google, facebook: !!e.facebook, phone: !!e.phone, email: e.email !== false };
        }).catch(() => ({ google: false, facebook: false, phone: false, email: true }));
    }
    return authSettingsP;
  }
  async function authUser() {
    try { const { data } = await need().auth.getSession(); return (data && data.session && data.session.user) || null; }
    catch (_) { return null; }
  }
  function authLabel(u) {
    if (!u) return "";
    const m = u.user_metadata || {};
    return m.full_name || m.name || u.email || (u.phone ? "+" + String(u.phone).replace(/^\+/, "") : "") || "Tài khoản";
  }
  function backUrl() { return location.origin + location.pathname.replace(/[^/]*$/, "") + "tai-khoan.html"; }
  async function signInWith(provider) {
    const { error } = await need().auth.signInWithOAuth({ provider, options: { redirectTo: backUrl() } });
    if (error) throw new Error(/not enabled|unsupported/i.test(error.message) ? "Cách đăng nhập này chưa được bật" : error.message);
  }
  // Số VN 0xxxxxxxxx → +84xxxxxxxxx
  function normPhone(v) {
    let s = String(v || "").replace(/[^\d+]/g, "");
    if (/^0\d{9}$/.test(s)) s = "+84" + s.slice(1);
    else if (/^84\d{9}$/.test(s)) s = "+" + s;
    return /^\+\d{9,15}$/.test(s) ? s : "";
  }
  async function sendLoginCode(kind, value) {
    const opts = kind === "phone" ? { phone: normPhone(value) } : { email: String(value || "").trim(), options: { emailRedirectTo: backUrl() } };
    if (kind === "phone" && !opts.phone) throw new Error("Số điện thoại chưa đúng");
    if (kind === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(opts.email)) throw new Error("Email chưa đúng");
    const { error } = await need().auth.signInWithOtp(opts);
    if (error) throw new Error(/rate|seconds/i.test(error.message) ? "Gửi mã quá nhanh, chờ 1 phút rồi thử lại"
      : /provider|not enabled|unsupported/i.test(error.message) ? "Đăng nhập bằng " + (kind === "phone" ? "số điện thoại" : "email") + " chưa được bật" : error.message);
  }
  async function verifyLoginCode(kind, value, code) {
    const token = String(code || "").replace(/\D/g, "");
    const args = kind === "phone" ? { phone: normPhone(value), token, type: "sms" } : { email: String(value || "").trim(), token, type: "email" };
    const { error } = await need().auth.verifyOtp(args);
    if (error) throw new Error(/expired|invalid/i.test(error.message) ? "Mã không đúng hoặc đã hết hạn" : error.message);
  }
  async function signOut() { try { await need().auth.signOut(); } catch (_) {} }
  // Sau khi đăng nhập: lấy / gắn tài khoản thiệp, gộp thiệp trên máy này vào
  async function syncAuthAccount() {
    const u = await authUser();
    if (!u) return null;
    const local = getAccount();
    let acc = null;
    if (local) {
      const { data, error } = await need().rpc("auth_link_account", { p_acc_id: local.id, p_acc_key: local.key, p_device: deviceId() });
      if (!error && data && data.id) acc = data;
    }
    if (!acc) {
      const r = await need().rpc("auth_account", { p_device: deviceId() });
      if (!r.error && r.data && r.data.id) acc = r.data;
    }
    if (!acc) {
      const fresh = { id: "tk-" + hex(10), key: hex(16) };
      const { data, error } = await need().rpc("auth_link_account", { p_acc_id: fresh.id, p_acc_key: fresh.key, p_device: deviceId() });
      if (error) throw new Error(/function|schema/i.test(error.message) ? "Máy chủ chưa bật đăng nhập (chạy SQL đăng nhập)" : error.message);
      acc = data;
    }
    setAccount(acc);
    return acc;
  }
  // Lưu thiệp đang làm vào tài khoản (chỉ khi đã đăng nhập) → không mất khi đổi máy
  async function attachCardToAccount(cardId, cardKey) {
    try {
      if (!cardId || !cardKey || !(await authUser())) return false;
      const acc = getAccount() || await syncAuthAccount();
      if (!acc) return false;
      const { data } = await need().rpc("account_attach_card", { p_acc_id: acc.id, p_acc_key: acc.key, p_card_id: cardId, p_card_key: cardKey });
      return !!(data && data.ok);
    } catch (_) { return false; }
  }

  // Mã riêng của máy này (mỗi tài khoản dùng tối đa 2 máy)
  function deviceId() {
    try {
      let d = localStorage.getItem("tw_device");
      if (!/^d-[a-f0-9]{20}$/.test(d || "")) { d = "d-" + hex(10); localStorage.setItem("tw_device", d); }
      return d;
    } catch (_) { return "d-" + hex(10); }
  }
  const DEVICE_MSG = "Tài khoản này đã dùng trên 2 máy. Máy này cần được duyệt — hãy nhắn hỗ trợ thiepwedding.com kèm mã đơn để thêm máy.";
  function accountLink(acc) {
    acc = acc || getAccount();
    return acc ? `${siteBase()}/tai-khoan.html#tk=${acc.id}&k=${acc.key}` : "";
  }
  async function accountGet(acc) {
    acc = acc || getAccount();
    if (!acc) return null;
    const { data, error } = await need().rpc("account_get", { p_acc_id: acc.id, p_acc_key: acc.key, p_device: deviceId() });
    if (error) throw new Error(error.message || "Không tải được tài khoản");
    if (data && data.error === "device_limit") return { blocked: true };   // máy thứ 3 chưa được duyệt
    return data || null;
  }
  async function createOrder(plan, cardId, cardKey) {
    const acc = ensureAccount();
    const { data, error } = await need().rpc("create_order", {
      p_plan: plan, p_card_id: cardId || null, p_card_key: cardKey || null, p_acc_id: acc.id, p_acc_key: acc.key, p_device: deviceId()
    });
    if (data && data.error === "device_limit") throw new Error(DEVICE_MSG);
    if (data && data.error === "bad_names") throw new Error(BAD_NAMES_MSG);
    if (error) {
      if (/function .*create_order|could not find the function/i.test(error.message || "")) return { ok: false, error: "no_plans" };
      throw new Error(/forbidden/i.test(error.message || "") ? "Tài khoản trên máy này không khớp, hãy mở lại link quản lý tài khoản" : (error.message || "Không tạo được đơn"));
    }
    return data;
  }
  // Thiệp này được miễn phí theo gói đã mua cho cùng cặp đôi? / giá thiệp thêm?
  async function cardOffer(cardId, cardKey) {
    const acc = getAccount();
    if (!acc || !cardId || !cardKey) return null;
    const { data, error } = await need().rpc("card_offer", { p_acc_id: acc.id, p_acc_key: acc.key, p_card_id: cardId, p_card_key: cardKey });
    return error ? null : data;
  }
  // ===== DÙNG THỬ 3 NGÀY =====
  async function publishTrial(cardId, cardKey) {
    const { data, error } = await need().rpc("publish_trial", { p_id: cardId, p_edit_key: cardKey });
    if (error) throw new Error(/names_locked/.test(error.message) ? NAMES_LOCKED_MSG : (error.message || "Không xuất bản được"));
    if (data && data.error === "bad_names") throw new Error(BAD_NAMES_MSG);
    return data;
  }
  // ===== LINK RIÊNG CHO KHÁCH MỜI =====
  async function guestList(cardId, cardKey) {
    const { data, error } = await need().rpc("guest_list", { p_card: cardId, p_key: cardKey });
    if (error) throw new Error(error.message || "Không tải được danh sách khách");
    return data;
  }
  async function guestAdd(cardId, cardKey, names) {
    const { data, error } = await need().rpc("guest_add", { p_card: cardId, p_key: cardKey, p_names: names });
    if (error) throw new Error(error.message || "Không thêm được khách");
    return data;
  }
  async function guestDelete(cardId, cardKey, code) {
    const { data, error } = await need().rpc("guest_delete", { p_card: cardId, p_key: cardKey, p_code: code });
    if (error) throw new Error(error.message || "Không xoá được");
    return data;
  }
  async function getGuest(cardId, code) {
    if (!cardId || !code) return "";
    try {
      const { data, error } = await need().rpc("get_guest", { p_card: cardId, p_code: code });
      return error ? "" : (data || "");
    } catch (_) { return ""; }
  }
  // ===== NHẠC RIÊNG (MP3 / M4A ≤ 10MB) — lưu cùng thư mục ảnh của thiệp =====
  async function uploadMusic(cardId, file) {
    if (!cardId || !file) throw new Error("Thiếu thiệp hoặc file nhạc");
    if (file.size > 10 * 1024 * 1024) throw new Error("File nhạc tối đa 10MB");
    const ext = /\.m4a$/i.test(file.name) ? "m4a" : /\.aac$/i.test(file.name) ? "aac" : "mp3";
    const type = file.type && /^audio\//.test(file.type) ? file.type : (ext === "mp3" ? "audio/mpeg" : "audio/mp4");
    const buf = await file.arrayBuffer();
    const hash = await crypto.subtle.digest("SHA-256", buf);
    const hex = Array.from(new Uint8Array(hash)).map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 20);
    const path = `${cardId}/music-${hex}.${ext}`;
    const { error } = await need().storage.from(CONFIG.BUCKET).upload(path, new Blob([buf], { type }), {
      contentType: type, cacheControl: "31536000", upsert: false
    });
    if (error && !/exist|duplicate|409/i.test(String(error.message || "") + String(error.statusCode || ""))) {
      throw new Error(/mime|type|size|large/i.test(String(error.message)) ? "Máy chủ chưa cho tải nhạc (chạy SQL đợt 2) hoặc file quá lớn" : (error.message || "Không tải được nhạc"));
    }
    return need().storage.from(CONFIG.BUCKET).getPublicUrl(path).data.publicUrl;
  }
  // ===== TỰ ĐẶT TÊN LINK (Cao Cấp / Trọn Gói) =====
  async function setCardSlug(cardId, cardKey, slug) {
    const { data, error } = await need().rpc("set_card_slug", { p_id: cardId, p_edit_key: cardKey, p_slug: slug });
    if (error) throw new Error(error.message || "Không đổi được tên link");
    if (data && data.ok) { shortCache[cardId] = `${siteBase()}/${data.slug}`; return shortCache[cardId]; }
    throw new Error(data && data.error === "taken" ? "Tên link này đã có người dùng, hãy chọn tên khác"
      : data && data.error === "plan" ? "Tự đặt tên link dành cho Gói Cao Cấp / Trọn Gói"
      : "Tên link chỉ gồm chữ không dấu, số và dấu gạch ngang, ít nhất 2 từ (VD: hung-hien)");
  }
  async function activateWithCredits(cardId, cardKey) {
    const acc = getAccount();
    if (!acc) return { ok: false, error: "no_account" };
    const { data, error } = await need().rpc("account_activate_card", { p_acc_id: acc.id, p_acc_key: acc.key, p_card_id: cardId, p_card_key: cardKey, p_device: deviceId() });
    if (error) throw new Error(error.message || "Không kích hoạt được");
    if (data && data.error === "device_limit") throw new Error(DEVICE_MSG);
    if (data && data.error === "bad_names") throw new Error(BAD_NAMES_MSG);
    return data;
  }
  // ===== LINK NGẮN: www.thiepwedding.com/hung-hien-7k2p =====
  function slugWord(name) {
    const w = String(name || "").trim().split(/\s+/).pop() || "";
    return w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]/g, "");
  }
  function slugBase(cfg) {
    return [slugWord(cfg && cfg.groom), slugWord(cfg && cfg.bride)].filter(Boolean).join("-") || "thiep";
  }
  const shortCache = {};
  async function shortLink(cardId, editKey, cfg) {
    if (!cardId || !editKey) return "";
    if (shortCache[cardId]) return shortCache[cardId];
    const { data, error } = await need().rpc("card_slug", { p_id: cardId, p_edit_key: editKey, p_base: slugBase(cfg) });
    if (error || !data) return "";            // chưa chạy SQL link ngắn → dùng link dài
    return (shortCache[cardId] = `${siteBase()}/${data}`);
  }
  function paymentQrFor(code, amount) {
    return "https://img.vietqr.io/image/" + encodeURIComponent(CONFIG.PAY_BANK_ID) + "-" +
      encodeURIComponent(CONFIG.PAY_ACC) + "-compact.png?amount=" + Number(amount || 0) +
      "&addInfo=" + encodeURIComponent("THIEP " + code) + "&accountName=" + encodeURIComponent(CONFIG.PAY_HOLDER);
  }

  /* ---------- Dương lịch → Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức, múi giờ +7) ---------- */
  const LUNAR = (() => {
    const TZ = 7, PI = Math.PI, INT = Math.floor;
    function jdFromDate(dd, mm, yy) {
      const a = INT((14 - mm) / 12), y = yy + 4800 - a, m = mm + 12 * a - 3;
      let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
      if (jd < 2299161) jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
      return jd;
    }
    function newMoon(k) {
      const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
      let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
      Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
      const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
      const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
      const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
      let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
      C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
      C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
      C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
      C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
      C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
      C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
      const deltat = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
                             : -0.000278 + 0.000265 * T + 0.000262 * T2;
      return Jd1 + C1 - deltat;
    }
    function sunLong(jdn) {
      const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = PI / 180;
      const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
      const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
      let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
      DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
      let L = (L0 + DL) * dr;
      L = L - PI * 2 * INT(L / (PI * 2));
      return L;
    }
    const newMoonDay = (k) => INT(newMoon(k) + 0.5 + TZ / 24);
    const sunLongDay = (d) => INT(sunLong(d - 0.5 - TZ / 24) / PI * 6);
    function month11(yy) {
      const off = jdFromDate(31, 12, yy) - 2415021;
      const k = INT(off / 29.530588853);
      let nm = newMoonDay(k);
      if (sunLongDay(nm) >= 9) nm = newMoonDay(k - 1);
      return nm;
    }
    function leapOffset(a11) {
      const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
      let last, i = 1, arc = sunLongDay(newMoonDay(k + i));
      do { last = arc; i++; arc = sunLongDay(newMoonDay(k + i)); } while (arc !== last && i < 14);
      return i - 1;
    }
    function convert(dd, mm, yy) {
      const dayNumber = jdFromDate(dd, mm, yy);
      const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
      let monthStart = newMoonDay(k + 1);
      if (monthStart > dayNumber) monthStart = newMoonDay(k);
      let a11 = month11(yy), b11 = a11, lunarYear;
      if (a11 >= monthStart) { lunarYear = yy; a11 = month11(yy - 1); }
      else { lunarYear = yy + 1; b11 = month11(yy + 1); }
      const lunarDay = dayNumber - monthStart + 1;
      const diff = INT((monthStart - a11) / 29);
      let leap = false, lunarMonth = diff + 11;
      if (b11 - a11 > 365) {
        const lm = leapOffset(a11);
        if (diff >= lm) { lunarMonth = diff + 10; if (diff === lm) leap = true; }
      }
      if (lunarMonth > 12) lunarMonth -= 12;
      if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
      return { day: lunarDay, month: lunarMonth, year: lunarYear, leap };
    }
    const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    // "2026-07-03" → "Tức ngày 19 tháng 5 năm Bính Ngọ"
    return function lunarText(iso) {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
      if (!m) return "";
      const l = convert(+m[3], +m[2], +m[1]);
      return `Tức ngày ${l.day} tháng ${l.month}${l.leap ? " nhuận" : ""} năm ${CAN[(l.year + 6) % 10]} ${CHI[(l.year + 8) % 12]}`;
    };
  })();

  window.TW = {
    fmtVnd, getAccount, setAccount, ensureAccount, accountLink, accountGet, createOrder, activateWithCredits, paymentQrFor,
    resolveMapLink, validPin,
    siteBase,
    parseMapLink, isShortMapLink,
    countImages, deviceId, shortLink, slugBase, CONFIG, esc, safeSrc, newId, newKey, orderCode, getKey, setKey, withTimeout,
    authProviders, authUser, authLabel, signInWith, sendLoginCode, verifyLoginCode, signOut, syncAuthAccount, attachCardToAccount, normPhone, uploadMusic, setCardSlug, cardOffer, publishTrial, guestList, guestAdd, guestDelete, getGuest, lunarText: LUNAR, normName, badName, kindOf, sameCouple, NAMES_LOCKED_MSG, BAD_NAMES_MSG, saveCard, loadPublic, loadForEditor, submitRsvp, listRsvps, listWishes, hideWish, getShowcase, paymentQrUrl, paymentConfigured, zaloConfigured, cardStatus
  };
})();
