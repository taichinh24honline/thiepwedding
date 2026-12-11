const $ = (id) => document.getElementById(id);
let selectedTemplate = "garden";
document.querySelectorAll(".template").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".template").forEach(x => x.classList.remove("active"));
  btn.classList.add("active"); selectedTemplate = btn.dataset.template;
  $("liveCard").className = "live-card " + selectedTemplate;
}));
function safeDate(value){
  if(!value) return null;
  const d = new Date(value + "T00:00:00");
  return Number.isNaN(d.getTime()) ? null : d;
}
function updatePreview(){
  $("pBride").textContent = $("bride").value || "Tên cô dâu";
  $("pGroom").textContent = $("groom").value || "Tên chú rể";
  $("pMessage").textContent = $("message").value;
  $("pVenue").textContent = $("venue").value;
  $("pTime").textContent = $("time").value;
  const d = safeDate($("date").value);
  $("pDate").textContent = d ? new Intl.DateTimeFormat("vi-VN",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(d) : "Ngày cưới";
  const map = $("map").value.trim();
  $("mapLink").hidden = !map;
  $("mapLink").href = map.startsWith("https://") || map.startsWith("http://") ? map : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(map);
  const music = $("music").value.trim();
  $("audio").src = music;
  const bank = $("bank").value.trim(), bankName = $("bankName").value.trim(), account = $("accountName").value.trim();
  $("giftDetails").textContent = bank ? `${bankName} · ${account} · ${bank}` : "Chưa thêm thông tin mừng cưới";
  $("giftQr").textContent = bank ? "QR minh họa\n" + bank.slice(-4) : "QR mừng cưới\nsẽ hiển thị tại đây";
  updateCountdown();
}
function updateCountdown(){
  const d = safeDate($("date").value);
  if(!d){$("countdown").textContent="Hẹn gặp bạn trong ngày vui!";return;}
  const target = new Date(d); const [h,m] = ($("time").value || "00:00").split(":").map(Number);
  target.setHours(h||0,m||0,0,0);
  const diff = target.getTime() - Date.now();
  if(diff <= 0){$("countdown").textContent="Ngày chung đôi đã đến!";return;}
  const days=Math.floor(diff/86400000), hours=Math.floor(diff%86400000/3600000);
  $("countdown").textContent=`Còn ${days} ngày ${hours} giờ đến ngày vui`;
}
$("inviteForm").addEventListener("submit", e => {e.preventDefault();updatePreview();});
["bride","groom","date","time","venue","map","message","music","bank","bankName","accountName"].forEach(id => $(id).addEventListener("input", updatePreview));
$("musicButton").addEventListener("click", async () => {
  const audio=$("audio");
  if(!audio.src){alert("Bạn hãy nhập link file nhạc MP3 trước.");return;}
  try{if(audio.paused){await audio.play();$("musicButton").textContent="♫ Tắt nhạc nền";}else{audio.pause();$("musicButton").textContent="♫ Bật nhạc nền";}}
  catch(e){alert("Không phát được file nhạc. Hãy kiểm tra link MP3 và quyền truy cập.");}
});
$("rsvpForm").addEventListener("submit", e => {
  e.preventDefault();
  $("rsvpStatus").textContent="Cảm ơn "+$("guestName").value+"! Đây là bản demo, phản hồi chưa được gửi đến chủ tiệc.";
});
$("shareButton").addEventListener("click", async () => {
  const shareData={title:"Thiệp cưới ThiepWedding",text:`Trân trọng kính mời bạn đến dự lễ cưới của ${$("bride").value} và ${$("groom").value}. Đây là bản xem trước ThiepWedding.` ,url:location.href};
  try{if(navigator.share) await navigator.share(shareData); else {await navigator.clipboard.writeText(location.href);alert("Đã sao chép địa chỉ trang demo.");}}
  catch(e){/* người dùng đóng hộp chia sẻ */}
});
updatePreview();
setInterval(updateCountdown,60000);
