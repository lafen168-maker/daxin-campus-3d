// 大新國小 3D 校園導覽 × B5-1 生成式 AI 工作坊 資料與對話庫
// 座標系統：1 單位 = 1 公尺，原點 (0,0) = 校地中心，+X 東、-Z 北、+Z 南、-X 西

window.CAMPUS_DATA = {
  schoolInfo: {
    name: "臺中市南屯區大新國民小學",
    shortName: "大新國小",
    address: "408030 臺中市南屯區文心路一段 280 號",
    motto: "大新之心 ☆ 明日之星",
    visions: ["健康自信", "探索創新", "尊重關懷"],
    website: "https://dses.tc.edu.tw/",
    padletUrl: "https://padlet.com/wuqi/b5_1-ai-xq3v8my48sspxemi"
  },

  // 三間可進入的電腦教室（對應官方 115 學年度平面圖：A201、A202、A301）
  computerRooms: [
    {
      id: "comp_1",
      code: "A201",
      name: "電腦教室一",
      floor: "A 棟文心樓 2F（總務處 A101 正上方・近樓梯一）",
      labelText: "🖥️ 電腦教室一 A201 (可進入・Padlet)",
      pos: { x: -40.8, z: 33 },
      meetRole: "主場／Google Meet 同步實作教室 A"
    },
    {
      id: "comp_2",
      code: "A202",
      name: "電腦教室二",
      floor: "A 棟文心樓 2F（學務處／人事會計室正上方・緊鄰校長室）",
      labelText: "🖥️ 電腦教室二 A202 (可進入・Padlet)",
      pos: { x: -40.8, z: 23 },
      meetRole: "Google Meet 跨教室同步連線教室 B"
    },
    {
      id: "comp_3",
      code: "A301",
      name: "電腦教室三",
      floor: "A 棟文心樓 3F（電腦教室一 A201 正上方・近樓梯一）",
      labelText: "🖥️ 電腦教室三 A301 (可進入・Padlet)",
      pos: { x: -40.8, z: 13 },
      meetRole: "Google Meet 跨教室同步連線教室 C"
    }
  ],

  // 經官方 115 學年度平面圖與實測圖資 100% 確認之場館與處室導覽資料（走入該區自動彈出！）
  zoneGuides: {
    gate: {
      title: "🏫 文心路正門 ＆ 前庭迎賓區",
      subtitle: "臺中市南屯區文心路一段 280 號（西側正面）",
      floors: [
        { tag: "正門", cls: "office", text: "左大門、右大門、傳達室（汽車接送駐車彎）" },
        { tag: "前庭", cls: "", text: "左前庭（往電腦教室／大新館）、右前庭、迎新「聰勤門」" },
        { tag: "願景", cls: "", text: "彩虹願景牆：健康自信・探索創新・尊重關懷（大新之心☆明日之星）" }
      ],
      actionText: "🖥️ 直接前往三間電腦教室（B5-1 研習實作）",
      actionType: "goto_comp"
    },
    a_bldg: {
      title: "🏛️ A 棟・文心樓（行政中心 ＆ 電腦教室）",
      subtitle: "西側主棟・B1～5F（115 學年度官方配置）",
      alert: "📡 <strong>B5-1 研習實作場地在此！</strong>可沿本棟西側走進 <strong>電腦教室一 (A201)、二 (A202)、三 (A301)</strong>，以 Google Meet 同步教學並開啟研習 Padlet！",
      floors: [
        { tag: "1F", cls: "office", text: "穿堂一、總務處(A101)、人事/會計室(A102)、學務處(A103)、教務處(A104)、第一會議室(A105)、課照一/二(A106-107)" },
        { tag: "2F", cls: "comp", text: "電腦教室一(A201)、電腦教室二(A202)、校長室(A203)、資源班二(A204)、二年級(二1-二2)" },
        { tag: "3F", cls: "comp", text: "電腦教室三(A301)、圖書室(A305)、教學準備室二(A304)、三年級(三1-三5)" },
        { tag: "4F", cls: "", text: "圖書室(A405 雙層閱讀空間)、五年級(五1-五7)" },
        { tag: "5F", cls: "", text: "五年級教室(五8-五15)" },
        { tag: "附屬", cls: "", text: "東側司令台、殘障坡道、地下室(A001)與停車場入口" }
      ],
      actionText: "🖥️ 立即進入電腦教室開啟 B5-1 Padlet",
      actionType: "open_comp_1"
    },
    c_bldg: {
      title: "🔬 C 棟・北側教學樓（自然／美勞專科）",
      subtitle: "北側棟・B1～5F・鄰向上路一段右側門",
      floors: [
        { tag: "1F", cls: "", text: "一年級教室(一1-一5)、右側門（向上路一段）" },
        { tag: "2F", cls: "", text: "美勞教室二(C206)、美勞教室三(C205)、二年級(二3-二6)、大露台" },
        { tag: "3F", cls: "", text: "自然教室一(C305)、教具室(C306)、三年級(三6-三9)" },
        { tag: "4F", cls: "", text: "自然教室二(C406)、自然教室三(C405)、三年級(三10-三13)" },
        { tag: "5F", cls: "", text: "自然教室四(C505)、自然教室五(C506)、六年級(六13-六16)" },
        { tag: "B1", cls: "", text: "地下室空間" }
      ]
    },
    b_bldg: {
      title: "☀️ B 棟・東北回字樓 ＆ 太陽月亮中庭",
      subtitle: "東北側棟・B1～5F・鄰大英西二街中後門",
      floors: [
        { tag: "B1", cls: "", text: "校史室(B002)、體適能教室(B003)、音樂教室一～四(B001, B005-B007)" },
        { tag: "1F", cls: "office", text: "穿堂二、保健室(B101/B102)、課照教室三、一年級(一6-一11)、中後門" },
        { tag: "2F", cls: "", text: "美勞教室一(B201)、資源班一(B202)、二年級(二7-二12)" },
        { tag: "3F", cls: "", text: "四年級教室(四1-四10)" },
        { tag: "4F", cls: "", text: "語言教室(B405)、資優教室／教學準備室一(B406)、四年級(四11-14)、六年級(六1-4)" },
        { tag: "5F", cls: "", text: "5F 空中遊戲場、六年級教室(六5-六12)" },
        { tag: "中庭", cls: "", text: "太陽廣場（太陽馬賽克）、月亮廣場（月亮銅雕）" }
      ]
    },
    d_bldg: {
      title: "🎭 D 棟・大新館（一樓演奏廳 ＆ 二樓體育館）",
      subtitle: "西南角獨立場館・2F 連通天橋接往 A 棟",
      alert: "📢 <strong>研習場地異動通知：</strong>對不起！因研習實作需求，原訂於本館演奏廳之 B5-1 研習已移至 <strong>A 棟 2F/3F 三間電腦教室（Google Meet 同步教學）</strong>！",
      floors: [
        { tag: "1F", cls: "office", text: "一樓演奏廳(D006，約300坪/200人)、輔導室(D002)、諮商室(D003)、家長會辦公室(D004)、科任辦公室一(D005)、體育器材室/體育科任辦公室(D001)" },
        { tag: "2F", cls: "", text: "二樓大新館(D007，室內綜合體育館／標準羽球場)、2F 天橋連通 A 棟" }
      ],
      actionText: "🚶 依指引前往 A 棟三間電腦教室！",
      actionType: "goto_comp"
    },
    track: {
      title: "🏃 藍海操場（戶外運動場）",
      subtitle: "校園東南側・天藍色 PU 跑道",
      floors: [
        { tag: "跑道", cls: "", text: "天藍色 PU 環形跑道（藍海操場）" },
        { tag: "球場", cls: "", text: "2 座手球／綜合球場（紅白手球門，世界冠軍手球隊主場）、1 座籃球場" },
        { tag: "周邊", cls: "", text: "西側司令台（藍黃遮雨棚與升旗台）、南側沙坑" }
      ]
    },
    playground: {
      title: "🌳 「世界村」共融遊戲場",
      subtitle: "操場東側老榕樹蔭下・鄰大英西二街",
      floors: [
        { tag: "主體", cls: "", text: "五窗原木樹屋、寬版金黃磨石子大溜滑梯、天藍波浪弧形欄杆" },
        { tag: "特色", cls: "", text: "「世界村｜法國巴黎 9825km」航空路標、綠草攀爬小丘、拱形鑽洞隧道、盪鞦韆" },
        { tag: "生態", cls: "", text: "老榕樹群與校園生態訪客「黑冠麻鷺」" }
      ]
    },
    mrt: {
      title: "🚇 文心路一段 ＆ 捷運文心森林公園站",
      subtitle: "校門正前方・臺中捷運綠線 G10a（代碼 112）",
      floors: [
        { tag: "交通", cls: "comp", text: "高架捷運綠線站體、文心路雙向公車站、YouBike 微笑單車" },
        { tag: "步行", cls: "", text: "過斑馬線即達大新國小正門或西側文心森林公園" }
      ]
    },
    park: {
      title: "🎪 文心森林公園 ＆ 圓滿戶外劇場",
      subtitle: "校門正西側對面・佔地 8.88 公頃都會綠肺",
      floors: [
        { tag: "劇場", cls: "", text: "圓滿戶外劇場（白色大型膜頂天幕，可容納 15,000 人，距校門約 120m）" },
        { tag: "親子", cls: "", text: "12 感官遊戲體驗區（木珠溜滑梯、伸縮木樁、盤型鞦韆、白沙坑）" },
        { tag: "景觀", cls: "", text: "北側苦楝樹綠廊（春天淡紫花雪）、TAICHUNG 紅色大字地景、溜冰場" }
      ]
    },
    ikea: {
      title: "🛋️ IKEA 宜家家居（臺中店）",
      subtitle: "向上路二段與惠文路口・距大新國小步行約 5–6 分鐘",
      floors: [
        { tag: "規模", cls: "", text: "全臺最大獨棟 IKEA 賣場（逾 11,000 坪、地上 5 層藍黃地標）" },
        { tag: "亮點", cls: "", text: "全球首座「IKEA 空中花園」、瑞典餐廳、斯莫蘭魔法森林兒童區" }
      ]
    }
  },

  outfits: [
    {
      id: "pe",
      label: "💛 夏季運動服",
      desc: "大新招牌亮黃色配橘紅白邊運動服",
      shirt: 0xffe033,
      trim: 0xff5a1f,
      shorts: 0xffe033,
      cap: 0x1c7ed6,
      plaid: false
    },
    {
      id: "uniform",
      label: "🤎 格紋制服",
      desc: "白襯衫配卡其咖啡格紋領與格紋褲",
      shirt: 0xfdfdfd,
      trim: 0x8d6748,
      shorts: 0x7c5a3e,
      cap: 0xf59f00,
      plaid: true
    },
    {
      id: "handball",
      label: "❤️ 手球冠軍袍",
      desc: "大新世界冠軍手球隊紅黑戰袍",
      shirt: 0xc92a2a,
      trim: 0xffd43b,
      shorts: 0x212529,
      cap: 0xc92a2a,
      plaid: false
    }
  ],

  // 建築與地標浮動標籤（點擊可引導小學生走過去）
  worldLabels: [
    { id: "gate", text: "🏫 文心路正門・聰勤門", x: -49, y: 8.5, z: 0, type: "building" },
    { id: "a_bldg", text: "🏛️ A棟・文心樓 (5F / 雙層圖書室)", x: -29, y: 21.5, z: -2, type: "building" },
    { id: "c_bldg", text: "🔬 C棟・北側教學樓 (自然/美勞)", x: -27, y: 21.5, z: -74, type: "building" },
    { id: "b_bldg", text: "☀️ B棟・東北回字樓 (太陽/月亮廣場)", x: 16, y: 21.5, z: -60, type: "building" },
    { id: "d_bldg", text: "🎭 D棟・大新館 (1F演奏廳 B5-1主場)", x: -33, y: 17.5, z: 67, type: "building" },
    { id: "bridge", text: "🌉 2F 連通天橋", x: -25.5, y: 10.5, z: 46.5, type: "building" },
    { id: "track", text: "🏃 藍海操場 ＆ 世界冠軍手球場", x: 16, y: 7.5, z: 34, type: "building" },
    { id: "playground", text: "🌳 世界村共融遊戲場 (巴黎 9825km)", x: 44, y: 9.5, z: 22, type: "building" },
    { id: "mrt", text: "🚇 捷運文心森林公園站 (G10a)", x: -83, y: 17.5, z: 48, type: "landmark" },
    { id: "amphitheatre", text: "🎪 文心森林公園・圓滿戶外劇場", x: -172, y: 26, z: -16, type: "landmark" },
    { id: "park12", text: "🛝 12感官木珠滑梯遊戲區", x: -220, y: 10, z: 78, type: "landmark" },
    { id: "ikea", text: "🛋️ IKEA 臺中店 (全台最大・空中花園)", x: -235, y: 27, z: -158, type: "landmark" }
  ],

  // 10 大快速導覽站點
  tourStops: [
    {
      id: "stop_gate",
      icon: "🏫",
      name: "1. 文心路正門 ＆ 聰勤門",
      sub: "起點・走進大新之心",
      pos: { x: -49, z: 6 },
      npcId: "npc_teacher",
      camOffset: { x: -28, y: 18, z: 28 }
    },
    {
      id: "stop_auditorium",
      icon: "🎭",
      name: "2. D棟大新館・一樓演奏廳",
      sub: "原研習場地（場地異動指引 & e度）",
      pos: { x: -10, z: 60 },
      npcId: "npc_edu",
      b51: true,
      camOffset: { x: 26, y: 16, z: 26 }
    },
    {
      id: "stop_computers",
      icon: "🖥️",
      name: "3. A棟三間電腦教室 (Padlet)",
      sub: "★ 新研習主場！Google Meet 同步",
      pos: { x: -44, z: 23 },
      npcId: null,
      openCompRoom: "comp_2",
      b51: true,
      camOffset: { x: -24, y: 15, z: 16 }
    },
    {
      id: "stop_wenxin",
      icon: "🏛️",
      name: "4. A棟文心樓・行政與圖書室",
      sub: "1F四處室 / 2F校長室 / 雙層圖書室",
      pos: { x: -35, z: -14 },
      npcId: "npc_senior",
      camOffset: { x: -26, y: 18, z: -24 }
    },
    {
      id: "stop_courtyard",
      icon: "☀️",
      name: "5. B棟中庭・太陽月亮廣場",
      sub: "校史室 / 保健室 / 5F遊戲場",
      pos: { x: 8, z: -56 },
      npcId: "npc_reader",
      camOffset: { x: 22, y: 22, z: 26 }
    },
    {
      id: "stop_track",
      icon: "🤾",
      name: "6. 司令台 ＆ 藍海操場",
      sub: "天藍跑道 / 手球世界冠軍射門",
      pos: { x: 14, z: 32 },
      npcId: "npc_handball",
      camOffset: { x: 30, y: 20, z: 28 }
    },
    {
      id: "stop_playground",
      icon: "🦜",
      name: "7. 世界村共融遊戲場",
      sub: "樹屋 / 巴黎指標 / 黑冠麻鷺5E",
      pos: { x: 40, z: 22 },
      npcId: "npc_heron",
      camOffset: { x: -24, y: 15, z: 26 }
    },
    {
      id: "stop_mrt",
      icon: "🚇",
      name: "8. 捷運站 ＆ 文心森林公園",
      sub: "圓滿劇場 / 12感官 / IKEA遠景",
      pos: { x: -108, z: 24 },
      npcId: "npc_mrt",
      camOffset: { x: 34, y: 24, z: 36 }
    },
    {
      id: "stop_amphitheatre",
      icon: "🎪",
      name: "9. 圓滿戶外劇場 ＆ 苦楝綠廊",
      sub: "白色萬人天幕・TAICHUNG大字",
      pos: { x: -140, z: -12 },
      npcId: null,
      camOffset: { x: 42, y: 30, z: 42 }
    }
  ],

  // 7 位互動 3D NPC（含 B5-1 研習彩蛋、分支對話、小遊戲與集章徽章）
  npcs: [
    {
      id: "npc_edu",
      name: "數位學伴「e度」小精靈",
      role: "B5-1 研習主場特派員",
      location: "D棟大新館・一樓演奏廳 D006 入口",
      avatar: "🤖",
      avatarBg: "linear-gradient(135deg, #4dabf7, #7950f2)",
      labelText: "🤖 e度小精靈 (B5-1主場彩蛋!)",
      isB51Main: true,
      pos: { x: -10.5, z: 62 },
      facing: 0.7,
      visualType: "ai_sprite",
      badge: {
        id: "badge_edu",
        icon: "🌟",
        title: "e度智慧學伴徽章",
        desc: "於大新館演奏廳破解「四學＋e度」與蘇格拉底提問彩蛋！"
      },
      greeting:
        "<div class='b51-callout' style='margin-top:0;margin-bottom:8px;background:linear-gradient(90deg,#fff4e6,#f3f0ff);border-color:#ffa94d;color:#7c2d12;'>📢 <strong>【研習場地異動指引】</strong>對不起！因為研習實作的需求，我們後來移到 <strong>A 棟文心樓 2F／3F 的三間電腦教室（A201、A202、A301）</strong> 了！本次將透過 <strong>Google Meet 進行三間電腦教室同步教學</strong>，三間電腦教室都可以進去並開啟今天講師的 B5-1 Padlet 喔！</div>原本的 <strong>大新館一樓演奏廳（D006）</strong> ＆ 我 <strong>「e度」小精靈</strong> 的 B5-1 研習彩蛋也完整保留在這裡！請問您要立刻前往電腦教室，還是先聽聽 B5-1 彩蛋？",
      nodes: {
        start: {
          choices: [
            { text: "🖥️ 指引我前往三間電腦教室！(Google Meet 同步＋Padlet)", next: "redirect_comp", action: "goto_comp_rooms", isSpecial: true },
            { text: "✨ 什麼是「四學模式＋e度」與 6 大精靈？", next: "four_learn" },
            { text: "📊 看教育部實測數據：e度真的有效嗎？", next: "experiment" },
            { text: "🎯 B5-1 隨堂小挑戰（拿徽章！）", next: "quiz", isQuiz: true },
            { text: "💡 揭曉講師金句 ＆ B5-2 預告彩蛋！", next: "secret" }
          ]
        },
        redirect_comp: {
          text:
            "沒問題！請沿著 <strong>D 棟大新館旁</strong> 走過 <strong>2F 連通天橋下方</strong>，往 <strong>A 棟文心樓南翼（左前庭）</strong> 即可看到 <strong>電腦教室一 (A201)、電腦教室二 (A202)、電腦教室三 (A301)</strong> 三個發光入口！走進任一間就會立即跳出今天的 B5-1 研習 Padlet 連結囉！",
          choices: [
            { text: "↩️ 返回演奏廳彩蛋選單", next: "start" }
          ]
        },
        four_learn: {
          text:
            "在 B5-1 工作坊中，我們結合教育部因材網的<strong>「四學模式」</strong>：<br>① <strong>學生自學</strong>（看影片、練題＋學科型 e度）→ ② <strong>組內共學</strong>（小組討論＋通用型 e度釐清迷思）→ ③ <strong>組間互學</strong>（互評觀摩）→ ④ <strong>教師導學</strong>（總結與反思）。<div class='b51-callout'>🧚 <strong>e度通用型學習夥伴家族</strong>：寫作精靈、繪圖精靈、自主學習精靈、樂學精靈（循序鼓勵）、文思精靈（閱讀推論）與自然 5E 探究！核心秘訣是<strong>「蘇格拉底提問＋動態評量鷹架」</strong>，不直接給答案，而是引導思考！</div>",
          choices: [
            { text: "📊 那實測學習成效如何？", next: "experiment" },
            { text: "🎯 我準備好挑戰拿徽章了！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回主選單", next: "start" }
          ]
        },
        experiment: {
          text:
            "教育部 113 年針對 429 位五年級學生進行「比率與百分比」自學實驗，以及 104 人補救教學實驗，結果超驚艷：<div class='b51-callout'>📈 <strong>自學成效</strong>：<code>e度＋影片自學 (76.14分)</code> 顯著勝過純影片 (71.61) 與 e度＋課本 (68.12)！<br>🚀 <strong>補救成效</strong>：<code>e度補救 (82.02分)</code> 顯著高於影片補救 (74.38)，低分組更從 57.8 分躍升至 <strong>72.9 分</strong>！<br>🏫 全國 105 個實驗班證實導入 e度具中效果量，加速個人化學習！</div>",
          choices: [
            { text: "🎯 太酷了！來挑戰 B5-1 拿徽章", next: "quiz", isQuiz: true },
            { text: "💡 聽聽講師金句彩蛋", next: "secret", isSpecial: true },
            { text: "↩️ 返回主選單", next: "start" }
          ]
        },
        quiz: {
          text:
            "<strong>【B5-1 演奏廳挑戰題】</strong><br>當大新國小的小朋友問因材網「寫作精靈」或「e度」如何寫作文、解數學題時，e度最正確的作法是什麼？",
          choices: [
            { text: "A. 直接幫學生把整篇作文寫完，讓學生直接複製貼上", next: "quiz_wrong" },
            { text: "B. 用蘇格拉底提問法與暗示／明示鷹架，引導學生一步步思考並表達想法", next: "quiz_right", unlockBadge: "badge_edu" }
          ]
        },
        quiz_wrong: {
          text:
            "哎呀差一點點！🤖 B5-1 簡報特別提醒：<strong>生成式 AI 不是代筆槍手</strong>，不應代替學生完成本來就該學習的思考喔！再試一次吧～",
          choices: [
            { text: "🔁 再答一次：選擇引導思考的 B！", next: "quiz_right", unlockBadge: "badge_edu" }
          ]
        },
        quiz_right: {
          text:
            "🎉 <strong>答對囉！恭喜獲得「🌟 e度智慧學伴徽章」！</strong><br>就像 Bloom (1984) 的「2 Sigma 問題」所示，一對一智慧家教能大幅提升學習成效，而 <strong>e度</strong> 就是透過動態評量與鷹架提問，讓每個孩子都有專屬的 1:1 學習夥伴！",
          choices: [
            { text: "💡 看看講師隱藏彩蛋金句！", next: "secret", isSpecial: true },
            { text: "↩️ 返回主選單", next: "start" }
          ]
        },
        secret: {
          text:
            "🎁 <strong>【B5-1 演奏廳隱藏彩蛋】</strong><div class='b51-callout'>💬 <strong>UNESCO 2019 共識</strong>：「確保 AI 的使用旨在<strong>賦予教師權能，而非取代教師</strong>！」<br>💬 <strong>數位教學指引 3.0</strong>：「數位科技不是目的，而是提升教學與學習成效的好工具與活策略。」<br>💬 <strong>人類的不可取代價值</strong>：專業素養、邏輯推理、創新應變——<strong>我思故我在！</strong><br>🔜 <strong>下一站預告</strong>：歡迎繼續參加 <strong>B5-2 生成式 AI 融入學科領域教學工作坊</strong>，一起實作各科教案與課堂實踐！</div>",
          action: "celebrate_mini",
          choices: [
            { text: "🎯 順便解鎖 e度徽章！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回主選單", next: "start" }
          ]
        }
      }
    },

    {
      id: "npc_teacher",
      name: "數位領航・林老師",
      role: "教務處 × AIPACK 導覽老師",
      location: "A棟文心樓・聰勤門與穿堂一前",
      avatar: "👩‍🏫",
      avatarBg: "linear-gradient(135deg, #20c997, #15aabf)",
      labelText: "👩‍🏫 林老師 (大新簡介 / AIPACK)",
      pos: { x: -45.5, z: 3 },
      facing: -1.3,
      visualType: "teacher",
      badge: {
        id: "badge_aipack",
        icon: "🎓",
        title: "AIPACK 教學領航徽章",
        desc: "掌握大新創校願景與 B5-1 教師 AI 備課・教學・評量三階段！"
      },
      greeting:
        "小新早安！歡迎跨過迎新<strong>「聰勤門」</strong>走進大新國小！我們創立於 1998 年，115 學年度共有 <strong>81 個普通班</strong>，彩虹願景是<strong>「健康自信、探索創新、尊重關懷」</strong>！<br>在文心樓穿堂一旁，我也準備了 <strong>B5-1 教師 AI 素養</strong>小知識要分享喔！",
      nodes: {
        start: {
          choices: [
            { text: "🌈 認識大新國小與 A 棟文心樓空間", next: "campus" },
            { text: "🧩 TPACK 怎麼升級成 AIPACK？", next: "aipack" },
            { text: "📝 老師在備課／教學／評量怎麼用 AI？", next: "three_stage" },
            { text: "🎯 互動小測驗：Prompt 設計與查核！", next: "quiz", isQuiz: true }
          ]
        },
        campus: {
          text:
            "你身後就是五層樓的<strong>A 棟文心樓</strong>！1 樓有穿堂一、教務／學務／總務／人事處室；2 樓是<strong>蔡承憲校長</strong>的校長室與電腦教室；3 樓與 4 樓還擁有超棒的<strong>雙層大圖書室</strong>！<br>全校更配置了 <strong>13 台 Chromebook 與 2 台 iPad 行動學習車</strong>，讓數位科技走進每間教室！",
          choices: [
            { text: "🧩 聽聽 AIPACK 與 UNESCO 框架", next: "aipack" },
            { text: "🎯 挑戰拿領航徽章！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        aipack: {
          text:
            "過去老師熟悉 <strong>TPACK</strong>（科技＋教學＋學科知識），在 B5-1 工作坊中正式進化為 <strong>AIPACK</strong>（人工智慧知識 AIK ＋ 教學知識 PK ＋ 學科知識 CK）！<div class='b51-callout'>🌍 <strong>2024 UNESCO 教師 AI 素養架構 (AI CFT) 五大維度</strong>：以人為本的思維模式、AI 倫理、AI 基礎與應用、AI 賦能教學法、AI 促進專業發展。</div>",
          choices: [
            { text: "📝 看看數位教學指引 3.0 三階段應用", next: "three_stage" },
            { text: "🎯 來做互動測驗拿徽章！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        three_stage: {
          text:
            "依據教育部《中小學數位教學指引 3.0》，老師能在三個階段善用生成式 AI：<div class='b51-callout'>1️⃣ <strong>備課階段</strong>：補充差異化教材、設計分組任務、輔助建立評量規準。<br>2️⃣ <strong>教學階段</strong>：生成生活範例、改寫文本比較、師生共創、引導批判思辨。<br>3️⃣ <strong>評量階段</strong>：輔助命題與回饋分析。<br>✍️ <strong>好 Prompt 四要素</strong>：角色與目的 → 明確任務 → 參考資料 → 注意事項！</div>",
          choices: [
            { text: "🎯 我懂了！來挑戰拿徽章", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        quiz: {
          text:
            "<strong>【AIPACK 實戰考驗】</strong><br>老師請生成式 AI 幫忙編製「素養導向數學試題」後，簡報 P.58 特別提醒老師一定要做哪件事？",
          choices: [
            { text: "A. AI 算數學一定 100% 精準，直接印考卷發下去就行", next: "quiz_wrong" },
            { text: "B. 檢核內容與數字合理性，以教師專業把關並不斷修正！", next: "quiz_right", unlockBadge: "badge_aipack" }
          ]
        },
        quiz_wrong: {
          text:
            "小心陷阱喔！AI 編出的題目雖然情境創新，但有時會出現<strong>不合理的數字或邏輯錯誤</strong>，最終檢核決策一定要靠具備專業素養的老師！",
          choices: [
            { text: "🔁 改成 B：由教師專業查核修正！", next: "quiz_right", unlockBadge: "badge_aipack" }
          ]
        },
        quiz_right: {
          text:
            "🎉 <strong>太棒了！獲得「🎓 AIPACK 教學領航徽章」！</strong><br>記住：AI 是「知其然，不知其所以然」，老師的專業把關與溫度，才是教學最閃亮的核心！",
          choices: [{ text: "↩️ 返回主選單", next: "start" }]
        }
      }
    },

    {
      id: "npc_senior",
      name: "資訊小尖兵・阿智學長",
      role: "六年級電腦教室＆AI 素養守門員",
      location: "A棟文心樓北側・電腦教室與雙層圖書室旁",
      avatar: "🛡️",
      avatarBg: "linear-gradient(135deg, #339af0, #1864ab)",
      labelText: "🛡️ 阿智學長 (AI演進 / 素養倫理)",
      pos: { x: -37, z: -22 },
      facing: -0.6,
      visualType: "senior",
      badge: {
        id: "badge_literacy",
        icon: "🛡️",
        title: "AI 素養守護徽章",
        desc: "掌握 AI 演進史、三大模型特色與 AI 查證／著作權倫理守則！"
      },
      greeting:
        "嗨！這裡抬頭上去就是 A 棟的 <strong>三間電腦教室</strong> 和 <strong>3–4 樓雙層圖書室</strong>，旁邊則是自然科教室林立的 <strong>C 棟北側教學樓</strong>！<br>我們大新學生在資訊應用與太陽能創意競賽常得獎喔～你想認識 AI 演進還是超重要的 <strong>AI 素養守則</strong>？",
      nodes: {
        start: {
          choices: [
            { text: "⏳ 30 秒看懂 AI 進化史 & 三大明星模型", next: "history" },
            { text: "⚖️ 小學生用 AI 必守的倫理與著作權", next: "ethics" },
            { text: "🎯 素養快問快答（解鎖守護徽章！）", next: "quiz", isQuiz: true }
          ]
        },
        history: {
          text:
            "AI 的演進走過四個黃金時期：<br><strong>1950s 專家系統</strong>（MYCIN、ELIZA）→ <strong>1980s 機器學習</strong>（推薦系統、Gmail 過濾）→ <strong>2010s 深度學習</strong>（AlphaGo、自動駕駛）→ <strong>2020s 生成式 AI</strong>（Transformer 注意力機制，多模態生成文字／圖／影／音／程式碼）！<div class='b51-callout'>🌟 <strong>三大常見生成式 AI</strong>：<br>• <strong>ChatGPT</strong>（OpenAI）：創意寫作、開放對話與生圖<br>• <strong>Gemini</strong>（Google）：多模態推理，深度整合 Gmail／雲端硬碟<br>• <strong>Claude</strong>（Anthropic）：合憲 AI、邏輯推理與長文本分析</div>",
          choices: [
            { text: "⚖️ 那使用時有哪些風險和規矩？", next: "ethics" },
            { text: "🎯 來挑戰 AI 素養測驗！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        ethics: {
          text:
            "B5-1 簡報再三提醒同學們，使用生成式 AI 一定要牢記五大鐵律：<div class='b51-callout'>1️⃣ <strong>內容需查證</strong>：AI 可能會「編造」錯誤資訊，切勿 100% 盲信。<br>2️⃣ <strong>使用者負全責</strong>：自己必須為產物的正確性與倫理負責，引用需標註 AI 名稱與日期。<br>3️⃣ <strong>著作權觀念</strong>：依經濟部智慧局見解，純由 AI 獨立生成的作品<strong>不享有著作權</strong>，且仍可能侵犯他人著作權或肖像權。<br>4️⃣ <strong>保護隱私</strong>：絕不輸入個人資料或學校機密。<br>5️⃣ <strong>先厚植基礎知識</strong>：國小階段先打穩基礎，才有判斷真偽的超能力！</div>",
          choices: [
            { text: "🎯 沒問題！接受素養挑戰！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        quiz: {
          text:
            "<strong>【AI 素養守門員考驗】</strong><br>以下關於小學生使用生成式 AI 的觀念，哪一個是<strong>正確的</strong>？",
          choices: [
            { text: "A. 把我的全名、住址和密碼告訴 AI，它就能更懂我", next: "quiz_wrong" },
            { text: "B. 把 AI 當學習夥伴，有禮貌地拆解步驟提問，並查證資料、保護個資與註明出處", next: "quiz_right", unlockBadge: "badge_literacy" }
          ]
        },
        quiz_wrong: {
          text:
            "警報響起！🚨 絕對不能在對話中洩漏個人隱私、住址或學校機密喔！記得選安全又負責任的選項～",
          choices: [
            { text: "🔁 選擇 B：當學習夥伴並保護隱私、查證出處！", next: "quiz_right", unlockBadge: "badge_literacy" }
          ]
        },
        quiz_right: {
          text:
            "🎉 <strong>滿分過關！獲得「🛡️ AI 素養守護徽章」！</strong><br>懂得查證、尊重版權又保護隱私，你就是最棒的數位好公民！",
          choices: [{ text: "↩️ 返回主選單", next: "start" }]
        }
      }
    },

    {
      id: "npc_handball",
      name: "世界冠軍手球隊長・小凱",
      role: "大新手球隊王牌球員",
      location: "藍海操場・手球場球門前",
      avatar: "🤾",
      avatarBg: "linear-gradient(135deg, #fa5252, #e8590c)",
      labelText: "🤾 手球隊長小凱 (射門彩蛋 / 酷英AI)",
      pos: { x: 10, z: 32 },
      facing: -0.4,
      visualType: "handball",
      badge: {
        id: "badge_handball",
        icon: "🏆",
        title: "藍海手球冠軍徽章",
        desc: "在天藍色藍海操場體驗手球射門，並認識語音辨識與酷英 AI！"
      },
      greeting:
        "哈囉！你腳下這片像天空和海洋一樣清爽的天藍色跑道，就是我們大新最有名的<strong>「藍海操場」</strong>！<br>我們大新手球隊曾經遠征<strong>瑞典芭底麗盃</strong>和<strong>斯洛維尼亞歐洲節</strong>勇奪世界冠軍喔！要不要來一記射門，順便聽聽我們怎麼用 AI 練出國英文？",
      nodes: {
        start: {
          choices: [
            { text: "🔥 幫小凱傳球射門！(觸發 3D 動畫彩蛋)", next: "shoot", action: "handball_shoot", isSpecial: true },
            { text: "🗣️ 出國比賽怎麼用「語音辨識 & 酷英 AI」？", next: "cooleng" },
            { text: "🎯 冠軍小測驗（領取冠軍徽章！）", next: "quiz", isQuiz: true }
          ]
        },
        shoot: {
          text:
            "💥 <strong>咻——進球得分！！GOAL!!</strong><br>太帥了吧！你的傳球默契跟我們在瑞典哥特堡奪冠那場一樣厲害！旁邊還有藍黃條紋遮雨棚的<strong>司令台</strong>、籃球場和南側<strong>沙坑</strong>，運動會時全校 81 個班級進場超級壯觀！",
          choices: [
            { text: "🗣️ 聽聽隊員們出國的 AI 英文神器", next: "cooleng" },
            { text: "🎯 拿冠軍徽章！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        cooleng: {
          text:
            "出國跟歐洲各國球員交流時，B5-1 簡報介紹的語音與多模態 AI 工具超派得上用場：<div class='b51-callout'>🎤 <strong>酷英網（Cool English）</strong>：有<strong>語音辨識輔助口說</strong>、<strong>AI 寫作偵錯工具</strong>，還有情境式英語聊天機器人 <strong>CoolEBot</strong>，讓我們隨時練習開口說英文！<br>📷 <strong>Google Lens ＋ Google 翻譯</strong>：拍照就能即時翻譯歐洲路標、菜單，還能辨識動植物！<br>📖 <strong>因材網國語文朗讀語音辨識</strong>：也能幫忙糾正發音喔！</div>",
          choices: [
            { text: "🔥 再來一次帥氣手球射門！", next: "shoot", action: "handball_shoot", isSpecial: true },
            { text: "🎯 挑戰領取冠軍徽章！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        quiz: {
          text:
            "<strong>【藍海操場英文 AI 挑戰】</strong><br>手球隊員想在去瑞典比賽前，練習跟外國選手做「情境式英語對話」與口說發音調整，哪個教育部推廣平台最適合？",
          choices: [
            { text: "A. 酷英網（Cool English）的語音辨識系統與 CoolEBot 聊天機器人", next: "quiz_right", unlockBadge: "badge_handball" },
            { text: "B. 只靠自己背單字完全不開口練習", next: "quiz_wrong" }
          ]
        },
        quiz_wrong: {
          text:
            "只背單字不敢開口，到了歐洲球場會緊張喔！試試看酷英網的 AI 語音與聊天夥伴吧！",
          choices: [
            { text: "🔁 選 A：酷英網 CoolEBot 練英語口說！", next: "quiz_right", unlockBadge: "badge_handball" }
          ]
        },
        quiz_right: {
          text:
            "🎉 <strong>世界冠軍等級！獲得「🏆 藍海手球冠軍徽章」！</strong><br>大新健兒不只球技強，數位與雙語能力也是一流！",
          choices: [
            { text: "🔥 慶祝再射進一球！", next: "shoot", action: "handball_shoot", isSpecial: true },
            { text: "↩️ 返回主選單", next: "start" }
          ]
        }
      }
    },

    {
      id: "npc_heron",
      name: "校園生態客・黑冠麻鷺",
      role: "大新樹蔭下的 5E 探究小老師",
      location: "「世界村」共融遊戲場・木樹屋與草丘旁",
      avatar: "🦜",
      avatarBg: "linear-gradient(135deg, #51cf66, #2b8a3e)",
      labelText: "🦜 黑冠麻鷺 (世界村 / 5E探究)",
      pos: { x: 41.5, z: 24 },
      facing: -1.8,
      visualType: "heron",
      badge: {
        id: "badge_5e",
        icon: "🌿",
        title: "5E 生態探究徽章",
        desc: "暢遊世界村共融遊戲場，學會自然科 5E 探究學習環＋e度！"
      },
      greeting:
        "咕嚕咕嚕～別嚇到，我是常在大新老榕樹下散步的保育鳥朋友<strong>「黑冠麻鷺」</strong>！<br>你身旁是超受歡迎的<strong>「世界村共融遊戲場」</strong>：有五窗原木樹屋、寬版金黃磨石子滑梯、天藍波浪欄杆、<strong>「法國巴黎 9825km」</strong>指標牌，還有綠色攀爬草丘喔！",
      nodes: {
        start: {
          choices: [
            { text: "🕊️ 看看黑冠麻鷺開心拍翅！(互動動作)", next: "flap", action: "heron_flap", isSpecial: true },
            { text: "🔬 用 B5-1「自然科 5E 探究環」觀察校園生態！", next: "five_e" },
            { text: "🎯 5E 探究小挑戰（解鎖生態徽章！）", next: "quiz", isQuiz: true }
          ]
        },
        flap: {
          text:
            "咕嚕！拍拍翅膀伸個懶腰～大新環境教育網還特別幫我寫過《校園裡的小客人－黑冠麻鷺》專欄喔！旁邊樹屋的「世界村」飛機路標，提醒大家從大新出發、放眼全世界！",
          choices: [
            { text: "🔬 教我自然科 5E 探究＋e度！", next: "five_e" },
            { text: "🎯 挑戰拿生態徽章！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        five_e: {
          text:
            "想研究「為什麼黑冠麻鷺雨後特別容易出現在草地」或「怎麼增強電磁鐵磁力」？B5-1 簡報教我們把 <strong>自然 5E 探究環</strong> 結合 <strong>四學＋e度</strong>：<div class='b51-callout'>1️⃣ <strong>參與 (Engagement)</strong>：關鍵提問引發好奇心<br>2️⃣ <strong>探索 (Exploration)</strong>：小組設計實驗，請通用型 e度提醒<strong>變因控制</strong>！<br>3️⃣ <strong>解釋 (Explanation)</strong>：以證據和科學概念說明發現<br>4️⃣ <strong>精緻化 (Elaboration)</strong>：組間論證分享，應用到新情境<br>5️⃣ <strong>評量 (Evaluation)</strong>：透過因材網數位診斷檢核迷思！</div>",
          choices: [
            { text: "🎯 我學會 5E 了！來答題拿徽章", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        quiz: {
          text:
            "<strong>【自然科 5E 探究挑戰】</strong><br>小朋友在「探索階段」設計科學實驗時常忽略控制變因，這時候生成式 AI（e度）最適合提供什麼協助？",
          choices: [
            { text: "A. 提出實驗設計參考方向，並用提問引導學生思考各項變因", next: "quiz_right", unlockBadge: "badge_5e" },
            { text: "B. 直接編造一組假的實驗數據，讓學生不用做實驗", next: "quiz_wrong" }
          ]
        },
        quiz_wrong: {
          text:
            "咕嚕～科學探究最重視真實證據與動手實驗，可不能捏造數據喔！",
          choices: [
            { text: "🔁 選 A：引導設計實驗與控制變因！", next: "quiz_right", unlockBadge: "badge_5e" }
          ]
        },
        quiz_right: {
          text:
            "🎉 <strong>咕嚕咕嚕大成功！獲得「🌿 5E 生態探究徽章」！</strong><br>下次在校園草皮遇見我，記得保持溫柔距離、用科學家的眼睛觀察我喔！",
          choices: [
            { text: "🕊️ 再看一次黑冠麻鷺開心拍翅", next: "flap", action: "heron_flap", isSpecial: true },
            { text: "↩️ 返回主選單", next: "start" }
          ]
        }
      }
    },

    {
      id: "npc_reader",
      name: "書香導覽員・小晴",
      role: "B棟中庭＆閱讀共創小天使",
      location: "B棟回字中庭・太陽／月亮廣場",
      avatar: "📖",
      avatarBg: "linear-gradient(135deg, #fcc419, #f76707)",
      labelText: "📖 小晴 (太陽月亮廣場 / 文思精靈)",
      pos: { x: 8, z: -56 },
      facing: 0.2,
      visualType: "student_girl",
      badge: {
        id: "badge_reading",
        icon: "📚",
        title: "書香文思共創徽章",
        desc: "探索太陽月亮廣場，掌握國語文／英語 CLAPS 與各大 AI 學習平台！"
      },
      greeting:
        "歡迎來到 B 棟回字建築環抱的<strong>「太陽廣場 ＆ 月亮廣場」</strong>！地上有太陽馬賽克、旁邊有月亮銅雕，B 棟地下室還藏著珍貴的<strong>校史室與 4 間音樂教室</strong>，5 樓還有超酷的<strong>空中遊戲場</strong>呢！<br>我們大新最重視晨讀與閱讀認證，想認識 AI 怎麼幫國語文和英語學習加分嗎？",
      nodes: {
        start: {
          choices: [
            { text: "✍️ 國語文「混合教學＋四學＋e度」與文思精靈", next: "chinese" },
            { text: "🌍 英語「CLAPS」與國際各大 AI 學習平台", next: "platforms" },
            { text: "🎯 閱讀小挑戰（領取書香徽章！）", next: "quiz", isQuiz: true }
          ]
        },
        chinese: {
          text:
            "在大新晨讀和國語課上，結合 B5-1 的<strong>國語文混合教學＋四學＋e度</strong>超有層次：<div class='b51-callout'>📖 <strong>五大閱讀步驟</strong>：文本概覽 → 字詞理解 → 內容深究（自然段／意義段）→ 形式深究（概念圖）→ 活動統整（摘取大意與延伸創作）。<br>✨ <strong>文思精靈 ＆ 因材網引導式寫作</strong>：會一步步引導孩子提取重點、推論與批判思考，再自動批閱給予暖心修改建議！</div>",
          choices: [
            { text: "🌍 看看英語 CLAPS 和狐狸貓、Khanmigo！", next: "platforms" },
            { text: "🎯 來答題拿書香徽章！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        platforms: {
          text:
            "B5-1 簡報也幫我們盤點了超多結合生成式 AI 的超讚學習平台：<div class='b51-callout'>🦊 <strong>均一教育平台「AI 狐狸貓」</strong>：陪伴看教學影片、激發深入思考。<br>🎓 <strong>可汗學院「Khanmigo」</strong>：1 對 1 AI 助教，具風險安全監控。<br>🪄 <strong>MagicSchool AI</strong>：多元教育任務機器人，減輕教師行政負擔。<br>🔤 <strong>國小英語 CLAPS 架構</strong>：Connect(連結) → Learn(學習) → Apply(應用) → Present(展示) → Strengthen(深化)！</div>",
          choices: [
            { text: "🎯 挑戰拿書香徽章！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        quiz: {
          text:
            "<strong>【太陽廣場閱讀挑戰】</strong><br>下列哪一組正確配對了「台灣本土數位學習平台」與其「AI 學習夥伴」？",
          choices: [
            { text: "A. 因材網「e度」＋ 均一教育平台「AI 狐狸貓」＋ 酷英網「CoolEBot」", next: "quiz_right", unlockBadge: "badge_reading" },
            { text: "B. 以上平台都還沒有結合任何 AI 功能", next: "quiz_wrong" }
          ]
        },
        quiz_wrong: {
          text:
            "不對喔！臺灣的三大數位學習平台都已經超前部署，有專屬的可愛 AI 學習夥伴陪伴大家了呢！",
          choices: [
            { text: "🔁 選 A：e度、AI 狐狸貓、CoolEBot！", next: "quiz_right", unlockBadge: "badge_reading" }
          ]
        },
        quiz_right: {
          text:
            "🎉 <strong>書香滿分！獲得「📚 書香文思共創徽章」！</strong><br>記得每天晨讀也要像大新校訓一樣，保持探索與創新的熱情喔！",
          choices: [{ text: "↩️ 返回主選單", next: "start" }]
        }
      }
    },

    {
      id: "npc_mrt",
      name: "阿綠站長",
      role: "捷運文心森林公園站 ＆ 周邊生活圈達人",
      location: "校門對面・文心森林公園與捷運站出口",
      avatar: "🚇",
      avatarBg: "linear-gradient(135deg, #2b8a3e, #40c057)",
      labelText: "🚇 阿綠站長 (森林公園 / 素養數學題)",
      pos: { x: -108, z: 22 },
      facing: 1.5,
      visualType: "mrt_staff",
      badge: {
        id: "badge_park",
        icon: "🚇",
        title: "文心生活圈探索徽章",
        desc: "暢遊文心森林公園、圓滿劇場與 IKEA，並破解真實情境數學素養題！"
      },
      greeting:
        "歡迎走出大新國小正門、搭乘<strong>臺中捷運綠線「文心森林公園站 (G10a)」</strong>！<br>2017 年捷運首列車亮相時還曾在大新校門口停留呢！你身後這片 8.88 公頃的綠海，就是臺中市區最美的<strong>文心森林公園</strong>！",
      nodes: {
        start: {
          choices: [
            { text: "🎪 介紹圓滿戶外劇場、12感官與苦楝花雪！", next: "park" },
            { text: "🛋️ 西北角那個超大的藍黃建築是 IKEA 嗎？", next: "ikea" },
            { text: "🎯 B5-1 素養數學題挑戰（領取生活圈徽章！）", next: "quiz", isQuiz: true }
          ]
        },
        park: {
          text:
            "大新國小的鄰居超豪華！步行 1 分鐘就到的<strong>文心森林公園</strong>有四大必看風景：<div class='b51-callout'>🎪 <strong>圓滿戶外劇場</strong>：白色大型張力膜頂天幕，以「蒼穹為幕、綠草為席」打造，可容納 <strong>15,000 人</strong>！<br>🛝 <strong>12 感官遊戲體驗區</strong>：有少見的「木珠溜滑梯」、伸縮木樁、盤型鞦韆與細白沙坑！<br>🌸 <strong>苦楝樹綠廊</strong>：沿向上路二段種植 70 餘株，春天滿開淡紫花雪！<br>📸 <strong>TAICHUNG 紅色大字 ＆ 溜冰場</strong>：就在捷運站南側草坪！</div>",
          choices: [
            { text: "🛋️ 看看 IKEA 與周邊美食生活圈", next: "ikea" },
            { text: "🎯 來解真實情境素養數學題！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        ikea: {
          text:
            "沒錯！順著向上路二段往西北步行 5–6 分鐘，就是<strong>全臺最大、賣場超過 11,000 坪的 IKEA 臺中店</strong>！頂樓還有全球首座<strong>「IKEA 空中花園」</strong>！<br>除此之外，周邊還有<strong>公益路美食商圈</strong>、<strong>益品書屋</strong>、<strong>豐樂雕塑公園</strong>，以及歷史悠久的<strong>南屯老街與萬和宮（犁頭店文化）</strong>喔！",
          choices: [
            { text: "🎯 挑戰生活圈素養數學題拿徽章！", next: "quiz", isQuiz: true },
            { text: "↩️ 返回", next: "start" }
          ]
        },
        quiz: {
          text:
            "<strong>【B5-1 素養導向「比與比例式」真實情境題】</strong>（呼應簡報 P.55 & P.59！）<br>從大新國小大門走到正對面的<strong>圓滿戶外劇場</strong>約 <strong>120 公尺</strong>，走到<strong>IKEA 臺中店</strong>約 <strong>480 公尺</strong>。<br>請問「大門到圓滿劇場」與「大門到 IKEA」的距離最簡整數比是多少呢？",
          choices: [
            { text: "A. 1 : 4（走到 IKEA 約是走到劇場的 4 倍距離！）", next: "quiz_right", unlockBadge: "badge_park" },
            { text: "B. 1 : 2", next: "quiz_wrong" },
            { text: "C. 4 : 1", next: "quiz_wrong" }
          ]
        },
        quiz_wrong: {
          text:
            "再算一下喔！120 公尺與 480 公尺，前後項同時除以 120，480 ÷ 120 等於多少呢？就像 e度數學學伴一樣，一步步拆解就對了！",
          choices: [
            { text: "🔁 算出來了！是 1 : 4 (選 A)！", next: "quiz_right", unlockBadge: "badge_park" }
          ]
        },
        quiz_right: {
          text:
            "🎉 <strong>精準解題！獲得「🚇 文心生活圈探索徽章」！</strong><br>把真實的大新校園與周邊景點變成「素養導向數學題」，這正是 B5-1 生成式 AI 融入生活情境教學的最佳示範！",
          choices: [{ text: "↩️ 返回主選單", next: "start" }]
        }
      }
    }
  ],

  // B5-1 研習重點速查卡（點選上方「B5-1 彩蛋手冊」可隨時在台上投影展示！）
  b51Handbook: [
    {
      title: "1️⃣ 國際趨勢與教師賦能",
      body: "UNESCO 2019 共識與 2024 教師 AI 素養架構（AI CFT）強調：AI 旨在賦予教師權能而非取代教師。日韓亦積極推動 LEAF 證據分析與 AI 數位教科書（AIDT）。"
    },
    {
      title: "2️⃣ AI 演進與生成式 AI",
      body: "專家系統 (1950s) → 機器學習 (1980s) → 深度學習 (2010s) → 生成式 AI (2020s，Transformer 多模態輸出)。代表模型：ChatGPT、Gemini、Claude。"
    },
    {
      title: "3️⃣ AIPACK 與數位教學指引 3.0",
      body: "從 TPACK 進化為 AIPACK；教師於「備課、教學、評量」三階段適切導入，設計 Prompt 掌握「角色目的、明確任務、參考資料、注意事項」並由專業把關。"
    },
    {
      title: "4️⃣ 四學模式 × 教育部因材網 e度",
      body: "「學生自學 → 組內共學 → 組間互學 → 教師導學」搭配學科型／通用型 e度（蘇格拉底提問＋動態評量＋5E/CLAPS/閱讀寫作精靈），實證顯著提升學習與補救成效！"
    },
    {
      title: "5️⃣ 學生 AI 素養與著作權倫理",
      body: "AI 內容不可靠需查證、使用者必須負責、純 AI 產物不享著作權且可能侵權、保護個人與學校隱私、禮貌切分提問——人類的思辨與創新無可取代（我思故我在）。"
    },
    {
      title: "6️⃣ 台灣多元 AI 教育生態圈",
      body: "整合因材網 e度、酷英網 CoolEBot 與語音辨識、均一 AI 狐狸貓、Khanmigo 與 MagicSchool AI；下一站歡迎續航「B5-2 生成式 AI 融入學科領域教學工作坊」！"
    }
  ]
};
