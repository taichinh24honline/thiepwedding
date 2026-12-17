/* Nút Zalo nổi: nhỏ, kéo được tới mọi vị trí, có nút ✕ để ẩn, bấm vào mở Zalo hỗ trợ.
   Không hiện ở trang thiệp khách mời đang xem (view=1) và trang quản trị. */
(function () {
  var PHONE = "0878665588";
  var q = location.search;
  if (/[?&]view=1/.test(q) || /quan-tri/.test(location.pathname)) return;
  try { if (sessionStorage.getItem("tw_zalo_off") === "1") return; } catch (e) {}

  var SIZE = 46, M = 10, KEY = "tw_zalo_pos";
  var css = document.createElement("style");
  css.textContent =
    "#tw-zalo{position:fixed;z-index:350;width:" + SIZE + "px;height:" + SIZE + "px;touch-action:none;user-select:none;-webkit-user-select:none;transition:left .25s ease,top .25s ease;opacity:.92}" +
    "#tw-zalo.drag{transition:none;opacity:1}" +
    "#tw-zalo .z-btn{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#0068ff;color:#fff;font:700 13px/1 Arial,Helvetica,sans-serif;letter-spacing:-.2px;box-shadow:0 4px 14px rgba(0,80,200,.35);border:2px solid #fff;cursor:pointer;text-decoration:none;touch-action:none;-webkit-tap-highlight-color:transparent}" +
    "#tw-zalo .z-x{position:absolute;top:-7px;right:-7px;width:20px;height:20px;border-radius:50%;border:0;background:rgba(40,40,40,.72);color:#fff;font:600 12px/20px Arial,sans-serif;text-align:center;padding:0;cursor:pointer}" +
    "@media print{#tw-zalo{display:none}}" +
    "body.view-only-mode #tw-zalo{display:none}";
  document.head.appendChild(css);

  function mount() {
    if (document.getElementById("tw-zalo")) return;
    var el = document.createElement("div");
    el.id = "tw-zalo";
    el.innerHTML = '<a class="z-btn" href="https://zalo.me/' + PHONE + '" target="_blank" rel="noopener" draggable="false" aria-label="Nhắn Zalo hỗ trợ ' + PHONE + '" title="Nhắn Zalo hỗ trợ: ' + PHONE + '">Zalo</a>' +
      '<button class="z-x" type="button" aria-label="Ẩn nút Zalo">✕</button>';
    document.body.appendChild(el);

    var W = function () { return window.innerWidth; }, H = function () { return window.innerHeight; };
    var pos;
    try { pos = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!pos) pos = { side: "r", y: 0.72 };           // mặc định: bên phải, phía dưới
    function place(x, y) { el.style.left = x + "px"; el.style.top = y + "px"; }
    function clampY(y) { return Math.max(M + 8, Math.min(H() - SIZE - M - 8, y)); }
    function snap() {
      place(pos.side === "l" ? M : W() - SIZE - M, clampY(pos.y * H()));
    }
    snap();
    window.addEventListener("resize", snap);

    var sx, sy, ox, oy, moved = false, down = false, justDragged = false;
    var btn = el.querySelector(".z-btn");
    btn.addEventListener("pointerdown", function (e) {
      e.preventDefault();                       // chặn chọn chữ / kéo ảnh mặc định của trình duyệt
      down = true; moved = false; sx = e.clientX; sy = e.clientY;
      var r = el.getBoundingClientRect(); ox = r.left; oy = r.top;
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    });
    btn.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      moved = true; el.classList.add("drag");
      place(Math.max(0, Math.min(W() - SIZE, ox + dx)), clampY(oy + dy));
      e.preventDefault();
    });
    function end() {
      if (!down) return; down = false;
      if (!moved) return;                       // chạm nhẹ → để thẻ <a> tự mở Zalo
      justDragged = true; setTimeout(function () { justDragged = false; }, 350);
      el.classList.remove("drag");
      var r = el.getBoundingClientRect();
      pos = { side: r.left + SIZE / 2 < W() / 2 ? "l" : "r", y: r.top / H() };
      try { localStorage.setItem(KEY, JSON.stringify(pos)); } catch (_) {}
      snap();
    }
    btn.addEventListener("pointerup", end);
    btn.addEventListener("click", function (e) { if (justDragged) e.preventDefault(); });
    btn.addEventListener("dragstart", function (e) { e.preventDefault(); });
    btn.addEventListener("pointercancel", function () { moved = true; end(); });
    el.querySelector(".z-x").addEventListener("click", function () {
      el.remove();
      try { sessionStorage.setItem("tw_zalo_off", "1"); } catch (_) {}
    });
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
