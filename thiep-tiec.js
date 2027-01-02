/* =====================================================================
   THIỆP TIỆC — Thôi nôi (mẫu 30–34) · Sinh nhật (35–39) · Sự kiện (40–44)
   Dùng chung bộ máy của thiep-1.html (sửa thông tin, ảnh, nhạc, bản đồ,
   xác nhận tham dự, lưu bút, dùng thử, thanh toán). File này chỉ đổi
   giao diện bìa, chữ hiển thị và hiệu ứng theo từng loại thiệp.
   ===================================================================== */
(function () {
  "use strict";
  const A = "mau/";
  const img = (n, cls, extra) => `<img class="${cls || ""}" src="${A}${n}.webp" alt="" decoding="async" draggable="false"${extra || ""} />`;

  // ---------------- Danh sách mẫu ----------------
  const T = {
    // ----- THÔI NÔI -----
    "mau-30": { k: "tn", name: "Mây Hồng", fx: "flutter", fxImgs: ["buom-hong", "buom-hong-nho", "canh-hoa-2", "ngoi-sao-2"], burst: ["#f6a5bd", "#ffd1dc", "#ffe7a3", "#ffffff", "#f48fb1"],
      demo: { groom: "Trần Khánh An", nick: "Na", bride: "Anh Minh & Chị Hà" },
      cover: () => img("may-1", "d d-cl1") + img("may-2", "d d-cl2") + img("bong-bay-doi", "d d-bal") + img("buom-hong", "d d-bf1") + img("buom-hong-nho", "d d-bf2") + img("canh-hoa-1", "d d-fl1") + img("canh-hoa-2", "d d-fl2") + img("bang-ron-thiep-moi-thoi-noi", "d d-ban") + img("so-1-hoa", "d d-one") + img("vong-hoa", "d d-wreath"),
      hero: () => img("bang-ron-thiep-moi-thoi-noi", "h h-ban") + img("so-1-hoa", "h h-one") + img("vong-hoa", "h h-wreath") + img("buom-hong", "h h-bf") + img("bong-bay-doi", "h h-bal") },
    "mau-31": { k: "tn", name: "Bầu Trời Xanh", fx: "drift", fxImgs: ["may-1", "may-2", "ngoi-sao-3", "ngoi-sao-1"], burst: ["#8cc8f2", "#cfe8fb", "#ffe08a", "#ffffff", "#5fa8e0"],
      demo: { groom: "Nguyễn Minh Khang", nick: "Bin", bride: "Anh Tuấn & Chị Lan" },
      cover: () => img("may-1", "d d-cl1") + img("may-2", "d d-cl2") + img("may-1", "d d-cl3") + img("khinh-khi-cau", "d d-air") + img("ngoi-sao-4", "d d-st1") + img("ngoi-sao-3", "d d-st2") + img("ngoi-sao-2", "d d-st3") + img("tau-hoa", "d d-train") + img("bang-ron-tiec-thoi-noi-be", "d d-ban") + img("so-1-xanh", "d d-one"),
      hero: () => img("bang-ron-tiec-thoi-noi-be", "h h-ban") + img("so-1-xanh", "h h-one") + img("khinh-khi-cau", "h h-air") + img("may-2", "h h-cl") + img("tau-hoa", "h h-train") },
    "mau-32": { k: "tn", name: "Vườn Thú Nhỏ", fx: "flutter", fxImgs: ["canh-la", "buom-xanh", "ngoi-sao-2", "buom-hong-nho"], burst: ["#a8c98a", "#f3d27a", "#f6b49a", "#ffffff", "#7fae6e"],
      demo: { groom: "Lê Gia Bảo", nick: "Mochi", bride: "Anh Huy & Chị Thảo" },
      cover: () => img("canh-la", "d d-lf1") + img("canh-la", "d d-lf2") + img("huou-cao-co", "d d-gir") + img("su-tu", "d d-lion") + img("voi", "d d-ele") + img("tho", "d d-rab") + img("nai-ngu", "d d-deer") + img("buom-xanh", "d d-bf1") + img("bang-ron-mung-thoi-noi", "d d-ban") + img("so-1-vang-kim-tuyen", "d d-one") + img("vong-la", "d d-wreath"),
      hero: () => img("bang-ron-mung-thoi-noi", "h h-ban") + img("so-1-vang-kim-tuyen", "h h-one") + img("vong-la", "h h-wreath") + img("huou-cao-co", "h h-gir") + img("su-tu", "h h-lion") + img("tho", "h h-rab") },
    "mau-33": { k: "tn", name: "Gấu Bông Vàng", fx: "fall", fxImgs: ["ngoi-sao-4", "ngoi-sao-1", "ngoi-sao-3", "phao-giay-1"], burst: ["#e7c46a", "#f6e2a6", "#c9983f", "#ffffff", "#f3d27a"],
      demo: { groom: "Phạm Bảo Ngọc", nick: "Bơ", bride: "Anh Đức & Chị Vy" },
      cover: () => img("ngoi-sao-4", "d d-st1") + img("ngoi-sao-3", "d d-st2") + img("ngoi-sao-2", "d d-st3") + img("gau-bong", "d d-bear") + img("hop-qua-vang", "d d-gift") + img("hop-qua-xanh", "d d-gift2") + img("ruy-bang-xoan", "d d-rib") + img("bang-ron-be-tron-1-tuoi", "d d-ban") + img("so-1-vang-kim-tuyen", "d d-one"),
      hero: () => img("bang-ron-be-tron-1-tuoi", "h h-ban") + img("so-1-vang-kim-tuyen", "h h-one") + img("gau-bong", "h h-bear") + img("hop-qua-vang", "h h-gift") },
    "mau-34": { k: "tn", name: "Đu Quay Kẹo Ngọt", fx: "rise", fxImgs: ["bong-bay-doi", "chum-bong-bay", "phao-giay-2", "ngoi-sao-2"], burst: ["#f6a5bd", "#8cc8f2", "#ffe08a", "#b9e4c9", "#c8b6f2"],
      demo: { groom: "Võ Ngọc Hân", nick: "Kem", bride: "Anh Khoa & Chị My" },
      cover: () => img("day-co-1", "d d-bunt") + img("chum-bong-bay", "d d-bal") + img("bong-bay-doi", "d d-bal2") + img("vong-xoay-ngua-go", "d d-car") + img("banh-kem", "d d-cake") + img("cupcake", "d d-cup") + img("ngua-go", "d d-horse") + img("phao-giay-1", "d d-conf") + img("bang-ron-1st-birthday", "d d-ban") + img("so-1-soc-hong", "d d-one"),
      hero: () => img("day-co-2", "h h-bunt") + img("bang-ron-1st-birthday", "h h-ban") + img("so-1-soc-hong", "h h-one") + img("vong-xoay-ngua-go", "h h-car") + img("chum-bong-bay", "h h-bal") },

    // ----- SINH NHẬT SANG TRỌNG (theo 5 mẫu khách gửi) -----
    "mau-35": { k: "sn", name: "Ngà & Vàng", kick: "Thân mời bạn đến chung vui", tag: "Sắc ngà & ánh vàng", fx: "dust", dot: ["#d8b878", "#f1dcaa", "#b58b50"], burst: ["#d8b878", "#f1dcaa", "#b58b50", "#ffffff"],
      msg: "Một buổi tiệc ấm áp, nơi những khoảnh khắc đẹp được nâng niu như ánh vàng dịu nhẹ.", dress: ["#fffaf1", "#e9d6b0", "#b58b50", "#30251f"],
      cover: () => `<img class="d d-c1" src="mau/sn-goc-vang.svg" alt="" /><img class="d d-c2" src="mau/sn-goc-vang.svg" alt="" />` },
    "mau-36": { k: "sn", name: "Đêm Ánh Sao", kick: "You are cordially invited", tag: "Đêm tiệc ánh sao", fx: "twinkle", dot: ["#f3e3bd", "#d6b77a", "#ffffff"], burst: ["#d6b77a", "#f8f0e2", "#9fb4d6", "#ffffff"],
      msg: "Cùng tôi đón tuổi mới trong một đêm đặc biệt, thanh lịch và đầy cảm hứng.", dress: ["#111923", "#34445a", "#d6b77a", "#f8f0e2"],
      cover: () => `<img class="d d-s1" src="mau/sn-bui-sao.svg" alt="" /><img class="d d-s2" src="mau/sn-bui-sao.svg" alt="" /><i class="d d-moonglow"></i>` },
    "mau-37": { k: "sn", name: "Hồng Phấn", kick: "A little celebration", tag: "Dịu dàng sắc hồng", fx: "petal", dot: ["#e8a9ad", "#f6d0d0", "#c58e91"], burst: ["#e8a9ad", "#f6d0d0", "#c58e91", "#ffffff"],
      msg: "Một ngày sinh nhật ngọt ngào sẽ trọn vẹn hơn khi có bạn cùng sẻ chia.", dress: ["#fff5f4", "#f4dddd", "#c58e91", "#533b3c"],
      cover: () => `<img class="d d-r1" src="mau/sn-hong-net.svg" alt="" /><img class="d d-r2" src="mau/sn-hong-net.svg" alt="" />` },
    "mau-38": { k: "sn", name: "Xanh Ngọc", kick: "An evening to celebrate", tag: "Ngọc lục bảo", fx: "dust", dot: ["#b8a464", "#e3d6a3", "#9b8851"], burst: ["#9b8851", "#e3d6a3", "#3e6b55", "#ffffff"],
      msg: "Trân trọng mời bạn đến chung vui trong buổi tiệc thân mật, nơi niềm vui và những lời chúc hội tụ.", dress: ["#f4f3e9", "#dce4d8", "#9b8851", "#263b32"],
      cover: () => `<img class="d d-c1" src="mau/sn-goc-vang.svg" alt="" /><img class="d d-c2" src="mau/sn-goc-vang.svg" alt="" />` },
    "mau-39": { k: "sn", name: "Ngọc Trai", kick: "A special day, a beautiful memory", tag: "Ngọc trai & champagne", fx: "pearl", dot: ["#ffffff", "#f3e6d2", "#e6d2b4"], burst: ["#c6a77c", "#f3e6d2", "#ffffff", "#e6d2b4"],
      msg: "Hãy cùng lưu giữ một buổi tối đáng nhớ với những nụ cười, lời chúc và khoảnh khắc đẹp.", dress: ["#fffaf4", "#eee0cb", "#c6a77c", "#4a3a30"],
      cover: () => `<i class="d d-pearls"></i>` },

    // ----- SỰ KIỆN -----
    "mau-40": { k: "sk", name: "Khai Trương", fx: "fall", dot: ["#f0c770", "#ffe6a8", "#ffffff", "#e0a93c"], burst: ["#f0c770", "#ffe6a8", "#ffffff", "#c8202b"],
      demo: { evType: "Lễ Khai Trương", groom: "Ánh Dương Showroom", bride: "Công ty TNHH Nội thất Ánh Dương" },
      msg: "Chúng tôi trân trọng kính mời Quý khách đến tham dự Lễ khai trương và cùng chia vui trong ngày đặc biệt này.",
      schedule: [{ t: "08:30", n: "Đón khách" }, { t: "09:00", n: "Phát biểu khai mạc" }, { t: "09:20", n: "Nghi thức cắt băng khai trương" }, { t: "09:40", n: "Tham quan showroom & tiệc nhẹ" }],
      time: "09:00", welcome: "08:30", dress: ["#8e1c24", "#f0c770", "#ffffff", "#1b1b1b"],
      photoDeco: true,
      cover: () => `<svg class="d d-ribbon" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ptRib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0303c"/><stop offset=".45" stop-color="#b3141f"/><stop offset=".55" stop-color="#ff5a63"/><stop offset="1" stop-color="#8e0c15"/></linearGradient></defs><path d="M0 46 C120 30 280 30 400 46 L400 74 C280 58 120 58 0 74Z" fill="url(#ptRib)"/></svg>`
        + `<svg class="d d-bow" viewBox="0 0 200 140" aria-hidden="true"><defs><linearGradient id="ptBow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4b56"/><stop offset=".5" stop-color="#c0141f"/><stop offset="1" stop-color="#7d0a12"/></linearGradient></defs><path d="M100 62 C70 20 18 18 14 52 C10 86 64 86 100 70Z" fill="url(#ptBow)"/><path d="M100 62 C130 20 182 18 186 52 C190 86 136 86 100 70Z" fill="url(#ptBow)"/><path d="M92 70 L60 132 L78 126 L88 140 L100 76Z M108 70 L140 132 L122 126 L112 140 L100 76Z" fill="#a3101a"/><ellipse cx="100" cy="66" rx="15" ry="13" fill="#e02a35" stroke="#f0c770" stroke-width="2"/></svg>` },
    "mau-41": { k: "sk", name: "Hội Nghị", fx: "net", dot: ["#7fd3ff", "#bfe9ff", "#ffffff"], burst: ["#7fd3ff", "#ffffff", "#3d8bd9", "#d9f2ff"],
      demo: { evType: "Hội nghị khách hàng 2026", groom: "Kết Nối & Bứt Phá", bride: "Công ty Cổ phần Công nghệ Sao Việt" },
      msg: "Trân trọng kính mời Quý khách, Quý đối tác tham dự Hội nghị khách hàng thường niên — nơi cùng nhìn lại chặng đường đã qua và chia sẻ định hướng mới.",
      schedule: [{ t: "08:00", n: "Đón khách & đăng ký" }, { t: "08:30", n: "Khai mạc hội nghị" }, { t: "09:00", n: "Phiên chia sẻ & thảo luận" }, { t: "11:30", n: "Tiệc chiêu đãi & giao lưu" }],
      time: "08:30", welcome: "08:00", dress: ["#0f2a4a", "#ffffff", "#7fd3ff", "#2b2b2b"],
      cover: () => `<svg class="d d-geo" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="rgba(127,211,255,.35)" stroke-width="1"><path d="M-20 160 L180 40 L420 150"/><path d="M-20 560 L140 660 L420 520"/><circle cx="340" cy="110" r="70"/><circle cx="340" cy="110" r="100" stroke="rgba(127,211,255,.18)"/><circle cx="60" cy="600" r="90" stroke="rgba(127,211,255,.18)"/></g><g fill="#7fd3ff"><circle cx="180" cy="40" r="3"/><circle cx="140" cy="660" r="3"/><circle cx="270" cy="110" r="2.5"/><circle cx="60" cy="510" r="2.5"/></g></svg>` },
    "mau-42": { k: "sk", name: "Year End Party", fx: "glitter", dot: ["#ffffff", "#d9dbe6", "#f3d58a", "#b9bdd0"], burst: ["#ffffff", "#e6e6f0", "#f3d58a", "#9aa0b8"],
      demo: { evType: "Year End Party", groom: "Sao Việt Night 2026", bride: "Công ty Cổ phần Công nghệ Sao Việt" },
      msg: "Khép lại một năm nhiều dấu ấn, hãy cùng nhau thật rực rỡ trong đêm tiệc tất niên — cảm ơn vì đã luôn đồng hành!",
      schedule: [{ t: "18:00", n: "Đón khách & check-in" }, { t: "18:30", n: "Khai mạc & nhìn lại năm qua" }, { t: "19:00", n: "Vinh danh & bốc thăm trúng thưởng" }, { t: "19:30", n: "Tiệc & đêm nhạc" }],
      time: "18:30", welcome: "18:00", dress: ["#0b0b10", "#c0c4d6", "#f3d58a", "#ffffff"],
      cover: () => `<i class="d d-spot1"></i><i class="d d-spot2"></i><i class="d d-ball"></i>` },
    "mau-43": { k: "sk", name: "Gala Kỷ Niệm", fx: "dust", dot: ["#d8b878", "#f6e2b0", "#b58b50"], burst: ["#d8b878", "#f6e2b0", "#b58b50", "#ffffff"],
      demo: { evType: "Gala kỷ niệm thành lập", groom: "Hành Trình Vươn Xa", bride: "Tập đoàn Sao Việt", age: "10" },
      msg: "Mười năm — một hành trình được viết nên bởi niềm tin của Quý khách và đối tác. Trân trọng kính mời Quý vị đến chung vui trong đêm Gala kỷ niệm.",
      schedule: [{ t: "18:00", n: "Đón khách & thảm đỏ" }, { t: "18:45", n: "Khai mạc Gala" }, { t: "19:15", n: "Hành trình 10 năm" }, { t: "19:45", n: "Tiệc chiêu đãi & văn nghệ" }],
      time: "18:45", welcome: "18:00", dress: ["#1d1a16", "#d8b878", "#fffaf0", "#7a1f2b"],
      cover: () => `<svg class="d d-fan d-fan-t" viewBox="0 0 300 150" aria-hidden="true"><g fill="none" stroke="#c9a45c" stroke-width="1.2">${Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (i + 1) / 10; return `<path d="M150 150 L${(150 - Math.cos(a) * 140).toFixed(1)} ${(150 - Math.sin(a) * 140).toFixed(1)}"/>`; }).join("")}<path d="M10 150 A140 140 0 0 1 290 150"/><path d="M50 150 A100 100 0 0 1 250 150"/><path d="M90 150 A60 60 0 0 1 210 150"/></g></svg><svg class="d d-fan d-fan-b" viewBox="0 0 300 150" aria-hidden="true"><use href="#x"/><g fill="none" stroke="#c9a45c" stroke-width="1.2">${Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (i + 1) / 10; return `<path d="M150 150 L${(150 - Math.cos(a) * 140).toFixed(1)} ${(150 - Math.sin(a) * 140).toFixed(1)}"/>`; }).join("")}<path d="M10 150 A140 140 0 0 1 290 150"/><path d="M50 150 A100 100 0 0 1 250 150"/></g></svg>` },
    "mau-44": { k: "sk", name: "Tri Ân Khách Hàng", fx: "orb", dot: ["#f2b8ff", "#9fd4ff", "#ffffff"], burst: ["#f2b8ff", "#9fd4ff", "#ffffff", "#c79bff"],
      demo: { evType: "Đêm tri ân khách hàng", groom: "Thank You Night 2026", bride: "Công ty TNHH Mỹ phẩm Hoa Mai" },
      msg: "Cảm ơn Quý khách đã luôn tin yêu và đồng hành. Chúng tôi trân trọng kính mời Quý khách đến với đêm tri ân — cùng giới thiệu bộ sưu tập mới và nhiều quà tặng hấp dẫn.",
      schedule: [{ t: "18:30", n: "Đón khách & check-in" }, { t: "19:00", n: "Phát biểu tri ân" }, { t: "19:20", n: "Ra mắt bộ sưu tập mới" }, { t: "19:45", n: "Tiệc, âm nhạc & quà tặng" }],
      time: "19:00", welcome: "18:30", dress: ["#170f2e", "#c79bff", "#9fd4ff", "#ffffff"],
      cover: () => `<i class="d d-aur1"></i><i class="d d-aur2"></i><i class="d d-aur3"></i>` }
  };

  // ---------------- Mặc định theo loại ----------------
  const K = {
    tn: {
      label: "Thiệp thôi nôi", kick: "Thiệp mời thôi nôi", demoPhoto: "tn",
      msg: "Thấm thoắt đã tròn một năm kể từ ngày thiên thần nhỏ chào đời. Gia đình rất vui được đón bạn đến chung vui trong buổi tiệc thôi nôi của bé.",
      schedule: [{ t: "17:30", n: "Đón khách" }, { t: "18:00", n: "Khai tiệc" }, { t: "18:30", n: "Bé thổi nến & cắt bánh" }, { t: "19:00", n: "Chụp ảnh lưu niệm cùng bé" }],
      time: "18:00", welcome: "17:30"
    },
    sn: {
      label: "Thiệp sinh nhật", kick: "Happy Birthday", demoPhoto: "sn",
      demo: { groom: "Lê Ngọc Anh", bride: "Ngọc Anh", age: "30" },
      msg: "Một năm mới tuổi thật đáng nhớ khi có bạn cùng chung vui. Trân trọng mời bạn đến dự buổi tiệc sinh nhật ấm áp này.",
      schedule: [{ t: "18:30", n: "Đón khách & tiệc nhẹ" }, { t: "19:00", n: "Khai tiệc" }, { t: "19:30", n: "Cắt bánh & nâng ly" }, { t: "20:00", n: "Âm nhạc & giao lưu" }],
      time: "19:00", welcome: "18:30"
    },
    sk: {
      label: "Thiệp sự kiện", kick: "Thư mời", demoPhoto: "sk",
      msg: "Trân trọng kính mời Quý khách đến tham dự sự kiện của chúng tôi.",
      schedule: [{ t: "08:00", n: "Đón khách" }, { t: "08:30", n: "Khai mạc" }, { t: "09:00", n: "Chương trình chính" }, { t: "11:00", n: "Tiệc chiêu đãi" }],
      time: "08:30", welcome: "08:00"
    }
  };

  function kindOf(id) {
    const n = parseInt(String(id || "").replace(/^mau-/, ""), 10);
    return n >= 30 && n <= 34 ? "tn" : n >= 35 && n <= 39 ? "sn" : n >= 40 && n <= 44 ? "sk" : "cuoi";
  }
  const curId = () => document.documentElement.getAttribute("data-tpl") || "mau-1";
  const kind = () => kindOf(curId());
  const isParty = () => kind() !== "cuoi";
  const def = (id) => T[id || curId()] || null;
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (id) => document.getElementById(id);
  const short2 = (n) => { const w = String(n || "").trim().split(/\s+/).filter(Boolean); return w.length >= 2 ? w.slice(-2).join(" ") : w.join(" "); };

  const WEDDING_SAMPLE = ["Nguyễn Mạnh Hùng", "Trần Vũ Hiền"];
  const isSample = (c) => !c || !c.cardId || (c.groom === WEDDING_SAMPLE[0] && c.bride === WEDDING_SAMPLE[1]);

  // Ảnh minh hoạ tạm cho thiệp mẫu (sẽ thay bằng ảnh thật)
  const demoPhotos = (k) => (k === "sk" ? [1, 2, 3, 4] : [1, 2, 3, 4, 5, 6]).map((n) => new URL(`mau/pt-demo-${k}-${n}.webp?v=2`, location.href).href);   // thôi nôi & sinh nhật: ảnh thật

  // Thiệp mẫu / thiệp chưa có dữ liệu → điền nội dung mẫu đúng loại thiệp
  function prep(c) {
    if (!c) return c;
    const id = c.templateId || curId(), k = kindOf(id);
    if (k === "cuoi") return c;
    const d = T[id] || {}, kd = K[k];
    const wasSample = isSample(c);
    if (wasSample) {
      Object.assign(c, { nick: "", age: "", evType: "", ptMsg: "" }, kd.demo || {}, d.demo || {});
      if (k === "tn") c.age = "1";
      c.schedule = (d.schedule || kd.schedule).map((x) => ({ ...x }));
      c.time = d.time || kd.time; c.welcomeTime = d.welcome || kd.welcome;
      c.lunar = ""; c.date = "2027-01-23";
      const ph = demoPhotos(kd.demoPhoto);
      const isWedPhoto = (u) => !u || /anh-(mau|cuoi|cuoi3)-\d|anh-(chu-re|co-dau)/.test(String(u)) || /pt-demo-/.test(String(u));
      if (isWedPhoto(c.coverPhoto)) { c.coverPhoto = ph[0]; c.coverCrop = { scale: 1, x: 0, y: 0 }; }
      if (!Array.isArray(c.albumPhotos) || c.albumPhotos.every(isWedPhoto)) c.albumPhotos = ph.slice();
      c.parentGroom = ""; c.parentBride = "";
      const mus = { tn: ["n-thoi-noi-hop-nhac", "nhac/thoi-noi-hop-nhac.mp3", "Hộp Nhạc Ru Bé"], sn: ["n-sinh-nhat-piano", "nhac/sinh-nhat-piano.mp3", "Chúc Mừng Sinh Nhật (Piano)"], sk: ["n-da-tiec-sang-trong", "nhac/da-tiec-sang-trong.mp3", "Dạ Tiệc Sang Trọng"] }[k];
      if (mus && (!c.musicId || c.musicId === "50-nam")) { c.musicId = mus[0]; c.musicFile = mus[1]; c.musicTitle = mus[2]; }
      c.holderGroom = ""; c.holderBride = "";
    }
    return c;
  }

  // ---------------- Phông chữ riêng (chỉ tải khi mở thiệp tiệc) ----------------
  let fontsOn = false;
  function loadFonts() {
    if (fontsOn) return; fontsOn = true;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Quicksand:wght@500;600;700&family=Cormorant:ital,wght@0,500;0,600;1,500&display=swap";
    document.head.appendChild(l);
  }

  // ---------------- Đổi chữ cố định của thiệp cưới → chữ thiệp tiệc ----------------
  const RL = [
    ["#rsvp-anchor > .card-heading", { tn: "Thông tin buổi tiệc", sn: "Thông tin buổi tiệc", sk: "Thông tin sự kiện" }],
    ["#rsvp-anchor > div:nth-of-type(1)", { tn: "BUỔI TIỆC SẼ DIỄN RA VÀO LÚC:", sn: "BUỔI TIỆC SẼ DIỄN RA VÀO LÚC:", sk: "SỰ KIỆN SẼ DIỄN RA VÀO LÚC:" }],
    ["#rsvp-anchor .reception-slots > div:nth-child(2) .slot-label", { tn: "KHAI TIỆC", sn: "KHAI TIỆC", sk: "KHAI MẠC" }],
    ["#wd-countdown .wd-cd-title", { tn: "Đếm ngược đến tiệc thôi nôi của bé", sn: "Đếm ngược đến buổi tiệc", sk: "Đếm ngược đến sự kiện" }],
    ["[data-sec='venue'] > .card-heading", { tn: "Buổi tiệc tổ chức tại", sn: "Buổi tiệc tổ chức tại", sk: "Địa điểm tổ chức" }],
    ["#gmap-fallback span", { tn: "Xem vị trí trên Google Maps", sn: "Xem vị trí trên Google Maps", sk: "Xem vị trí trên Google Maps" }],
    ["[data-sec='dress'] > .card-heading:nth-of-type(2)", { tn: "Chương trình", sn: "Chương trình", sk: "Chương trình" }],
    ["[data-sec='gift'] > .card-heading", { tn: "Hộp quà mừng bé", sn: "Hộp quà mừng", sk: "Gửi lời chúc mừng" }],
    ["#guestbook .gb-sub", { tn: "Gửi lời chúc đến bé yêu", sn: "Gửi lời chúc mừng sinh nhật", sk: "Gửi lời chúc mừng sự kiện" }],
    ["#album-video .vid-title", { tn: "Video", sn: "Video", sk: "Video" }],
    ["#gb-wish", { tn: "Viết lời chúc gửi bé…", sn: "Viết lời chúc mừng sinh nhật…", sk: "Viết lời chúc của bạn…" }, "placeholder"],
    ["#guest-wish-inp", { tn: "Lời chúc gửi bé…", sn: "Lời chúc mừng sinh nhật…", sk: "Lời chúc gửi ban tổ chức…" }, "placeholder"],
    ["#gmap-frame", { tn: "Bản đồ", sn: "Bản đồ", sk: "Bản đồ" }, "title"],
    ["#album-video-frame", { tn: "Video", sn: "Video", sk: "Video" }, "title"],
    ["#cover-splash", { tn: "Bìa thiệp thôi nôi", sn: "Bìa thiệp sinh nhật", sk: "Bìa thư mời sự kiện" }, "aria-label"],
    [".ck-trial-note", null, "trial"]
  ];
  function relabel(k) {
    RL.forEach(([sel, map, attr]) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (attr === "trial") {
          if (!el.dataset.ptOrig) el.dataset.ptOrig = el.innerHTML;
          el.innerHTML = k === "cuoi" ? el.dataset.ptOrig : el.dataset.ptOrig.replace(/Tên cô dâu chú rể/g, "Tên trên thiệp");
          return;
        }
        const key = "ptOrig" + (attr ? attr.replace(/[^a-z]/gi, "") : "");
        if (attr) {
          if (!(key in el.dataset)) el.dataset[key] = el.getAttribute(attr) || "";
          el.setAttribute(attr, k === "cuoi" ? el.dataset[key] : map[k]);
        } else {
          if (!(key in el.dataset)) el.dataset[key] = el.textContent;
          el.textContent = k === "cuoi" ? el.dataset[key] : map[k];
        }
      });
    });
    // Màu dress code
    const dots = document.querySelectorAll("[data-sec='dress'] .color-dot");
    const d = def();
    dots.forEach((el, i) => {
      if (!("ptOrig" in el.dataset)) el.dataset.ptOrig = el.style.background;
      el.style.background = k !== "cuoi" && d && d.dress && d.dress[i] ? d.dress[i] : el.dataset.ptOrig;
    });
  }

  // ---------------- Nhãn trong khung "Sửa thông tin" ----------------
  const EL = {
    "ie-groom": { tn: "Tên của bé", sn: "Tên người mừng sinh nhật", sk: "Tên sự kiện / chủ đề" },
    "ie-bride": { tn: "Bố mẹ bé (người mời)", sn: "Người mời (thường là chính bạn)", sk: "Đơn vị tổ chức" },
    "ie-date": { tn: "Ngày tổ chức", sn: "Ngày tổ chức", sk: "Ngày tổ chức" },
    "ie-time": { tn: "Giờ khai tiệc", sn: "Giờ khai tiệc", sk: "Giờ khai mạc" },
    "ie-venue": { tn: "Địa chỉ tổ chức", sn: "Địa chỉ tổ chức", sk: "Địa chỉ tổ chức" },
    "ie-videoUrl": { tn: "Link video YouTube", sn: "Link video YouTube", sk: "Link video YouTube" }
  };
  const ES = {   // tiêu đề các mục
    0: { tn: "Thông tin bé", sn: "Người mừng sinh nhật", sk: "Thông tin sự kiện" },
    3: { tn: "Chương trình", sn: "Chương trình", sk: "Chương trình" },
    5: { tn: "Video", sn: "Video", sk: "Video" },
    6: { tn: "Tài khoản nhận quà mừng", sn: "Tài khoản nhận quà mừng", sk: "Tài khoản nhận quà mừng" }
  };
  function setLabelText(label, txt, k) {
    if (!label) return;
    const tn = [...label.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    if (!tn) return;
    if (!("ptOrig" in label.dataset)) label.dataset.ptOrig = tn.textContent;
    tn.textContent = k === "cuoi" ? label.dataset.ptOrig : txt;
  }
  function editor() {
    const k = kind();
    Object.keys(EL).forEach((id) => { const inp = $(id); if (inp) setLabelText(inp.closest("label"), EL[id][k], k); });
    const secs = document.querySelectorAll("#info-modal details.info-sec > summary");
    Object.keys(ES).forEach((i) => {
      const s = secs[i]; if (!s) return;
      const tn = [...s.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!tn) return;
      if (!("ptOrig" in s.dataset)) s.dataset.ptOrig = tn.textContent;
      tn.textContent = k === "cuoi" ? s.dataset.ptOrig : ES[i][k];
    });
    const lock = $("ie-name-lock");
    if (lock) { if (!lock.dataset.ptOrig) lock.dataset.ptOrig = lock.innerHTML; lock.innerHTML = k === "cuoi" ? lock.dataset.ptOrig : "🔒 Thiệp đã kích hoạt: tên trên thiệp chỉ sửa được <b>lỗi nhỏ</b> (dấu, hoa/thường, 1–2 chữ cái). Cần đổi hẳn tên, hãy liên hệ hỗ trợ."; }
    const g = $("ie-groom"), b = $("ie-bride");
    if (g) g.placeholder = k === "tn" ? "VD: Nguyễn Minh Khang" : k === "sn" ? "VD: Lê Ngọc Anh" : k === "sk" ? "VD: Ánh Dương Showroom" : "";
    if (b) b.placeholder = k === "tn" ? "VD: Anh Tuấn & Chị Lan" : k === "sn" ? "VD: Ngọc Anh" : k === "sk" ? "VD: Công ty TNHH Ánh Dương" : "";
    const msg = $("ie-ptMsg");
    if (msg) msg.placeholder = defMsg(curId());
    const ag = $("ie-age-lab");
    if (ag) ag.firstChild.textContent = k === "sk" ? "Kỷ niệm bao nhiêu năm (không bắt buộc)" : "Tuổi (không bắt buộc)";
  }

  const MSG = {
    names: { tn: "Vui lòng nhập tên của bé và tên bố mẹ bé", sn: "Vui lòng nhập tên người mừng sinh nhật và người mời", sk: "Vui lòng nhập tên sự kiện và đơn vị tổ chức" },
    date: { tn: "Vui lòng chọn ngày tổ chức", sn: "Vui lòng chọn ngày tổ chức", sk: "Vui lòng chọn ngày tổ chức" }
  };
  const msg = (key, fallback) => { const k = kind(); return k !== "cuoi" && MSG[key] ? MSG[key][k] : fallback; };

  const defMsg = (id) => { const d = T[id] || {}; return d.msg || (K[kindOf(id)] || {}).msg || ""; };

  // ---------------- Dữ liệu hiển thị ----------------
  const WD = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const MON = ["Tháng Một", "Tháng Hai", "Tháng Ba", "Tháng Tư", "Tháng Năm", "Tháng Sáu", "Tháng Bảy", "Tháng Tám", "Tháng Chín", "Tháng Mười", "Tháng Mười Một", "Tháng Mười Hai"];
  function dateParts(c) {
    const [y, m, d] = String(c.date || "2027-06-03").split("-").map((v) => parseInt(v, 10));
    const Y = y || 2027, M = m || 6, D = d || 3;
    const dt = new Date(Y, M - 1, D);
    const pad = (n) => String(n).padStart(2, "0");
    return { Y, M, D, wd: WD[dt.getDay()], mon: MON[M - 1], dot: `${pad(D)}.${pad(M)}.${Y}`, long: `${pad(D)} tháng ${pad(M)}, ${Y}` };
  }
  function displayName(c) {
    const k = kindOf(c.templateId || curId());
    if (k === "tn") return String(c.nick || "").trim() || short2(c.groom);
    return String(c.groom || "").trim();
  }
  function title(c) {
    const k = kindOf(c.templateId || curId());
    if (k === "tn") return `Thôi nôi bé ${displayName(c)} — Thiệp mời`;
    if (k === "sn") return `Sinh nhật ${String(c.groom || "").trim()} — Thiệp mời`;
    return `${String(c.evType || "Sự kiện").trim()} · ${String(c.groom || "").trim()} — Thư mời`;
  }

  // Tên dài tự thu nhỏ cho vừa 1–2 dòng
  function fit(el, maxPx, minPx, lines) {
    if (!el || !el.offsetWidth) return;
    el.style.fontSize = "";
    const cs = getComputedStyle(el);
    let fs = Math.min(maxPx || 999, parseFloat(cs.fontSize) || 40);
    const lh = () => parseFloat(getComputedStyle(el).lineHeight) || fs * 1.15;
    el.style.fontSize = fs + "px";
    let guard = 40;
    while (guard-- > 0 && fs > (minPx || 16) && (el.scrollWidth > el.clientWidth + 1 || el.offsetHeight > lh() * (lines || 2) + 2)) {
      fs -= 1.5; el.style.fontSize = fs + "px";
    }
  }

  // ---------------- Vẽ thiệp ----------------
  let lastDeco = "";
  function apply(id) {
    const k = kindOf(id), html = document.documentElement;
    html.setAttribute("data-kind", k);
    html.classList.toggle("pt", k !== "cuoi");
    relabel(k);
    if (k === "cuoi") { clearFx(); lastDeco = ""; return; }
    loadFonts();
    const d = T[id] || {};
    if (lastDeco !== id) {
      lastDeco = id;
      const cv = document.querySelector("#cover-splash .pt-cv-deco"), ph = document.querySelector("#cover-splash .pt-cv-photo");
      let pd = ph && ph.querySelector(".pt-cv-pdeco");
      if (ph && !pd) { pd = document.createElement("div"); pd.className = "pt-cv-pdeco"; ph.appendChild(pd); }
      if (d.photoDeco) { if (pd) pd.innerHTML = d.cover(); if (cv) cv.innerHTML = ""; }
      else { if (pd) pd.innerHTML = ""; if (cv) cv.innerHTML = d.cover ? d.cover() : ""; }
      const hd = $("pt-h-deco"); if (hd) hd.innerHTML = d.hero ? d.hero() : "";
      buildFx(d);
    }
  }

  function render(c, guest) {
    const id = c.templateId || curId(), k = kindOf(id);
    if (k === "cuoi") return;
    const d = T[id] || {}, kd = K[k], p = dateParts(c);
    const name = displayName(c), host = String(c.bride || "").trim();
    const note = String(c.coverNote || "Trân trọng kính mời").trim();
    const age = String(c.age || "").replace(/[^\d]/g, "").slice(0, 3);
    const time = String(c.time || kd.time || "18:00").trim();
    const kick = k === "sn" ? (d.kick || "Happy Birthday") : k === "sk" ? (String(c.evType || "").trim() || "Thư mời") : kd.kick;
    const set = (i, t) => { const el = $(i); if (el) el.textContent = t; };
    const setH = (i, h) => { const el = $(i); if (el) el.innerHTML = h; };

    // --- Bìa ---
    set("pt-cv-kick", kick);
    set("pt-cv-tag", d.tag ? d.tag : "");
    set("pt-cv-title", k === "sn" ? "Happy Birthday" : "");
    set("pt-cv-num", k === "tn" ? "1" : age);
    set("pt-cv-name", name);
    set("pt-cv-sub", k === "tn" ? `Bé ${String(c.groom || "").trim()} tròn 1 tuổi`
      : k === "sn" ? (age ? `Sinh nhật lần thứ ${age}` : "")
      : (host ? host : ""));
    set("pt-cv-msg", String(c.ptMsg || "").trim() || defMsg(id));
    set("pt-cv-date", `${time} · ${p.dot}`);
    set("pt-cv-meta", `${p.wd} · ${p.mon}`);
    const venue = String(c.venue || "").trim();
    const vName = venue.split(",")[0].trim();
    setH("pt-cv-place", vName ? `<strong>${E(vName)}</strong>${venue.length > vName.length ? "<br>" + E(venue.slice(vName.length).replace(/^\s*,\s*/, "")) : ""}` : "");
    const g = $("pt-cv-guest");
    if (g) { g.textContent = note; if (guest) { const b = document.createElement("b"); b.textContent = guest; g.appendChild(b); } }
    set("pt-open-t", k === "sk" ? "Mở thư mời" : "Mở thiệp");

    // --- Đầu trang ---
    const kicker = document.querySelector(".hero-section .hero-kicker span");
    if (kicker) kicker.textContent = k === "sn" ? (d.tag || "Happy Birthday") : kick;
    const tt = $("top-couple-title");
    if (tt) { tt.innerHTML = k === "sn" ? `<span class="pt-hb">Happy Birthday</span><span class="nm" data-ed="pt.name" data-ph="Tên">${E(name)}</span>` : `<span class="nm" data-ed="pt.name" data-ph="Tên">${E(name)}</span>`; if (typeof hpArmEditable === "function") hpArmEditable(tt); }
    set("pt-h-num", k === "tn" ? "1" : age);
    set("pt-h-sub", k === "tn" ? `Bé ${String(c.groom || "").trim()} · tròn 1 tuổi` : k === "sn" ? (age ? `Sinh nhật lần thứ ${age}` : "") : host);
    set("top-cover-sub", `${p.wd}, ${p.long} · ${time}`);

    // --- Lời mời ---
    set("pt-in-h", k === "sk" ? "Thư mời" : "Lời mời");
    set("pt-in-msg", String(c.ptMsg || "").trim() || defMsg(id));
    setH("pt-in-host", host ? (k === "tn" ? `Bố mẹ bé <b>${E(host)}</b><br>trân trọng kính mời` : k === "sk" ? `<b>${E(host)}</b><br>trân trọng kính mời` : `<b>${E(host)}</b> trân trọng kính mời`) : "Trân trọng kính mời");

    // Ẩn ngày âm lịch
    ["party-lunar", "ceremony-lunar"].forEach((i) => set(i, ""));
    document.title = title(c);
    // Hộp quà: chỉ hiện khi đã nhập số tài khoản (thiệp mẫu vẫn hiện để khách thấy)
    const hasAcc = String(c.accGroom || "").trim() || String(c.accBride || "").trim();
    const gsec = document.querySelector("[data-sec='gift']");
    if (gsec) gsec.classList.toggle("pt-hide", !hasAcc && (typeof isViewOnlyCard === "undefined" || isViewOnlyCard));
    if (k === "sn") setH("pt-cv-title", "Happy<br>Birthday");
    requestAnimationFrame(fitCover);
  }

  function fitCover() { if (isParty()) fit($("pt-cv-name"), 0, 20, kind() === "sk" ? 3 : 2); }
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", () => { clearTimeout(fitCover.t); fitCover.t = setTimeout(fitCover, 80); });
  let fcW = window.innerWidth;   // chỉ đo lại khi bề ngang đổi (lướt trang trên iPhone chỉ đổi chiều cao → không làm tên nhảy)
  window.addEventListener("resize", () => { if (window.innerWidth === fcW) return; fcW = window.innerWidth; clearTimeout(fitCover.r); fitCover.r = setTimeout(fitCover, 150); });

  // Bìa hiện sớm (trước khi tải xong thư viện)
  function early(c) {
    if (!c) return;
    const id = c.templateId || curId(), k = kindOf(id);
    if (k === "cuoi") return;
    document.documentElement.setAttribute("data-kind", k);
    document.documentElement.classList.add("pt");
    try { apply(id); render(Object.assign({ templateId: id }, c), ""); } catch (_) {}
  }

  // Hộp quà thiệp tiệc: 1 tài khoản
  function giftEntries(c, holderOf) {
    const host = String(c.bride || "").trim();
    return [{ key: "groom", title: kind() === "tn" ? `Gia đình bé ${displayName(c)}` : host || String(c.groom || ""), bank: c.bankGroom, acc: c.accGroom, holder: holderOf ? holderOf(c, "groom") : (c.holderGroom || ""), qrImage: c.qrGroom || "" }];
  }
  function cdDone(sameDay, days) {
    const k = kind();
    if (sameDay) return k === "sk" ? "Sự kiện diễn ra hôm nay!" : "Hôm nay là ngày vui!";
    return k === "sk" ? "Sự kiện đã diễn ra — cảm ơn Quý khách!" : "Cảm ơn bạn đã đến chung vui!";
  }

  // ---------------- Hiệu ứng nền ----------------
  let fxEl = null;
  function clearFx() { const f = $("pt-fx"); if (f) f.innerHTML = ""; const c = document.querySelector("#cover-splash .pt-cv-fx"); if (c) c.innerHTML = ""; }
  function rnd(seed) { let s = seed; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function particles(d, n, R) {
    let h = "";
    for (let i = 0; i < n; i++) {
      const x = (R() * 100).toFixed(1), dl = (-R() * 18).toFixed(1), du = (9 + R() * 10).toFixed(1), sz = (0.6 + R() * 0.9).toFixed(2), sw = ((R() - 0.5) * 60).toFixed(0);
      const st = `--x:${x}%;--dl:${dl}s;--du:${du}s;--sz:${sz};--sw:${sw}px;--y:${(R() * 100).toFixed(1)}%`;
      if (d.fxImgs) h += `<img class="p p-${d.fx}" style="${st}" src="${A}${d.fxImgs[i % d.fxImgs.length]}.webp" alt="" />`;
      else h += `<i class="p p-${d.fx}" style="${st};--c:${(d.dot || ["#fff"])[i % (d.dot || ["#fff"]).length]}"></i>`;
    }
    return h;
  }
  function buildFx(d) {
    const f = $("pt-fx"), cv = document.querySelector("#cover-splash .pt-cv-fx");
    if (!d || !d.fx) { clearFx(); return; }
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = reduce ? 0 : d.fx === "net" || d.fx === "orb" ? 9 : 14;
    if (f) f.innerHTML = particles(d, n, rnd(7));
    if (cv) cv.innerHTML = particles(d, Math.round(n * 0.8), rnd(31));
  }

  // Pháo giấy khi mở thiệp
  function onOpen() {
    const d = def(); if (!d) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = document.createElement("div");
    box.className = "pt-burst";
    const R = rnd(Date.now() % 9973), cols = d.burst || ["#fff"];
    let h = "";
    for (let i = 0; i < 46; i++) {
      const a = R() * Math.PI * 2, dist = 120 + R() * 260;
      const dx = Math.cos(a) * dist, dy = Math.sin(a) * dist - 120;
      const shape = i % 3 === 0 ? "r" : i % 3 === 1 ? "s" : "c";
      h += `<i class="${shape}" style="--dx:${dx.toFixed(0)}px;--dy:${dy.toFixed(0)}px;--r:${(R() * 720 - 360).toFixed(0)}deg;--c:${cols[i % cols.length]};--d:${(R() * 0.25).toFixed(2)}s"></i>`;
    }
    box.innerHTML = h;
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 3200);
  }

  const GB = {
    tn: [["Minh Anh", "Chúc bé luôn khoẻ mạnh, ăn ngoan chóng lớn và lúc nào cũng cười thật tươi nhé! 💕"], ["Cô Hạnh", "Mừng bé tròn 1 tuổi! Chúc cả nhà luôn bình an, hạnh phúc."], ["Hội bạn thân", "Thiên thần nhỏ đáng yêu quá! Hẹn gặp bé ở buổi tiệc nha 🎂"]],
    sn: [["Minh Anh", "Chúc mừng sinh nhật! Chúc bạn tuổi mới thật nhiều niềm vui, sức khoẻ và thành công 🎉"], ["Thu Trang", "Happy birthday! Mãi xinh đẹp và rạng rỡ như hôm nay nhé 💐"], ["Hội bạn thân", "Tuổi mới bùng nổ nha! Hẹn gặp ở bữa tiệc 🥂"]],
    sk: [["Anh Quân — Đối tác", "Chúc mừng sự kiện thành công tốt đẹp, chúc công ty ngày càng phát triển!"], ["Chị Lan", "Rất mong chờ được tham dự. Chúc chương trình thật ấn tượng!"], ["Phòng Kinh doanh", "Chúc mừng! Cảm ơn ban tổ chức đã gửi lời mời 🎉"]]
  };
  const gbSamples = () => (GB[kind()] || GB.sn).map(([name, wish], i) => ({ name, wish, created_at: Date.now() - [36e5, 864e5, 2 * 864e5][i] }));

  window.PT = { gbSamples,  T, K, kindOf, kind, isParty, def, prep, apply, render, early, editor, msg, title, giftEntries, cdDone, onOpen, displayName, defMsg, names: (id) => (T[id] || {}).name || "" };
})();
