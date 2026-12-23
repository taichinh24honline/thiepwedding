/* thiepwedding.com — Ngôn ngữ thiệp: dịch chữ cố định trên thiệp khi khách xem.
   Tên, địa điểm, lời nhắn cô dâu chú rể tự gõ được giữ nguyên. */
(function () {
  var DATA = {"rows": [["Thiệp mời đám cưới", "Wedding Invitation", "婚礼请柬", "婚禮請柬", "청첩장", "結婚式招待状", "การ์ดเชิญงานแต่งงาน", "Faire-part de mariage"], ["Thiệp mời", "Invitation", "请柬", "請柬", "청첩장", "招待状", "การ์ดเชิญ", "Invitation"], ["Đám Cưới", "Wedding", "婚礼", "婚禮", "결혼식", "結婚式", "งานแต่งงาน", "Mariage"], ["Trân trọng kính mời", "We cordially invite you", "诚挚邀请您", "誠摯邀請您", "정중히 초대합니다", "謹んでご招待申し上げます", "ขอเรียนเชิญด้วยความเคารพ", "Nous avons l'honneur de vous inviter"], ["Mở thiệp", "Open invitation", "打开请柬", "打開請柬", "청첩장 열기", "招待状を開く", "เปิดการ์ด", "Ouvrir l'invitation"], ["THÂN MỜI", "WE INVITE", "诚邀", "誠邀", "", "", "ขอเชิญ", "NOUS INVITONS"], ["TRÂN TRỌNG BÁO TIN", "WE JOYFULLY ANNOUNCE", "谨此敬告", "謹此敬告", "기쁜 소식을 전합니다", "謹んでお知らせいたします", "ขอแจ้งข่าวดี", "NOUS AVONS LA JOIE D'ANNONCER"], ["QUÝ KHÁCH", "OUR DEAR GUESTS", "各位嘉宾", "各位嘉賓", "귀하를", "皆様を", "แขกผู้มีเกียรติ", "NOS CHERS INVITÉS"], ["Quý Gia Đình, Anh Chị và Bạn Bè", "Family and Friends", "各位亲朋好友", "各位親朋好友", "가족과 친구 여러분", "ご家族・ご友人の皆様", "ครอบครัวและเพื่อนทุกท่าน", "Famille et amis"], ["đến dự Lễ Thành Hôn của chúng tôi", "to celebrate our wedding", "莅临我们的婚礼", "蒞臨我們的婚禮", "저희 결혼식에 초대합니다", "私たちの結婚式へ", "มาร่วมงานแต่งงานของเรา", "à célébrer notre mariage"], ["ĐẾN DỰ LỄ THÀNH HÔN CỦA CHÚNG TÔI!", "TO OUR WEDDING CELEBRATION!", "莅临我们的婚礼！", "蒞臨我們的婚禮！", "저희 결혼식에 초대합니다!", "私たちの結婚式にご招待いたします！", "มาร่วมงานแต่งงานของเรา!", "À NOTRE MARIAGE !"], ["LỄ THÀNH HÔN CỦA CON CHÚNG TÔI", "THE WEDDING OF OUR CHILDREN", "儿女婚礼", "兒女婚禮", "저희 자녀의 결혼식", "私どもの子供の結婚式", "งานมงคลสมรสของบุตรของเรา", "LE MARIAGE DE NOS ENFANTS"], ["LỄ THÀNH HÔN ĐƯỢC CỬ HÀNH TẠI", "THE WEDDING CEREMONY WILL BE HELD AT", "婚礼仪式将于", "婚禮儀式將於", "결혼식 장소", "挙式会場", "พิธีมงคลสมรสจัดขึ้น ณ", "LA CÉRÉMONIE AURA LIEU À"], ["TIỆC CƯỚI SẼ DIỄN RA VÀO LÚC:", "THE RECEPTION WILL BEGIN AT:", "婚宴时间：", "婚宴時間：", "피로연 시간:", "披露宴の時間：", "งานเลี้ยงฉลองเริ่มเวลา:", "LA RÉCEPTION COMMENCERA À :"], ["TIỆC CƯỚI SẼ TỔ CHỨC TẠI", "THE RECEPTION WILL BE HELD AT", "婚宴地点", "婚宴地點", "피로연 장소", "披露宴会場", "งานเลี้ยงฉลองจัดขึ้น ณ", "LA RÉCEPTION AURA LIEU À"], ["TƯ GIA", "AT HOME", "寓所", "寓所", "자택", "自宅にて", "ณ บ้าน", "À LA MAISON"], ["Tiệc cưới", "Wedding reception", "婚宴", "婚宴", "피로연", "披露宴", "งานเลี้ยงฉลอง", "Réception"], ["Lễ cưới", "Wedding ceremony", "婚礼", "婚禮", "결혼식", "結婚式", "พิธีแต่งงาน", "Cérémonie"], ["Lễ Thành Hôn", "Wedding Ceremony", "结婚典礼", "結婚典禮", "결혼식", "結婚式", "พิธีมงคลสมรส", "Cérémonie de mariage"], ["Lễ Dạm Ngõ", "Engagement Visit", "提亲礼", "提親禮", "상견례", "両家顔合わせ", "พิธีสู่ขอ", "Visite de fiançailles"], ["Lễ Ăn Hỏi", "Engagement Ceremony", "订婚礼", "訂婚禮", "약혼식", "結納", "พิธีหมั้น", "Cérémonie de fiançailles"], ["Lễ Vu Quy", "Bride's Farewell Ceremony", "出阁礼", "出閣禮", "신부 측 예식", "新婦側の儀式", "พิธีส่งตัวเจ้าสาว", "Cérémonie chez la mariée"], ["Lễ Tân Hôn", "Groom's Wedding Ceremony", "迎亲礼", "迎親禮", "신랑 측 예식", "新郎側の儀式", "พิธีรับตัวเจ้าสาว", "Cérémonie chez le marié"], ["Nhà Trai", "Groom's Family", "男方", "男方", "신랑 측", "新郎家", "ฝ่ายเจ้าบ่าว", "Famille du marié"], ["Nhà Gái", "Bride's Family", "女方", "女方", "신부 측", "新婦家", "ฝ่ายเจ้าสาว", "Famille de la mariée"], ["Ông:", "Mr.:", "父：", "父：", "부:", "父：", "บิดา:", "M. :"], ["Bà:", "Mrs.:", "母：", "母：", "모:", "母：", "มารดา:", "Mme :"], ["Ông Bà", "Mr. & Mrs.", "父母", "父母", "부모님", "両親", "บิดามารดา", "M. et Mme"], ["Chú rể", "Groom", "新郎", "新郎", "신랑", "新郎", "เจ้าบ่าว", "Le marié"], ["Cô dâu", "Bride", "新娘", "新娘", "신부", "新婦", "เจ้าสาว", "La mariée"], ["Thông tin gia đình", "Our Families", "家庭信息", "家庭資訊", "양가 소개", "両家のご紹介", "ข้อมูลครอบครัว", "Nos familles"], ["Thông tin lễ cưới", "Wedding Details", "婚礼信息", "婚禮資訊", "예식 안내", "挙式のご案内", "รายละเอียดงานแต่งงาน", "Détails du mariage"], ["Thông tin tiệc cưới", "Reception Details", "婚宴信息", "婚宴資訊", "피로연 안내", "披露宴のご案内", "รายละเอียดงานเลี้ยง", "Détails de la réception"], ["Lịch trình ngày cưới", "Wedding Day Schedule", "婚礼流程", "婚禮流程", "예식 일정", "当日のスケジュール", "กำหนดการงานแต่งงาน", "Programme de la journée"], ["Lịch trình", "Schedule", "流程", "流程", "일정", "スケジュール", "กำหนดการ", "Programme"], ["Đón khách", "Guest welcome", "迎宾", "迎賓", "하객 맞이", "ゲスト受付", "ต้อนรับแขก", "Accueil des invités"], ["Khai tiệc", "Reception begins", "开席", "開席", "피로연 시작", "披露宴開始", "เริ่มงานเลี้ยง", "Début de la réception"], ["Nghi thức cưới", "Wedding ceremony", "婚礼仪式", "婚禮儀式", "결혼 예식", "挙式", "พิธีแต่งงาน", "Cérémonie"], ["Cắt bánh & nâng ly", "Cake cutting & toast", "切蛋糕举杯", "切蛋糕舉杯", "케이크 커팅 & 건배", "ケーキ入刀＆乾杯", "ตัดเค้กและดื่มอวยพร", "Gâteau & toast"], ["Văn nghệ", "Entertainment", "文艺表演", "文藝表演", "공연", "余興", "การแสดง", "Animations"], ["Kết thúc tiệc", "End of reception", "宴会结束", "宴會結束", "피로연 종료", "お開き", "จบงานเลี้ยง", "Fin de la réception"], ["Chương trình tiệc cưới", "Wedding program", "婚宴节目", "婚宴節目", "예식 순서", "披露宴プログラム", "กำหนดการงานเลี้ยง", "Programme du mariage"], ["Địa điểm", "Venue", "地点", "地點", "장소", "会場", "สถานที่", "Lieu"], ["Địa điểm tổ chức", "Venue", "举办地点", "舉辦地點", "예식 장소", "会場", "สถานที่จัดงาน", "Lieu de la célébration"], ["Chỉ đường", "Directions", "导航", "導航", "길찾기", "道案内", "นำทาง", "Itinéraire"], ["Mở trong Maps", "Open in Maps", "在地图中打开", "在地圖中打開", "지도에서 열기", "マップで開く", "เปิดในแผนที่", "Ouvrir dans Maps"], ["Xem vị trí tiệc cưới trên Google Maps", "See the venue on Google Maps", "在谷歌地图查看婚宴地点", "在 Google 地圖查看婚宴地點", "Google 지도에서 장소 보기", "Google マップで会場を見る", "ดูสถานที่จัดงานบน Google Maps", "Voir le lieu sur Google Maps"], ["Xem bản đồ", "View map", "查看地图", "查看地圖", "지도 보기", "地図を見る", "ดูแผนที่", "Voir la carte"], ["Thêm vào lịch", "Add to calendar", "添加到日历", "加入行事曆", "캘린더에 추가", "カレンダーに追加", "เพิ่มลงปฏิทิน", "Ajouter au calendrier"], ["Hẹn gặp bạn trong ngày vui!", "See you on our big day!", "期待在喜宴上与您相见！", "期待在喜宴上與您相見！", "기쁜 날 뵙겠습니다!", "当日お会いできるのを楽しみにしています！", "แล้วพบกันในวันสำคัญ!", "À très bientôt pour ce beau jour !"], ["Đếm ngược đến ngày trọng đại", "Counting down to our big day", "距离大喜之日还有", "距離大喜之日還有", "결혼식까지 남은 시간", "結婚式までのカウントダウン", "นับถอยหลังสู่วันสำคัญ", "Compte à rebours jusqu'au grand jour"], ["Ngày", "Days", "天", "天", "일", "日", "วัน", "Jours"], ["Giờ", "Hours", "时", "時", "시간", "時間", "ชั่วโมง", "Heures"], ["Phút", "Minutes", "分", "分", "분", "分", "นาที", "Minutes"], ["Giây", "Seconds", "秒", "秒", "초", "秒", "วินาที", "Secondes"], ["Ngày chung đôi", "Our big day", "大喜之日", "大喜之日", "우리의 날", "ふたりの記念日", "วันสำคัญของเรา", "Notre grand jour"], ["Hôm nay là ngày vui của chúng mình!", "Today is our wedding day!", "今天是我们的大喜之日！", "今天是我們的大喜之日！", "오늘은 저희의 결혼식 날입니다!", "今日は私たちの結婚式です！", "วันนี้คือวันแต่งงานของเรา!", "C'est aujourd'hui notre mariage !"], ["Album ảnh cưới", "Wedding Album", "婚纱相册", "婚紗相簿", "웨딩 앨범", "ウェディングアルバム", "อัลบั้มภาพแต่งงาน", "Album de mariage"], ["Album ảnh", "Photo Album", "相册", "相簿", "앨범", "アルバム", "อัลบั้มภาพ", "Album photo"], ["Vuốt để xem ảnh", "Swipe to see photos", "滑动查看照片", "滑動查看照片", "밀어서 사진 보기", "スワイプして写真を見る", "ปัดเพื่อดูภาพ", "Glissez pour voir les photos"], ["Video kỷ niệm", "Our Video", "纪念视频", "紀念影片", "기념 영상", "思い出のムービー", "วิดีโอความทรงจำ", "Notre vidéo"], ["Video cưới của bạn sẽ phát tại đây", "Your wedding video will play here", "您的婚礼视频将在此播放", "您的婚禮影片將在此播放", "웨딩 영상이 여기에서 재생됩니다", "ここで結婚式の動画が再生されます", "วิดีโองานแต่งงานจะเล่นที่นี่", "Votre vidéo de mariage s'affichera ici"], ["Mãi mãi\nbên nhau", "Forever\ntogether", "永远\n在一起", "永遠\n在一起", "영원히\n함께", "永遠に\nふたりで", "ตลอดไป\nด้วยกัน", "Pour toujours\nensemble"], ["Câu chuyện tình yêu", "Our Love Story", "爱情故事", "愛情故事", "우리의 사랑 이야기", "ふたりの物語", "เรื่องราวความรักของเรา", "Notre histoire d'amour"], ["Hành trình yêu thương", "Our Journey of Love", "爱的旅程", "愛的旅程", "사랑의 여정", "愛の歩み", "เส้นทางแห่งความรัก", "Notre chemin d'amour"], ["Chuyện của chúng mình", "Our Story", "我们的故事", "我們的故事", "우리의 이야기", "ふたりのストーリー", "เรื่องราวของเรา", "Notre histoire"], ["Our Love Story", "Our Love Story", "我们的爱情故事", "我們的愛情故事", "우리의 사랑 이야기", "ふたりの物語", "เรื่องราวความรักของเรา", "Notre histoire d'amour"], ["Gặp nhau", "We met", "相遇", "相遇", "만남", "出会い", "พบกัน", "La rencontre"], ["Yêu nhau", "In love", "相爱", "相愛", "연애", "恋人に", "ตกหลุมรัก", "Amoureux"], ["Về chung nhà", "Together forever", "喜结连理", "喜結連理", "하나 되는 날", "結婚", "ใช้ชีวิตคู่", "Unis pour toujours"], ["Về chung một nhà", "Tying the knot", "喜结连理", "喜結連理", "하나 되는 날", "結婚", "เริ่มต้นชีวิตคู่", "Unis pour la vie"], ["Lần đầu gặp gỡ", "First meeting", "初次相遇", "初次相遇", "첫 만남", "はじめての出会い", "พบกันครั้งแรก", "Notre rencontre"], ["Những tin nhắn đầu tiên", "The first messages", "最初的消息", "最初的訊息", "첫 메시지", "はじめてのメッセージ", "ข้อความแรก", "Les premiers messages"], ["Chính thức hẹn hò", "Officially dating", "正式交往", "正式交往", "공식 연애 시작", "交際スタート", "เริ่มคบกันอย่างเป็นทางการ", "Officiellement ensemble"], ["Chuyến đi đầu tiên", "Our first trip", "第一次旅行", "第一次旅行", "첫 여행", "はじめての旅行", "ทริปแรกของเรา", "Notre premier voyage"], ["Lời cầu hôn", "The proposal", "求婚", "求婚", "프러포즈", "プロポーズ", "การขอแต่งงาน", "La demande en mariage"], ["Khoảnh khắc hạnh phúc", "Happy moments", "幸福时刻", "幸福時刻", "행복한 순간", "幸せな瞬間", "ช่วงเวลาแห่งความสุข", "Moments de bonheur"], ["Tại nơi làm việc, chúng tôi bắt đầu quen biết...", "We first got to know each other at work...", "我们在工作中相识……", "我們在工作中相識……", "직장에서 처음 알게 되었어요...", "職場で出会いました…", "เรารู้จักกันครั้งแรกที่ทำงาน...", "Nous nous sommes rencontrés au travail..."], ["Cùng nhau vượt qua nhiều vui buồn, và luôn đồng hành...", "Through ups and downs, always side by side...", "一起经历风雨，始终相伴……", "一起經歷風雨，始終相伴……", "기쁨과 슬픔을 함께하며 늘 곁에...", "喜びも悲しみも分かち合い、いつも寄り添って…", "ผ่านทุกสุขทุกข์ไปด้วยกันเสมอ...", "Ensemble dans les joies comme dans les peines..."], ["Và hôm nay, chúng tôi quyết định cùng nhau xây dựng một gia đình hạnh phúc!", "And today, we have decided to build a happy family together!", "今天，我们决定携手共建幸福家庭！", "今天，我們決定攜手共建幸福家庭！", "그리고 오늘, 함께 행복한 가정을 이루기로 했습니다!", "そして今日、ふたりで幸せな家庭を築くことを決めました！", "และวันนี้ เราตัดสินใจสร้างครอบครัวที่มีความสุขด้วยกัน!", "Et aujourd'hui, nous avons décidé de fonder ensemble une famille heureuse !"], ["Một chiều mưa, hai người cùng trú dưới mái hiên quán cà phê nhỏ. Anh cho em mượn chiếc ô, em hẹn hôm sau sẽ trả — và câu chuyện bắt đầu từ đó.", "One rainy afternoon, we sheltered under the awning of a little café. He lent her his umbrella, she promised to return it the next day — and that is where our story began.", "一个下雨的午后，我们在小咖啡馆的屋檐下避雨。他把伞借给她，她约好第二天归还——故事就这样开始了。", "一個下雨的午後，我們在小咖啡館的屋簷下避雨。他把傘借給她，她約好第二天歸還——故事就這樣開始了。", "비 오는 어느 오후, 작은 카페 처마 밑에서 함께 비를 피했어요. 그가 우산을 빌려주고, 그녀는 다음 날 돌려주겠다고 약속했죠 — 그렇게 이야기가 시작되었어요.", "ある雨の午後、小さなカフェの軒下で一緒に雨宿りをしました。彼が傘を貸し、彼女は翌日返すと約束——そこから物語が始まりました。", "บ่ายวันหนึ่งที่ฝนตก เราหลบฝนใต้ชายคาร้านกาแฟเล็ก ๆ เขาให้เธอยืมร่ม เธอนัดว่าจะคืนในวันรุ่งขึ้น — และเรื่องราวของเราก็เริ่มต้นจากตรงนั้น", "Un après-midi pluvieux, nous nous sommes abrités sous l'auvent d'un petit café. Il lui a prêté son parapluie, elle a promis de le rendre le lendemain — et notre histoire a commencé."], ["Từ lời hỏi thăm vu vơ đến những cuộc trò chuyện kéo dài tới khuya. Mỗi tối, cả hai đều mong đến lúc được nhắn cho nhau.", "From casual hellos to conversations that lasted late into the night. Every evening, we both looked forward to texting each other.", "从随意的问候到聊到深夜的长谈。每个夜晚，我们都期待着给彼此发消息。", "從隨意的問候到聊到深夜的長談。每個夜晚，我們都期待著給彼此傳訊息。", "가벼운 안부에서 밤늦도록 이어진 대화까지. 매일 저녁, 서로에게 메시지 보낼 시간을 기다렸어요.", "何気ない挨拶から、夜更けまで続く会話へ。毎晩、メッセージを送り合う時間が待ち遠しかった。", "จากคำทักทายธรรมดา สู่บทสนทนาที่ยาวจนดึกดื่น ทุกค่ำเราต่างรอคอยเวลาที่จะได้ส่งข้อความหากัน", "De simples bonjours à des conversations jusque tard dans la nuit. Chaque soir, nous attendions avec impatience de nous écrire."], ["Một bó tulip đỏ và lời tỏ tình hơi vụng về đúng ngày Valentine. Em gật đầu, anh cười rạng rỡ như đứa trẻ.", "A bouquet of red tulips and a slightly clumsy confession on Valentine's Day. She said yes, and he beamed like a child.", "情人节那天，一束红色郁金香和一句有点笨拙的告白。她点了头，他笑得像个孩子。", "情人節那天，一束紅色鬱金香和一句有點笨拙的告白。她點了頭，他笑得像個孩子。", "발렌타인데이에 빨간 튤립 한 다발과 조금 서툰 고백. 그녀가 고개를 끄덕이자, 그는 아이처럼 환하게 웃었어요.", "バレンタインの日、赤いチューリップの花束と少し不器用な告白。彼女がうなずくと、彼は子どものように笑いました。", "ช่อทิวลิปสีแดงกับคำสารภาพรักเขิน ๆ ในวันวาเลนไทน์ เธอพยักหน้า เขายิ้มกว้างเหมือนเด็ก", "Un bouquet de tulipes rouges et une déclaration un peu maladroite le jour de la Saint-Valentin. Elle a dit oui, il a souri comme un enfant."], ["Cùng nhau ra biển, ngắm bình minh trên cát. Khoảnh khắc ấy cả hai hiểu rằng: chỉ cần ở bên nhau là đủ bình yên.", "Watching the sunrise together on the beach, we realised that simply being together was all the peace we needed.", "一起去海边，在沙滩上看日出。那一刻我们明白：只要在一起，就足够安心。", "一起去海邊，在沙灘上看日出。那一刻我們明白：只要在一起，就足夠安心。", "함께 바다에 가서 모래 위에서 일출을 보았어요. 그 순간 깨달았죠: 함께라면 그것만으로 충분히 평온하다는 걸.", "一緒に海へ行き、砂浜で日の出を眺めました。その瞬間、ふたりでいれば十分に穏やかだと気づきました。", "เราไปทะเลด้วยกัน ดูพระอาทิตย์ขึ้นบนผืนทราย ในวินาทีนั้นเราเข้าใจว่า แค่ได้อยู่ด้วยกันก็สงบสุขพอแล้ว", "Ensemble à la mer, à regarder le lever du soleil sur le sable. À cet instant, nous avons compris qu'être ensemble suffisait à notre bonheur."], ["Dưới ánh đèn Giáng sinh lung linh, anh quỳ xuống với chiếc nhẫn nhỏ. Em nói “Đồng ý” trong nước mắt hạnh phúc.", "Under the twinkling Christmas lights, he knelt down with a little ring. She said “Yes” through happy tears.", "在闪烁的圣诞灯光下，他拿着小小的戒指单膝跪地。她含着幸福的泪水说：“我愿意”。", "在閃爍的聖誕燈光下，他拿著小小的戒指單膝跪地。她含著幸福的淚水說：「我願意」。", "반짝이는 크리스마스 불빛 아래, 그는 작은 반지를 들고 무릎을 꿇었어요. 그녀는 행복의 눈물 속에 “네”라고 답했죠.", "きらめくクリスマスの灯りの下、彼は小さな指輪を手にひざまずきました。彼女は幸せの涙の中で「はい」と答えました。", "ใต้แสงไฟคริสต์มาสระยิบระยับ เขาคุกเข่าพร้อมแหวนวงเล็ก เธอตอบว่า “ตกลง” ทั้งน้ำตาแห่งความสุข", "Sous les lumières scintillantes de Noël, il s'est agenouillé avec une petite bague. Elle a dit « Oui » les larmes aux yeux."], ["Và hôm nay, chúng mình chính thức về chung một nhà. Cảm ơn bạn đã đến và cùng chia vui với chúng mình!", "And today, we officially become one family. Thank you for coming to celebrate with us!", "今天，我们正式结为夫妻。感谢您前来与我们分享喜悦！", "今天，我們正式結為夫妻。感謝您前來與我們分享喜悅！", "그리고 오늘, 저희는 정식으로 한 가족이 됩니다. 함께 축하해 주셔서 감사합니다!", "そして今日、私たちは正式に夫婦になります。一緒にお祝いしてくださりありがとうございます！", "และวันนี้ เราได้เป็นครอบครัวเดียวกันอย่างเป็นทางการ ขอบคุณที่มาร่วมแสดงความยินดีกับเรา!", "Et aujourd'hui, nous devenons officiellement une famille. Merci d'être venus partager notre joie !"], ["Xác nhận tham dự", "RSVP", "确认出席", "確認出席", "참석 여부 확인", "出欠のご連絡", "ยืนยันการเข้าร่วม", "Confirmer votre présence"], ["Quý vị vui lòng xác nhận", "Kindly confirm", "敬请确认", "敬請確認", "참석 여부를", "ご出欠を", "กรุณายืนยัน", "Merci de confirmer"], ["sự hiện diện để gia đình chúng tôi", "your attendance so that our family", "出席与否，以便我们", "出席與否，以便我們", "알려 주시면", "お知らせいただけますと", "การเข้าร่วมงาน เพื่อให้ครอบครัวของเรา", "votre présence afin que notre famille"], ["chuẩn bị chu đáo hơn!", "can prepare to welcome you!", "做好周到准备！", "做好周到準備！", "더욱 정성껏 준비하겠습니다!", "心を込めて準備いたします！", "เตรียมการต้อนรับได้ดียิ่งขึ้น!", "puisse mieux vous accueillir !"], ["Vui lòng xác nhận sự tham dự của bạn để chúng mình chuẩn bị đón tiếp một cách chu đáo nhất.", "Please let us know if you can attend so we can prepare to welcome you.", "请确认您是否出席，以便我们做好接待准备。", "請確認您是否出席，以便我們做好接待準備。", "참석 여부를 알려 주시면 정성껏 맞이할 준비를 하겠습니다.", "ご出欠をお知らせください。心を込めてお迎えの準備をいたします。", "กรุณายืนยันการเข้าร่วมงาน เพื่อให้เราเตรียมการต้อนรับได้อย่างดีที่สุด", "Merci de confirmer votre présence afin que nous puissions vous accueillir au mieux."], ["Sẽ tham dự", "Will attend", "会出席", "會出席", "참석합니다", "出席します", "เข้าร่วม", "Je serai présent(e)"], ["Không tham dự", "Can't attend", "无法出席", "無法出席", "불참합니다", "欠席します", "ไม่สามารถเข้าร่วม", "Je ne pourrai pas venir"], ["Có thể tham dự", "May attend", "可能出席", "可能出席", "참석 가능", "出席できるかも", "อาจเข้าร่วม", "Peut-être"], ["Họ và tên *", "Full name *", "姓名 *", "姓名 *", "이름 *", "お名前 *", "ชื่อ-นามสกุล *", "Nom complet *"], ["Số người tham dự", "Number of guests", "出席人数", "出席人數", "참석 인원", "出席人数", "จำนวนผู้เข้าร่วม", "Nombre de personnes"], ["Tên của bạn", "Your name", "您的名字", "您的名字", "이름", "お名前", "ชื่อของคุณ", "Votre nom"], ["Nhập tên của bạn…", "Enter your name…", "请输入您的名字…", "請輸入您的名字…", "이름을 입력하세요…", "お名前を入力…", "กรอกชื่อของคุณ…", "Saisissez votre nom…"], ["Gửi", "Send", "发送", "送出", "보내기", "送信", "ส่ง", "Envoyer"], ["Đóng", "Close", "关闭", "關閉", "닫기", "閉じる", "ปิด", "Fermer"], ["Đang gửi…", "Sending…", "发送中…", "傳送中…", "보내는 중…", "送信中…", "กำลังส่ง…", "Envoi…"], ["Gửi lời chúc", "Send your wishes", "送上祝福", "送上祝福", "축하 메시지 보내기", "お祝いメッセージ", "ส่งคำอวยพร", "Envoyer vos vœux"], ["Gửi lời chúc ♥", "Send wishes ♥", "送上祝福 ♥", "送上祝福 ♥", "축하 메시지 ♥", "メッセージを送る ♥", "ส่งคำอวยพร ♥", "Envoyer vos vœux ♥"], ["Gửi đôi lời chúc phúc đến cô dâu & chú rể", "Leave a message for the bride & groom", "为新郎新娘送上祝福", "為新郎新娘送上祝福", "신랑 신부에게 축하 메시지를 남겨 주세요", "新郎新婦へお祝いのメッセージを", "ส่งคำอวยพรถึงบ่าวสาว", "Laissez un mot aux mariés"], ["Sổ lưu bút", "Guestbook", "留言簿", "留言簿", "방명록", "ゲストブック", "สมุดอวยพร", "Livre d'or"], ["Viết lời chúc của bạn…", "Write your wishes…", "写下您的祝福…", "寫下您的祝福…", "축하 메시지를 적어 주세요…", "お祝いのメッセージを…", "เขียนคำอวยพรของคุณ…", "Écrivez vos vœux…"], ["Lời chúc gửi cô dâu chú rể...", "Your wishes for the couple...", "给新人的祝福...", "給新人的祝福...", "신랑 신부에게 축하 메시지...", "おふたりへのメッセージ...", "คำอวยพรถึงบ่าวสาว...", "Vos vœux pour les mariés..."], ["Lời chúc mẫu", "Sample wish", "示例祝福", "範例祝福", "예시 메시지", "サンプルメッセージ", "คำอวยพรตัวอย่าง", "Exemple de vœu"], ["Chúc hai bạn trăm năm hạnh phúc, sớm có thiên thần nhỏ nhé! 💕", "Wishing you a lifetime of happiness — and a little angel soon! 💕", "祝你们百年好合，早生贵子！💕", "祝你們百年好合，早生貴子！💕", "백년해로하시고 예쁜 아기천사도 곧 만나길! 💕", "末永くお幸せに、かわいい天使にも早く会えますように！💕", "ขอให้รักกันนาน ๆ และมีเจ้าตัวน้อยเร็ว ๆ นะ! 💕", "Tous nos vœux de bonheur, et bientôt un petit ange ! 💕"], ["Chúc mừng hạnh phúc hai cháu. Mong hai cháu luôn yêu thương, nhường nhịn nhau.", "Congratulations to you both. May you always love and care for each other.", "恭喜两个孩子，愿你们永远相亲相爱、互相包容。", "恭喜兩個孩子，願你們永遠相親相愛、互相包容。", "두 사람의 결혼을 축하해요. 늘 서로 사랑하고 아껴 주길.", "おふたりともおめでとう。いつまでも思いやり、愛し合ってね。", "ยินดีด้วยนะหลาน ๆ ขอให้รักและเข้าใจกันตลอดไป", "Félicitations à vous deux. Aimez-vous et prenez soin l'un de l'autre."], ["Cuối cùng cũng đến ngày này rồi! Happy wedding!", "The day has finally come! Happy wedding!", "终于等到这一天了！新婚快乐！", "終於等到這一天了！新婚快樂！", "드디어 이 날이 왔네요! 결혼 축하해요!", "ついにこの日が来たね！結婚おめでとう！", "ในที่สุดวันนี้ก็มาถึง! ยินดีด้วยนะ!", "Le grand jour est enfin arrivé ! Joyeux mariage !"], ["Gia đình chú Tư", "Uncle Tu's family", "四叔一家", "四叔一家", "넷째 삼촌 가족", "四番目の叔父の家族", "ครอบครัวคุณอาสี่", "La famille d'oncle Tu"], ["Hội bạn thân", "Best friends", "好友团", "好友團", "절친들", "親友一同", "แก๊งเพื่อนสนิท", "Les meilleurs amis"], ["Cảm ơn lời chúc của bạn ♥", "Thank you for your wishes ♥", "谢谢您的祝福 ♥", "謝謝您的祝福 ♥", "축하 메시지 감사합니다 ♥", "メッセージありがとうございます ♥", "ขอบคุณสำหรับคำอวยพร ♥", "Merci pour vos vœux ♥"], ["vừa xong", "just now", "刚刚", "剛剛", "방금", "たった今", "เมื่อสักครู่", "à l'instant"], ["Hộp quà mừng cưới", "Wedding Gift", "礼金", "禮金", "축의금", "ご祝儀", "ซองของขวัญ", "Cadeau de mariage"], ["Mừng cưới online", "Online wedding gift", "线上礼金", "線上禮金", "온라인 축의금", "オンラインご祝儀", "ส่งของขวัญออนไลน์", "Cadeau en ligne"], ["Mừng cưới", "Wedding gift", "礼金", "禮金", "축의금", "ご祝儀", "ของขวัญ", "Cadeau"], ["Gửi quà mừng cưới", "Send a wedding gift", "送上礼金", "送上禮金", "축의금 보내기", "ご祝儀を贈る", "ส่งของขวัญแต่งงาน", "Offrir un cadeau"], ["Nếu không thể đến chung vui,", "If you cannot join us,", "如果您无法前来，", "如果您無法前來，", "참석이 어려우시면", "ご出席が難しい場合は、", "หากไม่สามารถมาร่วมงานได้", "Si vous ne pouvez pas venir,"], ["quý vị có thể gửi lời chúc mừng", "you may send your congratulations", "可通过以下账户", "可透過以下帳戶", "아래 계좌로", "下記の口座へ", "สามารถส่งคำอวยพร", "vous pouvez envoyer vos félicitations"], ["đến chúng tôi qua tài khoản sau:", "via the account below:", "向我们送上祝福：", "向我們送上祝福：", "마음을 전해 주세요:", "お祝いをお送りいただけます：", "ผ่านบัญชีด้านล่าง:", "via le compte suivant :"], ["Ngân hàng:", "Bank:", "银行：", "銀行：", "은행:", "銀行：", "ธนาคาร:", "Banque :"], ["Ngân hàng", "Bank", "银行", "銀行", "은행", "銀行", "ธนาคาร", "Banque"], ["Số tài khoản:", "Account number:", "账号：", "帳號：", "계좌번호:", "口座番号：", "เลขบัญชี:", "Numéro de compte :"], ["Chủ tài khoản:", "Account holder:", "户名：", "戶名：", "예금주:", "口座名義：", "ชื่อบัญชี:", "Titulaire :"], ["Chưa nhập", "Not provided", "未填写", "未填寫", "미입력", "未入力", "ยังไม่ได้กรอก", "Non renseigné"], ["Xem mã QR", "View QR code", "查看二维码", "查看 QR 碼", "QR 코드 보기", "QRコードを見る", "ดู QR โค้ด", "Voir le QR code"], ["Mã QR mừng cưới", "Wedding gift QR code", "礼金二维码", "禮金 QR 碼", "축의금 QR 코드", "ご祝儀 QR コード", "QR โค้ดของขวัญ", "QR code cadeau"], ["Sao chép số tài khoản", "Copy account number", "复制账号", "複製帳號", "계좌번호 복사", "口座番号をコピー", "คัดลอกเลขบัญชี", "Copier le numéro de compte"], ["Sao chép", "Copy", "复制", "複製", "복사", "コピー", "คัดลอก", "Copier"], ["Đã sao chép STK", "Account number copied", "已复制账号", "已複製帳號", "계좌번호가 복사되었습니다", "口座番号をコピーしました", "คัดลอกเลขบัญชีแล้ว", "Numéro copié"], ["Chưa có số tài khoản", "No account number yet", "尚无账号", "尚無帳號", "계좌번호가 없습니다", "口座番号が未登録です", "ยังไม่มีเลขบัญชี", "Pas encore de numéro de compte"], ["Chưa có mã QR", "No QR code yet", "尚无二维码", "尚無 QR 碼", "QR 코드가 없습니다", "QRコード未登録", "ยังไม่มี QR โค้ด", "Pas encore de QR code"], ["(ẩn trên thiệp mẫu)", "(hidden on sample)", "（示例中隐藏）", "（範例中隱藏）", "(샘플에서 숨김)", "（サンプルでは非表示）", "(ซ่อนในตัวอย่าง)", "(masqué sur l'exemple)"], ["Chú rể", "Groom", "新郎", "新郎", "신랑", "新郎", "เจ้าบ่าว", "Le marié"], ["Cảm ơn Quý vị", "Thank you", "衷心感谢", "衷心感謝", "감사합니다", "ありがとうございます", "ขอบคุณทุกท่าน", "Merci"], ["đã luôn yêu thương và chúc phúc", "for your love and blessings", "一直以来的关爱与祝福", "一直以來的關愛與祝福", "늘 보내 주신 사랑과 축복에", "いつも愛と祝福をいただき", "ที่มอบความรักและคำอวยพร", "pour votre amour et vos bénédictions"], ["cho chúng tôi!", "to us!", "！", "！", "감사드립니다!", "感謝いたします！", "ให้เราเสมอมา!", "!"], ["Cảm ơn!", "Thank you!", "谢谢！", "謝謝！", "감사합니다!", "ありがとう！", "ขอบคุณ!", "Merci !"], ["Cảm ơn mọi người đã chung vui", "Thank you for celebrating with us", "感谢大家一起分享喜悦", "感謝大家一起分享喜悅", "함께 축하해 주셔서 감사합니다", "一緒にお祝いしてくださりありがとうございます", "ขอบคุณทุกคนที่มาร่วมยินดี", "Merci d'avoir partagé ce moment avec nous"], ["Kỷ niệm ngày cưới", "Wedding anniversary", "结婚纪念日", "結婚紀念日", "결혼기념일", "結婚記念日", "วันครบรอบแต่งงาน", "Anniversaire de mariage"], ["Trang phục dự tiệc", "Dress code", "着装建议", "服裝建議", "드레스 코드", "ドレスコード", "การแต่งกาย", "Code vestimentaire"], ["Dress code", "Dress code", "着装建议", "服裝建議", "드레스 코드", "ドレスコード", "การแต่งกาย", "Code vestimentaire"], ["Số đặc biệt  ·  Ngày chung đôi", "Special issue  ·  Our wedding day", "特别刊  ·  大喜之日", "特別刊  ·  大喜之日", "스페셜 에디션  ·  우리의 날", "特別号  ·  ふたりの記念日", "ฉบับพิเศษ  ·  วันแต่งงาน", "Numéro spécial  ·  Notre mariage"], ["Mừng Cưới Online", "Online Wedding Gift", "线上礼金", "線上禮金", "온라인 축의금", "オンラインご祝儀", "ของขวัญออนไลน์", "Cadeau en ligne"], ["Nhà trai", "Groom's family", "男方", "男方", "신랑 측", "新郎家", "ฝ่ายเจ้าบ่าว", "Côté marié"], ["Nhà gái", "Bride's family", "女方", "女方", "신부 측", "新婦家", "ฝ่ายเจ้าสาว", "Côté mariée"], ["Thiệp này chưa được kích hoạt, đã hết hạn dùng thử hoặc không còn tồn tại. Vui lòng liên hệ cô dâu chú rể để nhận lại đường dẫn.", "This invitation is not active yet, has expired, or no longer exists. Please contact the couple for a new link.", "此请柬尚未激活、试用已过期或已不存在。请联系新人获取新链接。", "此請柬尚未啟用、試用已過期或已不存在。請聯絡新人取得新連結。", "이 청첩장은 활성화되지 않았거나 만료되었거나 존재하지 않습니다. 신랑 신부에게 새 링크를 요청해 주세요.", "この招待状は未公開、期限切れ、または存在しません。新郎新婦に新しいリンクをお尋ねください。", "การ์ดนี้ยังไม่เปิดใช้งาน หมดอายุ หรือไม่มีอยู่แล้ว กรุณาติดต่อบ่าวสาวเพื่อขอลิงก์ใหม่", "Cette invitation n'est pas active, a expiré ou n'existe plus. Merci de contacter les mariés pour un nouveau lien."], ["Bản dùng thử · thiepwedding.com", "Trial version · thiepwedding.com", "试用版 · thiepwedding.com", "試用版 · thiepwedding.com", "체험판 · thiepwedding.com", "お試し版 · thiepwedding.com", "เวอร์ชันทดลอง · thiepwedding.com", "Version d'essai · thiepwedding.com"], ["Vui lòng nhập họ và tên", "Please enter your full name", "请输入您的姓名", "請輸入您的姓名", "이름을 입력해 주세요", "お名前を入力してください", "กรุณากรอกชื่อ-นามสกุล", "Veuillez saisir votre nom"], ["Vui lòng nhập tên của bạn", "Please enter your name", "请输入您的名字", "請輸入您的名字", "이름을 입력해 주세요", "お名前を入力してください", "กรุณากรอกชื่อของคุณ", "Veuillez saisir votre nom"], ["Vui lòng viết lời chúc", "Please write your wishes", "请写下您的祝福", "請寫下您的祝福", "축하 메시지를 적어 주세요", "メッセージを入力してください", "กรุณาเขียนคำอวยพร", "Veuillez écrire vos vœux"], ["Chưa gửi được, vui lòng thử lại", "Could not send, please try again", "发送失败，请重试", "傳送失敗，請重試", "전송하지 못했습니다. 다시 시도해 주세요", "送信できませんでした。もう一度お試しください", "ส่งไม่สำเร็จ กรุณาลองใหม่", "Échec de l'envoi, veuillez réessayer"], ["Chạm lại nút ♪ để phát nhạc", "Tap ♪ again to play music", "再次点击 ♪ 播放音乐", "再次點擊 ♪ 播放音樂", "♪ 버튼을 다시 눌러 음악을 재생하세요", "♪ をもう一度タップして音楽を再生", "แตะ ♪ อีกครั้งเพื่อเล่นเพลง", "Touchez ♪ à nouveau pour la musique"], ["Thiệp này đang tắt nhạc nền", "Background music is off for this invitation", "此请柬未开启背景音乐", "此請柬未開啟背景音樂", "이 청첩장은 배경음악이 꺼져 있습니다", "この招待状はBGMがオフです", "การ์ดนี้ปิดเพลงพื้นหลัง", "La musique est désactivée"], ["Đã tạm dừng nhạc", "Music paused", "音乐已暂停", "音樂已暫停", "음악 일시정지", "音楽を一時停止しました", "หยุดเพลงชั่วคราว", "Musique en pause"], ["Đã bật tự động trượt thiệp", "Auto-scroll on", "已开启自动滚动", "已開啟自動捲動", "자동 스크롤 켜짐", "自動スクロール オン", "เปิดการเลื่อนอัตโนมัติ", "Défilement automatique activé"], ["Đã tắt tự động trượt thiệp", "Auto-scroll off", "已关闭自动滚动", "已關閉自動捲動", "자동 스크롤 꺼짐", "自動スクロール オフ", "ปิดการเลื่อนอัตโนมัติ", "Défilement automatique désactivé"], ["Đã tải file lịch cưới", "Calendar file downloaded", "已下载日历文件", "已下載行事曆檔案", "캘린더 파일을 다운로드했습니다", "カレンダーファイルをダウンロードしました", "ดาวน์โหลดไฟล์ปฏิทินแล้ว", "Fichier calendrier téléchargé"], ["Đây là thiệp mẫu — thiệp thật sẽ sao chép số tài khoản của bạn", "This is a sample — real invitations copy your account number", "这是示例请柬——正式请柬会复制您的账号", "這是範例請柬——正式請柬會複製您的帳號", "샘플 청첩장입니다 — 실제 청첩장에서는 계좌번호가 복사됩니다", "サンプルです — 本番では口座番号がコピーされます", "นี่คือการ์ดตัวอย่าง — การ์ดจริงจะคัดลอกเลขบัญชีของคุณ", "Ceci est un exemple — la vraie invitation copiera votre numéro"], ["Đếm ngược đến ngày chung đôi", "Counting down to our wedding day", "距离我们的婚礼还有", "距離我們的婚禮還有", "결혼식까지 남은 시간", "結婚式までのカウントダウン", "นับถอยหลังสู่วันแต่งงาน", "Compte à rebours jusqu'à notre mariage"], ["Xem thêm lời chúc", "See more wishes", "查看更多祝福", "查看更多祝福", "메시지 더 보기", "メッセージをもっと見る", "ดูคำอวยพรเพิ่มเติม", "Voir plus de vœux"], ["Gửi xác nhận", "Send reply", "提交回复", "提交回覆", "답변 보내기", "回答を送信", "ส่งการยืนยัน", "Envoyer ma réponse"], ["Thiệp chưa mở được", "This invitation is not available", "请柬暂时无法打开", "請柬暫時無法打開", "청첩장을 열 수 없습니다", "招待状を開けません", "ยังเปิดการ์ดไม่ได้", "Invitation indisponible"]], "wd": {"vi": ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"], "en": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "zh": ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"], "tw": ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"], "ko": ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"], "ja": ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"], "th": ["วันอาทิตย์", "วันจันทร์", "วันอังคาร", "วันพุธ", "วันพฤหัสบดี", "วันศุกร์", "วันเสาร์"], "fr": ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"]}, "wds": {"en": ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], "zh": ["一", "二", "三", "四", "五", "六", "日"], "tw": ["一", "二", "三", "四", "五", "六", "日"], "ko": ["월", "화", "수", "목", "금", "토", "일"], "ja": ["月", "火", "水", "木", "金", "土", "日"], "th": ["จ", "อ", "พ", "พฤ", "ศ", "ส", "อา"], "fr": ["L", "M", "M", "J", "V", "S", "D"]}, "mon": {"en": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], "fr": ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], "th": ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"]}};
  var LANGS = [
    { code: "vi", label: "Tiếng Việt", native: "Tiếng Việt" },
    { code: "zh", label: "Tiếng Trung (Giản thể)", native: "简体中文", html: "zh-CN" },
    { code: "tw", label: "Tiếng Trung (Phồn thể)", native: "繁體中文", html: "zh-TW" },
    { code: "en", label: "Tiếng Anh", native: "English" },
    { code: "ko", label: "Tiếng Hàn", native: "한국어" },
    { code: "ja", label: "Tiếng Nhật", native: "日本語" },
    { code: "th", label: "Tiếng Thái", native: "ภาษาไทย" },
    { code: "fr", label: "Tiếng Pháp", native: "Français" }
  ];
  var IDX = { vi: 0, en: 1, zh: 2, tw: 3, ko: 4, ja: 5, th: 6, fr: 7 };
  var LOC = { en: "en", zh: "zh-CN", tw: "zh-TW", ko: "ko", ja: "ja", th: "th", fr: "fr", vi: "vi" };
  var lang = "vi";
  var norm = function (s) { return String(s).replace(/\s+/g, " ").trim(); };
  var low = function (s) { return norm(s).toLocaleLowerCase("vi"); };
  var MAP = {};
  DATA.rows.forEach(function (r) { MAP[low(r[0])] = r; });
  var isCaps = function (s) { return s === s.toLocaleUpperCase("vi") && s !== s.toLocaleLowerCase("vi"); };
  var latin = function () { return lang === "en" || lang === "fr"; };
  var up = function (orig, t) { return isCaps(orig) && latin() ? t.toLocaleUpperCase(LOC[lang]) : t; };
  var pad = function (n) { return String(n); };

  // ---- ngày tháng ----
  var WDV = ["chủ nhật", "thứ hai", "thứ ba", "thứ tư", "thứ năm", "thứ sáu", "thứ bảy"];
  var WD_RE = /(chủ nhật|thứ hai|thứ ba|thứ tư|thứ năm|thứ sáu|thứ bảy|thứ 2|thứ 3|thứ 4|thứ 5|thứ 6|thứ 7)/i;
  function wdIndex(w) {
    w = w.toLocaleLowerCase("vi");
    var i = WDV.indexOf(w); if (i >= 0) return i;
    var m = w.match(/thứ (\d)/); return m ? (+m[1] - 1) % 7 : -1;
  }
  function wdName(i) { return DATA.wd[lang][i]; }
  function monthName(m) {
    m = +m;
    if (DATA.mon[lang]) return DATA.mon[lang][m - 1];
    if (lang === "ko") return m + "월";
    return m + "月";
  }
  function cap1(s) { return s.charAt(0).toLocaleUpperCase(LOC[lang]) + s.slice(1); }
  function fDate(d, m, y) {
    d = +d; m = +m;
    if (lang === "en") return DATA.mon.en[m - 1] + " " + d + ", " + y;
    if (lang === "fr") return d + " " + DATA.mon.fr[m - 1] + " " + y;
    if (lang === "th") return d + " " + DATA.mon.th[m - 1] + " " + y;
    if (lang === "ko") return y + "년 " + m + "월 " + d + "일";
    return y + "年" + m + "月" + d + "日";
  }
  function fMonthYear(m, y) {
    m = +m;
    if (lang === "en" || lang === "fr") return cap1(DATA.mon[lang][m - 1]) + " " + y;
    if (lang === "th") return DATA.mon.th[m - 1] + " " + y;
    if (lang === "ko") return y + "년 " + m + "월";
    return y + "年" + m + "月";
  }
  function fYear(y) { return lang === "ko" ? y + "년" : (lang === "zh" || lang === "tw" || lang === "ja") ? y + "年" : String(y); }
  function fTimeWd(t, wi) {
    var w = wdName(wi);
    if (lang === "en") return w + ", " + t;
    if (lang === "fr") return cap1(w) + " à " + t.replace(":", "h");
    if (lang === "th") return w + " เวลา " + t + " น.";
    return w + " " + t;
  }
  var CAN = { "giáp": ["甲", "갑"], "ất": ["乙", "을"], "bính": ["丙", "병"], "đinh": ["丁", "정"], "mậu": ["戊", "무"], "kỷ": ["己", "기"], "canh": ["庚", "경"], "tân": ["辛", "신"], "nhâm": ["壬", "임"], "quý": ["癸", "계"] };
  var CHI = { "tý": ["子", "자"], "tí": ["子", "자"], "sửu": ["丑", "축"], "dần": ["寅", "인"], "mão": ["卯", "묘"], "mẹo": ["卯", "묘"], "thìn": ["辰", "진"], "tỵ": ["巳", "사"], "tị": ["巳", "사"], "ngọ": ["午", "오"], "mùi": ["未", "미"], "thân": ["申", "신"], "dậu": ["酉", "유"], "tuất": ["戌", "술"], "hợi": ["亥", "해"] };
  function fLunar(d, m, can, chi, paren) {
    d = +d; m = +m;
    var c = can && CAN[can.toLocaleLowerCase("vi")], h = chi && CHI[chi.toLocaleLowerCase("vi")];
    var gz = c && h ? c[0] + h[0] : "";
    var s;
    if (lang === "zh") s = "农历" + (gz ? gz + "年" : "") + m + "月" + d + "日";
    else if (lang === "tw") s = "農曆" + (gz ? gz + "年" : "") + m + "月" + d + "日";
    else if (lang === "ja") s = "旧暦" + (gz ? gz + "年" : "") + m + "月" + d + "日";
    else if (lang === "ko") s = "음력 " + (c && h ? c[1] + h[1] + "년 " : "") + m + "월 " + d + "일";
    else if (lang === "th") s = "ตรงกับวันที่ " + d + "/" + m + " ตามจันทรคติ";
    else if (lang === "fr") s = "Calendrier lunaire : " + d + "/" + m;
    else s = "Lunar date: " + d + "/" + m;
    if (!paren) return s;
    return (lang === "zh" || lang === "tw" || lang === "ja") ? "（" + s + "）" : "(" + s + ")";
  }
  function fAgo(n, unit) {
    n = +n;
    var U = {
      en: { "phút": ["minute", "minutes"], "giờ": ["hour", "hours"], "ngày": ["day", "days"] },
      fr: { "phút": ["minute", "minutes"], "giờ": ["heure", "heures"], "ngày": ["jour", "jours"] }
    };
    if (lang === "en") return n + " " + U.en[unit][n > 1 ? 1 : 0] + " ago";
    if (lang === "fr") return "il y a " + n + " " + U.fr[unit][n > 1 ? 1 : 0];
    var u = { zh: { "phút": "分钟前", "giờ": "小时前", "ngày": "天前" }, tw: { "phút": "分鐘前", "giờ": "小時前", "ngày": "天前" },
      ja: { "phút": "分前", "giờ": "時間前", "ngày": "日前" }, ko: { "phút": "분 전", "giờ": "시간 전", "ngày": "일 전" },
      th: { "phút": " นาทีที่แล้ว", "giờ": " ชั่วโมงที่แล้ว", "ngày": " วันที่แล้ว" } }[lang];
    return n + u[unit];
  }
  var SIMPLE = {
    married: { en: "Married for {n} days", zh: "我们已结婚 {n} 天", tw: "我們已結婚 {n} 天", ko: "결혼한 지 {n}일", ja: "結婚して {n} 日", th: "แต่งงานกันมาแล้ว {n} วัน", fr: "Mariés depuis {n} jours" },
    thanksRsvp: { en: "Thank you, {n}, for confirming ♥", zh: "感谢 {n} 的确认 ♥", tw: "感謝 {n} 的確認 ♥", ko: "{n}님, 확인해 주셔서 감사합니다 ♥", ja: "{n}様、ご回答ありがとうございます ♥", th: "ขอบคุณ {n} ที่ยืนยัน ♥", fr: "Merci {n} pour votre réponse ♥" },
    sentRsvp: { en: "Sent {n}'s reply", zh: "已发送 {n} 的回复", tw: "已送出 {n} 的回覆", ko: "{n}님의 답변을 보냈습니다", ja: "{n}様の回答を送信しました", th: "ส่งคำตอบของ {n} แล้ว", fr: "Réponse de {n} envoyée" },
    playing: { en: "Now playing: {n}", zh: "正在播放：{n}", tw: "正在播放：{n}", ko: "재생 중: {n}", ja: "再生中：{n}", th: "กำลังเล่น: {n}", fr: "Lecture : {n}" },
    groomFam: { en: "Groom's family — {n}", zh: "男方 — {n}", tw: "男方 — {n}", ko: "신랑 측 — {n}", ja: "新郎家 — {n}", th: "ฝ่ายเจ้าบ่าว — {n}", fr: "Famille du marié — {n}" },
    brideFam: { en: "Bride's family — {n}", zh: "女方 — {n}", tw: "女方 — {n}", ko: "신부 측 — {n}", ja: "新婦家 — {n}", th: "ฝ่ายเจ้าสาว — {n}", fr: "Famille de la mariée — {n}" },
    peopleN: { en: "{n} guests", zh: "{n} 人", tw: "{n} 人", ko: "{n}명", ja: "{n}名", th: "{n} คน", fr: "{n} personnes" }
  };
  var sx = function (k, n) { return SIMPLE[k][lang].replace("{n}", n); };
  var CAL = { "t2": 0, "t3": 1, "t4": 2, "t5": 3, "t6": 4, "t7": 5, "cn": 6 };

  var RULES = [
    [/^(\d{1,2}) tháng (\d{1,2}),? (\d{4})$/i, function (m) { return fDate(m[1], m[2], m[3]); }],
    [/^(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})$/, null],
    [/^tháng (\d{1,2}) ?\/ ?(\d{4})$/i, function (m) { return fMonthYear(m[1], m[2]); }],
    [/^tháng (\d{1,2})$/i, function (m) { return monthName(m[1]); }],
    [/^năm (\d{4})$/i, function (m) { return fYear(m[1]); }],
    [/^(\d{1,2}) giờ (\d{2}),? (.+)$/i, function (m) { var i = wdIndex(m[3]); return i < 0 ? null : fTimeWd(m[1] + ":" + m[2], i); }],
    [/^(\d{1,2}[:h]\d{2}) ?[-–·,|] ?(.+)$/i, function (m) { var i = wdIndex(m[2]); return i < 0 ? null : fTimeWd(m[1].replace("h", ":"), i); }],
    [/^\(?\s*(?:tức|nhằm)?\s*ngày (\d{1,2}) tháng (\d{1,2})(?: năm (\S+) (\S+?))?\s*\)?$/i, function (m, s) { return fLunar(m[1], m[2], m[3], m[4], /^\(/.test(s)); }],
    [/^\(?\s*(?:tức ngày |nhằm ngày )?(\d{1,2})\/(\d{1,2})\s*âm lịch\s*\)?$/i, function (m, s) { return fLunar(m[1], m[2], "", "", /^\(/.test(s)); }],
    [/^(\d+) (phút|giờ|ngày) trước$/i, function (m) { return fAgo(m[1], m[2].toLocaleLowerCase("vi")); }],
    [/^đã về chung một nhà được (\d+) ngày$/i, function (m) { return sx("married", m[1]); }],
    [/^cảm ơn (.+) đã xác nhận ♥$/i, function (m) { return sx("thanksRsvp", m[1]); }],
    [/^đã gửi xác nhận của (.+)$/i, function (m) { return sx("sentRsvp", m[1]); }],
    [/^đang phát: (.+)$/i, function (m) { return sx("playing", m[1]); }],
    [/^nhà trai — (.+)$/i, function (m) { return sx("groomFam", m[1]); }],
    [/^nhà gái — (.+)$/i, function (m) { return sx("brideFam", m[1]); }],
    [/^♪ nhạc: (.+)$/i, function (m) { return "♪ " + ({ en: "Music", zh: "音乐", tw: "音樂", ko: "음악", ja: "音楽", th: "เพลง", fr: "Musique" })[lang] + ": " + m[1]; }],
    [/^(t[2-7]|cn)$/i, function (m) { return DATA.wds[lang][CAL[m[1].toLowerCase()]]; }]
  ];

  function tr(text) {
    if (lang === "vi" || text == null) return null;
    var raw = String(text), s = norm(raw);
    if (!s || !/[A-Za-zÀ-ỹĐđ]/.test(s)) return null;
    var r = MAP[low(s)];
    if (r) { var t = r[IDX[lang]]; return t == null ? null : up(s, t); }
    for (var i = 0; i < RULES.length; i++) {
      var m = s.match(RULES[i][0]);
      if (m && RULES[i][1]) { var o = RULES[i][1](m, s); if (o != null) return up(s, o); }
    }
    // chỉ có thứ trong tuần + số/dấu → đổi thứ
    var wm = s.match(WD_RE);
    if (wm && !s.replace(WD_RE, "").replace(/[\d\s:\/.,\-–·()h|]/gi, "")) {
      return up(s, s.replace(WD_RE, function (w) { return wdName(wdIndex(w)); }));
    }
    return null;
  }
  // giữ khoảng trắng đầu/cuối của nút chữ
  function trNode(v) {
    var t = tr(v); if (t == null) return null;
    var a = v.match(/^\s*/)[0], b = v.match(/\s*$/)[0];
    return a + t + b;
  }

  // ---- phông chữ đẹp cho Trung / Nhật / Hàn / Thái (chỉ tải đúng các chữ cần dùng) ----
  var FONT = { zh: "Noto Serif SC", tw: "Noto Serif TC", ja: "Noto Serif JP", ko: "Noto Serif KR", th: "Noto Serif Thai" };
  var styled = new Map(), fontLink = null;
  function needChars() {
    var i = IDX[lang], set = {};
    var add = function (t) { if (t) for (var k = 0; k < t.length; k++) set[t[k]] = 1; };
    DATA.rows.forEach(function (r) { add(r[i]); });
    (DATA.wd[lang] || []).forEach(add); (DATA.wds[lang] || []).forEach(add); (DATA.mon[lang] || []).forEach(add);
    add("农历農曆旧暦年月日天前分钟小时時間鐘음력년월일전시간분지결혼한명人名様已结婚我们們正在播放感谢確認回复覆發送男方女方新郎家新婦측신랑신부ตรงกับวันที่ตามจันทรคติแต่งงานกันมาแล้ววันนาทีชั่วโมงที่แล้วเวลาน.คนฝ่ายเจ้าบ่าวสาวกำลังเล่นขอบคุณยืนยันส่งคำตอบของ");
    Object.keys(CAN).forEach(function (k) { add(CAN[k][0]); add(CAN[k][1]); }); Object.keys(CHI).forEach(function (k) { add(CHI[k][0]); add(CHI[k][1]); });
    return Object.keys(set).filter(function (c) { return c.charCodeAt(0) > 0x2000; }).join("");
  }
  function loadFont() {
    var f = FONT[lang]; if (!f) return;
    var href = "https://fonts.googleapis.com/css2?family=" + f.replace(/ /g, "+") + ":wght@400;600;700&display=swap&text=" + encodeURIComponent(needChars());
    if (fontLink && fontLink.getAttribute("href") === href) return;
    if (!fontLink) { fontLink = document.createElement("link"); fontLink.rel = "stylesheet"; document.head.appendChild(fontLink); }
    fontLink.href = href;
  }
  // chữ Á Đông ngắn hơn chữ Việt → tăng nhẹ cỡ chữ nhỏ, bớt giãn chữ, dùng phông Noto Serif
  function styleEl(el) {
    var f = FONT[lang]; if (!f || !el || styled.has(el)) return;
    var cs = getComputedStyle(el), fs = parseFloat(cs.fontSize) || 16, ls = parseFloat(cs.letterSpacing) || 0;
    styled.set(el, { ff: el.style.fontFamily, fs: el.style.fontSize, ls: el.style.letterSpacing });
    el.style.fontFamily = "'" + f + "', " + cs.fontFamily;
    if (fs < 13) el.style.fontSize = (fs * 1.25).toFixed(1) + "px";
    else if (fs < 18) el.style.fontSize = (fs * 1.12).toFixed(1) + "px";
    if (ls > fs * 0.1) el.style.letterSpacing = (fs * 0.06).toFixed(1) + "px";
  }
  function unstyle() {
    styled.forEach(function (o, el) { el.style.fontFamily = o.ff; el.style.fontSize = o.fs; el.style.letterSpacing = o.ls; });
    styled.clear();
  }
  var SKIP = "script,style,noscript,[contenteditable=true],[data-noi18n],#edit-bar,#preview-bar,.preview-ribbon,#checkout-modal,#info-modal,#guestlist-modal,#tpl-modal,#crop-modal,#music-modal,#namelock-modal,.tw-make-cta,.site-credit";
  var orig = new Map(), attrOrig = new Map(), mine = new WeakMap(), active = false, obs = null, cssEl = null;
  function skip(el) { return !el || (el.closest && el.closest(SKIP)); }
  function doText(n) {
    if (skip(n.parentElement)) return;
    var cur = n.nodeValue;
    if (mine.get(n) === cur) return;               // chữ do mình đã dịch
    var t = trNode(cur); if (t == null) return;    // chữ mới của trang (VD: đếm ngược) → dịch lại
    orig.set(n, cur); n.nodeValue = t; mine.set(n, t);
    styleEl(n.parentElement);
  }
  var ATTRS = ["placeholder", "title", "aria-label"];
  function doAttrs(el) {
    if (!el.getAttribute || skip(el)) return;
    ATTRS.forEach(function (a) {
      var v = el.getAttribute(a); if (!v) return;
      var rec = attrOrig.get(el) || {};
      if (rec[a] && rec[a].t === v) return;
      var t = tr(v); if (t == null) return;
      rec[a] = { o: v, t: t }; attrOrig.set(el, rec); el.setAttribute(a, t);
      if (a === "placeholder") styleEl(el);
    });
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 || skip(root)) return;
    doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) { return n.nodeType === 1 && skip(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    var n; while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  function cssStr(s) { return '"' + s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\a ") + '"'; }
  function unCss(v) {
    var m = v.match(/^"((?:[^"\\]|\\.)*)"$/); if (!m) return null;
    return m[1].replace(/\\a\s?/gi, "\n").replace(/\\(["\\])/g, "$1");
  }
  function buildCss() {
    var out = [];
    for (var i = 0; i < document.styleSheets.length; i++) {
      var sh = document.styleSheets[i], rs; if (sh.ownerNode === cssEl) continue;
      try { rs = sh.cssRules; } catch (e) { continue; }
      (function walkR(list) {
        for (var j = 0; j < list.length; j++) {
          var r = list[j];
          if (r.cssRules && r.cssRules.length) walkR(r.cssRules);
          if (!r.style || !r.selectorText) continue;
          var c = r.style.content; if (!c || c === "none" || c === "normal") continue;
          var s = unCss(c); if (s == null) continue;
          var t = tr(s); if (t == null) continue;
          var ff = FONT[lang] ? ";font-family:'" + FONT[lang] + "'," + (r.style.fontFamily || "serif") + " !important;letter-spacing:.06em !important" : "";
          out.push(r.selectorText + "{content:" + cssStr(t) + " !important" + ff + "}");
        }
      })(rs);
    }
    return out.join("\n");
  }
  function apply() {
    active = true;
    document.documentElement.setAttribute("lang", (LANGS.filter(function (l) { return l.code === lang; })[0] || {}).html || lang);
    document.documentElement.setAttribute("data-lang", lang);
    loadFont();
    walk(document.body);
    if (!cssEl) { cssEl = document.createElement("style"); cssEl.id = "tw-lang-css"; }
    cssEl.textContent = buildCss(); document.head.appendChild(cssEl);
    if (!obs) obs = new MutationObserver(function (list) {
      if (!active) return;
      list.forEach(function (m) {
        if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") doAttrs(m.target);
        else m.addedNodes.forEach(walk);
      });
    });
    obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function restore() {
    if (!active) return;
    active = false; if (obs) obs.disconnect();
    orig.forEach(function (v, n) { if (n.nodeValue === mine.get(n)) n.nodeValue = v; });
    orig.clear();
    attrOrig.forEach(function (rec, el) { ATTRS.forEach(function (a) { if (rec[a] && el.getAttribute(a) === rec[a].t) el.setAttribute(a, rec[a].o); }); });
    attrOrig.clear();
    if (cssEl && cssEl.parentNode) cssEl.parentNode.removeChild(cssEl);
    unstyle();
    document.documentElement.setAttribute("lang", "vi"); document.documentElement.removeAttribute("data-lang");
  }
  function valid(c) { return LANGS.some(function (l) { return l.code === c; }) ? c : "vi"; }
  window.TWL = {
    langs: LANGS,
    tr: tr,
    // gọi sau mỗi lần vẽ thiệp: chỉ dịch khi khách xem / chủ thiệp bấm "Xem thiệp"
    sync: function (code, viewing) {
      var c = valid(code);
      if (c === "vi" || !viewing) { restore(); lang = c; return; }
      if (active && c !== lang) restore();
      lang = c; apply();
    },
    toast: function (msg) { if (!active) return msg; var t = trNode(String(msg)); return t == null ? msg : t; },
    get lang() { return lang; }, get active() { return active; }
  };
})();
