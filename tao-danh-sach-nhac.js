// =====================================================================
//  Vercel chạy file này mỗi lần cập nhật web.
//  Đọc mọi file nhạc trong thư mục "nhac" rồi ghi danh sách vào
//  nhac/danh-sach.json — trang tạo thiệp tự hiện các bài này.
//  Tên bài = tên file (bỏ đuôi .mp3). Không bao giờ làm hỏng bản cập nhật.
// =====================================================================
const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "nhac");
const AUDIO = /\.(mp3|m4a|aac|ogg|wav)$/i;

function slug(s) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "bai";
}

try {
  if (!fs.existsSync(DIR)) fs.mkdirSync(DIR);
  const used = new Set();
  const list = fs.readdirSync(DIR)
    .filter((f) => AUDIO.test(f) && !f.startsWith("."))
    .sort((a, b) => a.localeCompare(b, "vi"))
    .map((f) => {
      const name = f.normalize("NFC");
      const title = name.replace(AUDIO, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim();
      let id = "n-" + slug(title), k = 2;
      while (used.has(id)) id = "n-" + slug(title) + "-" + k++;
      used.add(id);
      return { id, title, file: "nhac/" + encodeURIComponent(f) };
    });
  fs.writeFileSync(path.join(DIR, "danh-sach.json"), JSON.stringify(list, null, 1));
  console.log("Danh sach nhac: " + list.length + " bai");
} catch (e) {
  console.log("Khong tao duoc danh sach nhac: " + e.message);
}
