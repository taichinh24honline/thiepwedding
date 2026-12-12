const templates = [
 {id:'ivory-gold',name:'Ivory Gold',tagline:'Thanh lịch · Sang trọng · Lãng mạn',desc:'Tông kem ngà, hoa trắng và điểm nhấn vàng champagne.',image:'assets/templates/ivory-gold.webp'},
 {id:'rose-romance',name:'Rose Romance',tagline:'Ngọt ngào · Dịu dàng · Lãng mạn',desc:'Sắc hồng phấn, hoa hồng và không khí cổ tích.',image:'assets/templates/rose-romance.webp'},
 {id:'black-luxury',name:'Black Luxury',tagline:'Đẳng cấp · Hiện đại · Quyến rũ',desc:'Nền đen huyền bí, ánh vàng và phong cách tiệc tối.',image:'assets/templates/black-luxury.webp'},
 {id:'korean-beige',name:'Korean Beige',tagline:'Nhẹ nhàng · Tối giản · Tinh tế',desc:'Màu be dịu, bố cục thoáng và vẻ đẹp Hàn Quốc.',image:'assets/templates/korean-beige.webp'},
 {id:'red-tradition',name:'Red Tradition',tagline:'Truyền thống · Trang trọng · May mắn',desc:'Sắc đỏ cưới Việt, họa tiết hoa và điểm nhấn vàng.',image:'assets/templates/red-tradition.webp'},
 {id:'garden-wedding',name:'Garden Wedding',tagline:'Tươi xanh · Tự nhiên · Lãng mạn',desc:'Khu vườn xanh, hoa trắng và ánh sáng tự nhiên.',image:'assets/templates/garden-wedding.webp'}
];
let selected = templates[0];
const $ = s => document.querySelector(s);
const grid = $('#templateGrid');
const previewModal = $('#previewModal');
const builderModal = $('#builderModal');
const toast = $('#toast');
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
function cardTemplate(t){return `<article class="template-card"><img src="${t.image}" alt="Thiệp cưới mẫu ${t.name}" loading="lazy"><div class="template-info"><h3>${t.name}</h3><p>${t.tagline}</p><div class="card-actions"><button class="btn btn-outline" data-preview="${t.id}">◎ Xem trước</button><button class="btn" data-create="${t.id}">＋ Tạo thiệp này</button></div></div></article>`}
grid.innerHTML=templates.map(cardTemplate).join('');
function getTemplate(id){return templates.find(t=>t.id===id)||templates[0]}
function openModal(el){el.classList.add('open');el.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeModal(el){el.classList.remove('open');el.setAttribute('aria-hidden','true');if(!document.querySelector('.modal.open'))document.body.style.overflow=''}
function invitationMarkup(t){return `<img class="invitation-art" src="${t.image}" alt="Thiệp cưới ${t.name}"><div class="invitation-details"><span class="eyebrow">SAVE THE DATE</span><h3>Minh Quân & Thu Hằng</h3><p>Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi trong ngày trọng đại.</p><div class="detail-rule"></div><div class="detail-box"><span>THỜI GIAN TỔ CHỨC</span><strong>10:30 · 20.12.2026</strong><p>Thứ Bảy · Ngày vui của chúng tôi</p></div><h3>Địa điểm tổ chức</h3><p>Trung tâm Tiệc cưới Trống Đồng<br>Hạ Long, Quảng Ninh</p><div class="detail-rule"></div><h3>Album kỷ niệm</h3><div class="gallery-mini"><img src="${t.image}" alt="Ảnh album"><img src="${t.image}" alt="Ảnh album"><img src="${t.image}" alt="Ảnh album"></div><h3>Mừng cưới</h3><p>Thông tin mừng cưới sẽ được cập nhật bởi chủ nhân thiệp.</p><p><i>Cảm ơn bạn đã dành tình cảm cho chúng tôi.</i></p></div>`}
function showPreview(id){selected=getTemplate(id);$('#modalTitle').textContent=selected.name;$('#invitationPage').innerHTML=invitationMarkup(selected);$('#createFromPreview').textContent='Tạo thiệp với mẫu này →';openModal(previewModal)}
function showBuilder(id){selected=getTemplate(id);$('#builderTitle').textContent='Mẫu '+selected.name;$('#builderImage').src=selected.image;$('#inviteForm').reset();openModal(builderModal)}
grid.addEventListener('click',e=>{const p=e.target.closest('[data-preview]');const c=e.target.closest('[data-create]');if(p)showPreview(p.dataset.preview);if(c)showBuilder(c.dataset.create)});
$('#createFromPreview').addEventListener('click',()=>{closeModal(previewModal);showBuilder(selected.id)});
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',()=>{closeModal(previewModal);closeModal(builderModal)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal(previewModal);closeModal(builderModal)}});
$('#inviteForm').addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.currentTarget);const groom=fd.get('groom'),bride=fd.get('bride'),date=fd.get('date'),time=fd.get('time'),venue=fd.get('venue'),address=fd.get('address'),message=fd.get('message');const dateText=date?new Date(date+'T00:00:00').toLocaleDateString('vi-VN'):'Chưa chọn ngày';let coverUrl='';const cover=fd.get('cover');if(cover&&cover.size)coverUrl=URL.createObjectURL(cover);const gallery=fd.getAll('gallery').filter(f=>f&&f.size).slice(0,6);const galleryHtml=gallery.length?gallery.map(f=>`<img src="${URL.createObjectURL(f)}" alt="Ảnh album">`).join(''):`<img src="${selected.image}" alt="Album"><img src="${selected.image}" alt="Album"><img src="${selected.image}" alt="Album">`;
$('#modalTitle').textContent='Thiệp của '+groom+' & '+bride;
$('#invitationPage').innerHTML=`${coverUrl?`<img class="invitation-art" src="${coverUrl}" alt="Ảnh bìa do khách tải lên">`:`<img class="invitation-art" src="${selected.image}" alt="Thiệp ${selected.name}">`}<div class="invitation-details"><span class="eyebrow">TRÂN TRỌNG KÍNH MỜI</span><h3>${escapeHtml(groom)} & ${escapeHtml(bride)}</h3><p>${escapeHtml(message||'Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi.')}</p><div class="detail-rule"></div><div class="detail-box"><span>NGÀY VUI</span><strong>${dateText}</strong><p>${escapeHtml(time||'')}</p></div><h3>Địa điểm tổ chức</h3><p>${escapeHtml(venue)}<br>${escapeHtml(address||'')}</p><div class="detail-rule"></div><h3>Album kỷ niệm</h3><div class="gallery-mini">${galleryHtml}</div><p>Cảm ơn bạn đã đến chung vui cùng chúng tôi.</p></div>`;
closeModal(builderModal);openModal(previewModal);notify('Đã tạo bản xem trước trên thiết bị này.');});
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('#year').textContent=new Date().getFullYear();
$('#menuBtn').addEventListener('click',()=>{document.querySelector('.topbar nav').classList.toggle('mobile-open');const nav=document.querySelector('.topbar nav');nav.style.display=nav.classList.contains('mobile-open')?'flex':'';nav.style.position='absolute';nav.style.top='66px';nav.style.left='0';nav.style.right='0';nav.style.padding='18px';nav.style.background='#fffdfb';nav.style.flexDirection='column';nav.style.boxShadow='0 12px 25px #0001'});
