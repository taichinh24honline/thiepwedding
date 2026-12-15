// =====================================================================
//  /api/nhac — danh sách bài trong thư mục "nhac" trên GitHub.
//  Chỉ cần tải MP3 vào thư mục nhac là trang tạo thiệp tự có bài mới
//  (cập nhật sau vài phút). Tên bài = tên file đã được làm gọn.
// =====================================================================
const REPO = "taichinh24honline/thiepwedding";
const AUDIO = /\.(mp3|m4a|aac|ogg|wav)$/i;

function slug(s) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "bai";
}
// "VÁY CƯỚI - ERIK x KAI ĐINH ..." → "Váy Cưới";  "MV LYRICS Cưới Nhau Đi ... ft ..." → "Cưới Nhau Đi ..."
function cleanTitle(file) {
  let t = file.normalize("NFC").replace(AUDIO, "").replace(/_+/g, " ");
  t = t.replace(/\([^)]*\)|\[[^\]]*\]/g, " ");
  t = t.replace(/^\s*((mv|lyrics?|official|audio|video|karaoke)\b[\s:|-]*)+/i, "");
  t = t.split(/\s+-\s+|\s+ft\.?\s+|\s+feat\.?\s+|\s*\|\s*/i)[0];
  t = t.replace(/\s+/g, " ").trim();
  if (!t) t = file.replace(AUDIO, "");
  const letters = t.replace(/[^\p{L}]/gu, "");
  if (letters && (letters === letters.toUpperCase() || letters === letters.toLowerCase())) {
    t = t.toLocaleLowerCase("vi").replace(/(^|\s)(\p{L})/gu, (m, a, b) => a + b.toLocaleUpperCase("vi"));
  }
  return t;
}

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/contents/nhac?ref=main`, {
      headers: { "User-Agent": "thiepwedding", Accept: "application/vnd.github+json" }
    });
    if (!r.ok) throw new Error("GitHub " + r.status);
    const items = await r.json();
    const used = new Set();
    const list = (Array.isArray(items) ? items : [])
      .filter((x) => x && x.type === "file" && AUDIO.test(x.name))
      .sort((a, b) => a.name.localeCompare(b.name, "vi"))
      .map((x) => {
        const title = cleanTitle(x.name);
        let id = "n-" + slug(x.name.replace(AUDIO, "")), k = 2;
        while (used.has(id)) id = "n-" + slug(x.name.replace(AUDIO, "")) + "-" + k++;
        used.add(id);
        return { id, title, file: "nhac/" + encodeURIComponent(x.name) };
      });
    // Lưu tạm 5 phút ở máy chủ Vercel; GitHub lỗi thì vẫn dùng bản cũ tới 7 ngày
    res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300, stale-while-revalidate=604800, stale-if-error=604800");
    res.statusCode = 200;
    res.end(JSON.stringify(list));
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    res.statusCode = 502;
    res.end(JSON.stringify({ error: String(e.message || e) }));
  }
};
