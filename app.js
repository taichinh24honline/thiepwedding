
const $ = (id) => document.getElementById(id);

const templateSettings = {
  ivory: { flower: "✳", kicker: "WE ARE GETTING MARRIED" },
  rose: { flower: "❀", kicker: "A DAY FULL OF LOVE" },
  black: { flower: "✦", kicker: "AN ELEGANT CELEBRATION" },
  beige: { flower: "◌", kicker: "OUR SPECIAL DAY" },
  red: { flower: "囍", kicker: "LỄ THÀNH HÔN" },
  garden: { flower: "❀", kicker: "GROWING IN LOVE" }
};

let selectedTemplate = "ivory";

function selectTemplate(name) {
  if (!templateSettings[name]) return;

  selectedTemplate = name;

  document.querySelectorAll(".template-card").forEach((button) => {
    const active = button.dataset.template === name;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const card = $("liveCard");
  card.className = "live-card theme-" + name;

  $("previewFlower").textContent = templateSettings[name].flower;
  $("previewKicker").textContent = templateSettings[name].kicker;
}

document.querySelectorAll(".template-card").forEach((button) => {
  button.addEventListener("click", () => {
    selectTemplate(button.dataset.template);
    $("tao-thiep").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

function safeDate(value) {
  if (!value) return null;

  const date = new Date(value + "T00:00:00");

  return Number.isNaN(date.getTime()) ? null : date;
}

function updatePreview() {
  $("pBride").textContent = $("bride").value.trim() || "Tên cô dâu";
  $("pGroom").textContent = $("groom").value.trim() || "Tên chú rể";
  $("pMessage").textContent = $("message").value.trim();
  $("pVenue").textContent = $("venue").value.trim() || "Địa điểm tổ chức";
  $("pTime").textContent = $("time").value || "Thời gian sẽ cập nhật";

  const weddingDate = safeDate($("date").value);

  $("pDate").textContent = weddingDate
    ? new Intl.DateTimeFormat("vi-VN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(weddingDate)
    : "Ngày cưới sẽ cập nhật";

  const mapValue = $("map").value.trim();
  const mapLink = $("mapLink");

  if (mapValue) {
    if (/^https?:\/\//i.test(mapValue)) {
      mapLink.href = mapValue;
    } else {
      mapLink.href =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(mapValue);
    }

    mapLink.hidden = false;
  } else {
    mapLink.hidden = true;
    mapLink.removeAttribute("href");
  }

  const musicUrl = $("music").value.trim();
  const audio = $("audio");

  if (musicUrl && audio.src !== musicUrl) {
    audio.src = musicUrl;
  }

  if (!musicUrl) {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    $("musicButton").textContent = "♫ Bật nhạc nền";
  }

  const bank = $("bank").value.trim();
  const bankName = $("bankName").value.trim();
  const accountName = $("accountName").value.trim();

  if (bank) {
    $("giftDetails").textContent =
      [bankName, accountName, bank].filter(Boolean).join(" · ");

    $("giftQr").textContent =
      "QR minh họa\n" + bank.slice(-4);
  } else {
    $("giftDetails").textContent = "Chưa thêm thông tin mừng cưới";
    $("giftQr").textContent = "QR mừng cưới\nsẽ hiển thị tại đây";
  }

  updateCountdown();
}

function updateCountdown() {
  const weddingDate = safeDate($("date").value);

  if (!weddingDate) {
    $("countdown").textContent = "Hẹn gặp bạn trong ngày vui!";
    return;
  }

  const timeValue = $("time").value || "00:00";
  const [hours, minutes] = timeValue.split(":").map(Number);

  const target = new Date(weddingDate);
  target.setHours(hours || 0, minutes || 0, 0, 0);

  const difference = target.getTime() - Date.now();

  if (difference <= 0) {
    $("countdown").textContent = "Ngày chung đôi đã đến!";
    return;
  }

  const days = Math.floor(difference / 86400000);
  const remainingHours = Math.floor(
    (difference % 86400000) / 3600000
  );

  $("countdown").textContent =
    `Còn ${days} ngày ${remainingHours} giờ đến ngày vui`;
}

$("inviteForm").addEventListener("submit", (event) => {
  event.preventDefault();
  updatePreview();
});

[
  "bride",
  "groom",
  "date",
  "time",
  "venue",
  "map",
  "message",
  "music",
  "bank",
  "bankName",
  "accountName"
].forEach((id) => {
  $(id).addEventListener("input", updatePreview);
  $(id).addEventListener("change", updatePreview);
});

$("musicButton").addEventListener("click", async () => {
  const audio = $("audio");

  if (!audio.src) {
    alert("Bạn hãy nhập link file nhạc MP3 trước.");
    return;
  }

  try {
    if (audio.paused) {
      await audio.play();
      $("musicButton").textContent = "♫ Tắt nhạc nền";
    } else {
      audio.pause();
      $("musicButton").textContent = "♫ Bật nhạc nền";
    }
  } catch (error) {
    alert("Không phát được nhạc. Hãy kiểm tra link MP3.");
  }
});

$("rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const guestName = $("guestName").value.trim();

  if (!guestName) return;

  $("rsvpStatus").textContent =
    "Cảm ơn " + guestName +
    "! Đây là bản demo, phản hồi chưa được gửi đến chủ tiệc.";
});

$("shareButton").addEventListener("click", async () => {
  const shareData = {
    title: "Thiệp cưới ThiepWedding",
    text:
      "Trân trọng kính mời bạn đến dự lễ cưới của " +
      $("bride").value + " và " + $("groom").value + ".",
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      alert("Đã sao chép địa chỉ trang.");
    } else {
      alert("Trình duyệt chưa hỗ trợ chia sẻ tự động.");
    }
  } catch (error) {
    // Người dùng đóng cửa sổ chia sẻ.
  }
});

// Khởi tạo giao diện khi trang được mở.
selectTemplate(selectedTemplate);
updatePreview();

// Cập nhật đồng hồ đếm ngược mỗi phút.
setInterval(updateCountdown, 60000);
