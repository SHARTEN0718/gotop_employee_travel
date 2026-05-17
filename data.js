// 2026 台南員工旅遊行程資料
// Coordinates are stylised positions on our SVG map (x: 0–1000, y: 0–800)
// to give a clean Tainan layout rather than literal GPS.

window.TRIP_INFO = {
  company: "GOTOP 碁峯資訊股份有限公司",
  title: "府城印象．樂活水岸．質感慢旅",
  subtitle: "2026 GOTOP 員工旅遊 ── 台南三日",
  // 出發日期：2026 / 07 / 10 (Fri) ~ 07 / 12 (Sun)
  startDate: "2026-07-10",
  endDate:   "2026-07-12",
  agency: "春風旅行社",
  agencyAddr: "台北市民權東路二段 46 號 11 樓之 4",
  agencyTel: "(02) 2525-3366",
  meetingPoints: [
    { time: "07:00", place: "GOTOP 總公司樓下", note: "麥當勞活力早餐" },
    { time: "08:30", place: "台中高鐵站 7 號出口", note: "中部同仁集合" },
    { time: "10:00", place: "嘉義高鐵站 2 號出口", note: "嘉南同仁集合" },
  ],
};

window.WEATHER = [
  { day: "7/10 Fri",  icon: "sun",        hi: 33, lo: 27, label: "晴間多雲", pop: 20 },
  { day: "7/11 Sat",  icon: "cloud-sun",  hi: 32, lo: 27, label: "多雲時晴", pop: 30 },
  { day: "7/12 Sun",  icon: "shower",     hi: 31, lo: 26, label: "午後雷陣雨", pop: 70 },
];

window.PACKING = [
  { cat: "必備", items: ["身分證 / 健保卡", "個人藥品", "充電器・行動電源", "雨具（小折傘）"] },
  { cat: "酒店", items: ["泳衣（無邊際泳池）", "防曬乳", "拖鞋（飯店有但自備更舒服）"] },
  { cat: "穿搭", items: ["輕便好走的鞋", "防曬帽", "薄外套（早晚溫差）"] },
  { cat: "小物", items: ["相機 / 手機", "口罩數個", "環保袋裝戰利品"] },
];

window.FAQ = [
  {
    q: "車上有 Wi-Fi 嗎？",
    a: "全程遊覽車提供免費 Wi-Fi，請各自連線；訊號於山區可能不穩，敬請見諒。",
  },
  {
    q: "葷素食可以怎麼選？",
    a: "報名表勾選素食後，所有用餐點均會替您安排素食。提醒：所有合作餐廳均備有素食。",
  },
  {
    q: "D2 / D3 二擇一行程怎麼分組？",
    a: "出發前一週於報名系統登記預選，當天領隊會在遊覽車上再做最終確認與分組。",
  },
  {
    q: "可以攜帶家屬同行嗎？",
    a: "可以！眷屬報名需自付部分費用，請於報名表勾選人數，HR 會另行通知差額。",
  },
  {
    q: "回程高鐵幾點？",
    a: "D3 預計搭乘 17:28 自台南站發車的 1246 次列車，預計 18:54 抵達台北。實際以訂位為主。",
  },
];

window.HOTEL = {
  name: "安平福爾摩沙遊艇酒店",
  tagline: "全台唯一遊艇碼頭酒店",
  bullets: [
    "無邊際游泳池",
    "SPA 水療池・三溫暖",
    "活力健身房",
    "兒童遊戲區",
    "威尼斯百匯自助餐",
  ],
};

// 行程資料 -- 每個 stop 都有時間、地點、描述、地圖座標（自製 0–1000 座標系）
window.ITINERARY = [
  {
    day: 1,
    date: "7/10 Fri",
    title: "海線初登場",
    subtitle: "將軍豐海鮮 ・ 青鯤鯓喊魚 ・ 亞馬遜漂流 ・ 入住遊艇酒店",
    color: "ocean",
    stops: [
      {
        time: "07:00–07:30",
        place: "集合・出發",
        desc: "GOTOP 總公司樓下集合，麥當勞活力早餐外帶。中南部同仁於台中、嘉義高鐵站會合。",
        tag: "集合",
        coord: null,
      },
      {
        time: "07:30–11:30",
        place: "歡樂巴士",
        desc: "領隊行程解說、車上趣味活動、影片欣賞。",
        tag: "車程",
        coord: null,
      },
      {
        time: "12:00–13:30",
        place: "將軍豐海鮮漁府",
        desc: "招牌螃蟹粥、無敵花枝丸、三杯魚頭。本餐廳備有素食。",
        tag: "午餐",
        coord: { x: 250, y: 240 },
        unsplash: "tainan-seafood",
      },
      {
        time: "13:45–14:30",
        place: "青鯤鯓喊魚體驗",
        desc: "扇形鹽田、漁村日常。青山漁港體驗魚貨拍賣的樂趣，叫賣節奏與漁港氣味，融合成充滿生命力的感官體驗。春風招待『謙備伯紅茶冰淇淋』，並提供每車 1,000 元喊魚基金。",
        tag: "體驗",
        coord: { x: 220, y: 320 },
        unsplash: "fish-market",
        sticker: "🐟 喊魚基金 NT$1,000",
      },
      {
        time: "15:15–16:00",
        place: "綠色隧道．亞馬遜漂流",
        desc: "乘坐膠筏悠遊古運河，穿梭迷你亞馬遜叢林，近距離觀察紅樹林生態，漂流在綠意環繞的三維空間。",
        tag: "體驗",
        coord: { x: 330, y: 440 },
        unsplash: "mangrove",
      },
      {
        time: "16:30–17:00",
        place: "安平福爾摩沙遊艇酒店．Check-in",
        desc: "全台唯一遊艇碼頭酒店。無邊際游泳池、SPA 水療池、三溫暖、按摩池。",
        tag: "入住",
        coord: { x: 420, y: 540 },
        unsplash: "yacht-hotel",
        highlight: true,
      },
      {
        time: "17:30–19:30",
        place: "威尼斯百匯自助餐",
        desc: "福爾摩沙遊艇酒店．飯店內用。",
        tag: "晚餐",
        coord: null,
      },
      {
        time: "19:30–22:00",
        place: "享用飯店設施",
        desc: "無邊際泳池、舒活 SPA、三溫暖、活力健身房、兒童遊戲區。",
        tag: "自由",
        coord: null,
      },
    ],
  },
  {
    day: 2,
    date: "7/11 Sat",
    title: "古蹟與文青對話",
    subtitle: "億載金城 or 水上高腳屋 ・ 安平樹屋 ・ 林百貨．藍晒圖",
    color: "sand",
    stops: [
      {
        time: "08:00–09:30",
        place: "晨曦・自助式早餐",
        desc: "於酒店內享用豐盛自助式早餐。",
        tag: "早餐",
        coord: null,
      },
      {
        time: "10:00–12:00",
        place: "二擇一．古蹟 or 水岸建築",
        desc: "AB 二擇一選項詳見並陳卡片。",
        tag: "二擇一",
        choices: [
          {
            label: "A",
            title: "億載金城",
            sub: "傳說中的二鯤鯓砲台",
            desc: "台灣第一座現代化西式砲台，由法國工程師設計。紅磚稜堡式結構、護城河極深，沈葆楨題字「億載金城、萬流砥柱」。園內巨木林蔭、懷思古幽情。",
            unsplash: "fortress",
            coord: { x: 470, y: 520 },
          },
          {
            label: "B",
            title: "台江水上高腳屋",
            sub: "與環境融合的建築美學",
            desc: "為保留原有地貌的設計概念，整個建築量體置於魚塭之上。樹叢斷續、蘆草擺蕩、水鳥成群棲息，宛如「煙波之上，水草之間」般靜謐輕盈的建築群落。",
            unsplash: "stilt-house",
            coord: { x: 360, y: 480 },
          },
        ],
      },
      {
        time: "12:15–13:30",
        place: "府城食府",
        desc: "正宗台南小吃饗宴。本餐廳備有素食。",
        tag: "午餐",
        coord: { x: 550, y: 560 },
        unsplash: "tainan-food",
      },
      {
        time: "13:30–14:30",
        place: "安平樹屋",
        desc: "從荒煙漫草中誕生。斑駁的磚砌老牆、牆上盤根錯節的樹根、穿越茂密枝葉的驕陽，彷彿在進行時空深沉的對話。藉由高低起伏木棧道引領您上下穿梭在樹冠的世界中，體會自然與建築和諧共生。",
        tag: "景點",
        coord: { x: 480, y: 560 },
        unsplash: "tree-house",
        highlight: true,
      },
      {
        time: "15:00–16:30",
        place: "文青小旅行．林百貨 ＋ 藍晒圖",
        desc: "以斑駁老牆作藍色畫布，素白線條勾勒出記憶的輪廓。昏黃的燈光打亮旅人們的夜色，散步在街景藝術、風格小店之間，讓城市成為展現生活美學的街道美術館。",
        tag: "文青",
        coord: { x: 600, y: 560 },
        unsplash: "blueprint",
      },
      {
        time: "17:30–19:00",
        place: "東香台菜海味料理",
        desc: "台南私房總舖師。本餐廳備有素食。",
        tag: "晚餐",
        coord: { x: 620, y: 600 },
        unsplash: "taiwanese-cuisine",
      },
      {
        time: "19:00–22:00",
        place: "續住．飯店設施自由運用",
        desc: "回到福爾摩沙遊艇酒店續住。",
        tag: "自由",
        coord: null,
      },
    ],
  },
  {
    day: 3,
    date: "7/12 Sun",
    title: "美學壓軸．返程",
    subtitle: "時空貓道 or 飯店時光 ・ 奇美博物館 ・ 高鐵返北",
    color: "warm",
    stops: [
      {
        time: "08:00–12:00",
        place: "晨光・自助式早餐",
        desc: "12:00 整裝出發，下方為二擇一選項。",
        tag: "早餐",
        coord: null,
      },
      {
        time: "09:30–11:30",
        place: "二擇一．放鬆 or 探索",
        desc: "AB 二擇一選項詳見並陳卡片。",
        tag: "二擇一",
        choices: [
          {
            label: "A",
            title: "享用飯店設施",
            sub: "把酒店的每個角落用好用滿",
            desc: "無邊際泳池、舒活 SPA、三溫暖、健身房、兒童遊戲區。最後一個早上，悠閒地把假期延長到最後一刻。",
            unsplash: "hotel-pool",
            coord: { x: 420, y: 540 },
          },
          {
            label: "B",
            title: "時空貓道",
            sub: "建築美學中的司法小旅行",
            desc: "日治時期歐式建築，由 8 根大圓柱、馬薩式屋頂、牛眼窗、華麗藻井構成。預約限定的「時空貓道」帶您親臨木造五角形桁架屋頂結構。可穿上法袍與警察制服 cosplay、拘留所初體驗、顛倒天塔、嫌犯身高背板擺拍 ── 不怕你不玩、怕你玩不完。",
            unsplash: "court-building",
            coord: { x: 580, y: 580 },
          },
        ],
      },
      {
        time: "12:00–13:15",
        place: "竹香園甕缸雞・安平店",
        desc: "招牌甕缸雞。本餐廳備有素食。",
        tag: "午餐",
        coord: { x: 470, y: 580 },
        unsplash: "roast-chicken",
      },
      {
        time: "14:00–16:15",
        place: "典藏奇美．玩美世紀",
        desc: "走過奧林帕司眾神之橋，恢宏大氣的白矗立眼前，蘊藏著來自歐美的稀世珍品，建構出西洋藝術的脈絡。「聽得懂的音樂，看得懂的畫」── 無國界的美學殿堂。陳列：西洋藝術、文物、兵器、樂器、自然史、蠟像館。",
        tag: "博物館",
        coord: { x: 740, y: 660 },
        unsplash: "chimei-museum",
        highlight: true,
      },
      {
        time: "16:15–16:45",
        place: "前往台南高鐵站",
        desc: "整裝集合，準備返北。",
        tag: "車程",
        coord: { x: 820, y: 700 },
      },
      {
        time: "17:28–18:54",
        place: "搭乘高鐵 1246 次",
        desc: "台南 17:28 → 台北 18:54。高鐵車上享用美味便當。實際以訂位班次為主。",
        tag: "賦歸",
        coord: null,
      },
    ],
  },
];

// Unsplash 圖片資源池（手選關鍵字，皆為免費商用授權）
window.IMAGES = {
  hero:             "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=2000&q=80",
  heroAlt:          "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=2000&q=80",
  yacht:            "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=80",
  pool:             "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80",

  "tainan-seafood": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
  "fish-market":    "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1000&q=80",
  "mangrove":       "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1000&q=80",
  "yacht-hotel":    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
  "fortress":       "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?auto=format&fit=crop&w=1000&q=80",
  "stilt-house":    "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?auto=format&fit=crop&w=1000&q=80",
  "tainan-food":    "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1000&q=80",
  "tree-house":     "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=1000&q=80",
  "blueprint":      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1000&q=80",
  "taiwanese-cuisine": "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=1000&q=80",
  "hotel-pool":     "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80",
  "court-building": "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80",
  "roast-chicken":  "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=1000&q=80",
  "chimei-museum":  "https://images.unsplash.com/photo-1554907984-15263bfd63bd?auto=format&fit=crop&w=1400&q=80",
};
