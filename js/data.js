/* ============================================================
   百团大战 · 学生社团联合会 —— 全站数据文件 (data.js)
   ------------------------------------------------------------
   说明：网站所有图片与内容数据集中存放于此，
        各页面通过读取 SITE 对象自动渲染；
        后续更换真实图片时只需修改本文件的路径即可。
   时间基准：2026 年 11 月（纳新季进行中）
   ============================================================ */

const SITE = {

  /* ---------------- 网站基础信息 ---------------- */
  name: "百团大战",
  fullName: "学生社团联合会",

  /* ---------------- 首页滚动公告（文字滚动效果） ---------------- */
  ticker: [
    "2026 年秋季纳新火热进行中：11 月 10 日 — 11 月 30 日，线上通道 & 中心广场「百团大战」现场同步开放",
    "现场纳新 11 月 12 日 — 14 日举行：12 日文化艺术 / 体育竞技，13 日学术科技，14 日公益实践 & 兴趣社交",
    "祝贺 AI 机器人协会斩获 RoboMaster 机甲大师区域赛一等奖，战队纳新面试 11 月 13 日实验楼 B203 见",
    "流年乐队 × 炫舞门街舞社 将在 12·18「星河」迎新晚会联合开场，敬请期待",
    "光影摄影协会「初冬物语」外拍采风 11 月 21 日出发，报名从速",
    "网络安全协会 CTF 新生赛 12 月 6 日决赛，欢迎零基础同学围观学习",
    "汉风雅韵汉服社「秋日雅集」11 月 14 日樱花大道开幕，着汉服入场有惊喜"
  ],

  /* ---------------- 首页数据统计（数字滚动动画，四项均带悬停弹层） ---------------- */
  stats: [
    { num: 17,  suffix: "", label: "在册社团", pop: "clubs" },     /* 弹出社团清单 */
    { num: 689, suffix: "", label: "社团成员", pop: "members" },   /* 弹出人数分布 */
    { num: 126, suffix: "", label: "年度活动", pop: "activities" }, /* 弹出近期活动 */
    { num: 58,  suffix: "", label: "所获荣誉", pop: "honors" }     /* 弹出荣誉列表 */
  ],

  /* ---------------- 社团五大分类 ---------------- */
  categories: [
    { id: "art",    name: "文化艺术", color: "#ff5c8a", icon: "🎨", desc: "舞台与镜头，浪漫表达" },
    { id: "tech",   name: "学术科技", color: "#00d4ff", icon: "🤖", desc: "代码与思维，探索未知" },
    { id: "sport",  name: "体育竞技", color: "#ffb84d", icon: "🏀", desc: "汗水与对抗，热血沸腾" },
    { id: "public", name: "公益实践", color: "#3df0c0", icon: "🌿", desc: "奉献与温暖，点亮他人" },
    { id: "fun",    name: "兴趣社交", color: "#b18cff", icon: "🎲", desc: "同好相聚，快乐加倍" }
  ],

  /* ---------------- 社团挂靠/指导单位（校级社团体系） ----------------
     17 个社团均为校级社团：在社联注册、面向全校招新，
     部分社团同时挂靠二级学院获得专业指导 */
  depts: {
    1: "校团委直属 · 文化艺术教研室指导",
    2: "校团委直属",
    3: "校团委直属",
    4: "挂靠艺术设计学院",
    5: "挂靠艺术设计学院",
    6: "挂靠艺术设计学院",
    7: "挂靠机械与电气工程学院",
    8: "挂靠计算机与人工智能学院",
    9: "挂靠计算机与人工智能学院",
    10: "挂靠外国语学院",
    11: "校团委直属 · 体育部指导",
    12: "校团委直属",
    13: "校团委直属 · 体育部指导",
    14: "校团委直属 · 团委志愿服务中心共建",
    15: "挂靠土木水利学院（环境方向）",
    16: "校团委直属",
    17: "校团委直属 · 基础教学部指导"
  },

  /* ---------------- 17 个社团数据 ----------------
     cat 对应 categories 的 id；cover 为封面图；
     album 为详情弹窗中的活动相册（3 张） */
  clubs: [
    {
      id: 1, name: "光影摄影协会", cat: "art", color: "#ff7ab8",
      founded: 2015, members: 45, hot: 4.9,
      slogan: "相机，是我们观察世界的另一只眼睛",
      desc: "光影摄影协会成立于 2015 年，下设人像、风光、纪实三个方向小组。每周组织外拍采风与后期课堂，年度举办校园摄影大赛，优秀作品将在文化节集中展出。",
      tags: ["人像", "风光", "后期修图", "外拍采风"],
      cover: "images/clubs/club01.jpg?v=20261108i",
      album: ["images/activities/act7.jpg?v=20261108i", "images/gallery/photo04.jpg?v=20261108i", "images/gallery/photo23.jpg?v=20261108i"]
    },
    {
      id: 2, name: "炫舞门街舞社", cat: "art", color: "#ff5c5c",
      founded: 2013, members: 65, hot: 5.0,
      slogan: "用身体，炸掉每一个舞台",
      desc: "校内规模最大的舞团，涵盖 Breaking、Hip-hop、Jazz、Urban 等多个舞种。零基础分层教学，每年输送节目登上迎新晚会舞台，是「百团大战」人气王。",
      tags: ["Breaking", "Hip-hop", "Jazz", "齐舞大赛"],
      cover: "images/clubs/club02.jpg?v=20261108i",
      album: ["images/activities/act10.jpg?v=20261108i", "images/gallery/photo03.jpg?v=20261108i", "images/gallery/photo21.jpg?v=20261108i"]
    },
    {
      id: 3, name: "流年乐队", cat: "art", color: "#ff9d5c",
      founded: 2010, members: 26, hot: 4.8,
      slogan: "主唱、吉他、贝斯、鼓——青春万岁",
      desc: "成立十余年的老牌乐队，从草坪弹唱唱到 livehouse。每学期举办「不插电之夜」，年末联合各社团举办跨年专场，琴房与排练室常年开放。",
      tags: ["Livehouse", "草坪弹唱", "原创音乐", "不插电之夜"],
      cover: "images/clubs/club03.jpg?v=20261108i",
      album: ["images/gallery/photo06.jpg?v=20261108i", "images/gallery/photo18.jpg?v=20261108i", "images/gallery/photo01.jpg?v=20261108i"]
    },
    {
      id: 4, name: "汉风雅韵汉服社", cat: "art", color: "#f0a6ff",
      founded: 2017, members: 35, hot: 4.7,
      slogan: "岂曰无衣，与子同袍",
      desc: "以汉服为载体传承传统礼仪与节日文化。春有花朝游园，秋有中秋祭月，冬至围炉煮茶；社内设有妆造、形制研究小组，出片率常年全校第一。",
      tags: ["汉服游园", "传统节日", "礼仪课堂", "国风出片"],
      cover: "images/clubs/club04.jpg?v=20261108i",
      album: ["images/activities/act9.jpg?v=20261108i", "images/gallery/photo09.jpg?v=20261108i", "images/gallery/photo24.jpg?v=20261108i"]
    },
    {
      id: 5, name: "翰墨书法社", cat: "art", color: "#d4b483",
      founded: 2012, members: 20, hot: 4.6,
      slogan: "笔墨纸砚，静心养性",
      desc: "楷行草隶篆五体皆修，每周临帖打卡。年度书画展吸引全校师生观展，春节前的春联义写活动已成为校园传统，义卖所得全部捐入公益基金。",
      tags: ["临帖打卡", "书画展", "春联义写", "篆刻"],
      cover: "images/clubs/club05.jpg?v=20261108i",
      album: ["images/gallery/photo08.jpg?v=20261108i", "images/gallery/photo24.jpg?v=20261108i", "images/gallery/photo14.jpg?v=20261108i"]
    },
    {
      id: 6, name: "幻次元动漫Cos社", cat: "art", color: "#a78bfa",
      founded: 2016, members: 66, hot: 4.9,
      slogan: "二次元浓度超标的现场",
      desc: "涵盖 Cos 出片、宅舞、Wota 艺与漫画创作。每年组织社员出征各大漫展，舞台剧《千年纸鸢》获省高校动漫文化节银奖，道具妆造组常年接单校园晚会。",
      tags: ["Cosplay", "宅舞", "漫展出征", "舞台剧"],
      cover: "images/clubs/club06.jpg?v=20261108i",
      album: ["images/gallery/photo11.jpg?v=20261108i", "images/gallery/photo05.jpg?v=20261108i", "images/gallery/photo16.jpg?v=20261108i"]
    },
    {
      id: 7, name: "AI机器人协会", cat: "tech", color: "#38bdf8",
      founded: 2018, members: 32, hot: 4.8,
      slogan: "让钢铁拥有灵魂",
      desc: "以 RoboMaster 机甲大师赛为核心，分组负责机械结构、电控与视觉算法。实验室全天开放，2026 年区域赛一等奖；零基础新生将由老队员一对一带入门。",
      tags: ["RoboMaster", "开源硬件", "视觉算法", "机甲对战"],
      cover: "images/clubs/club07.jpg?v=20261108i",
      album: ["images/activities/act4.jpg?v=20261108i", "images/gallery/photo07.jpg?v=20261108i", "images/gallery/photo22.jpg?v=20261108i"]
    },
    {
      id: 8, name: "网络安全协会", cat: "tech", color: "#22d3ee",
      founded: 2014, members: 24, hot: 4.7,
      slogan: "以攻促防，白帽为荣",
      desc: "专注 CTF 夺旗赛与漏洞挖掘研究，每周开展 Web 安全、逆向、密码学专题训练营。承办校园 CTF 新生赛，与多家安全企业建立实习内推通道。",
      tags: ["CTF夺旗", "漏洞挖掘", "安全讲座", "企业内推"],
      cover: "images/clubs/club08.jpg?v=20261108i",
      album: ["images/gallery/photo22.jpg?v=20261108i", "images/gallery/photo14.jpg?v=20261108i", "images/gallery/photo07.jpg?v=20261108i"]
    },
    {
      id: 9, name: "数学建模协会", cat: "tech", color: "#60a5fa",
      founded: 2011, members: 30, hot: 4.6,
      slogan: "用数学描述世界",
      desc: "备战全国大学生数学建模竞赛与国际赛 MCM/ICM 的主力阵营。暑期封闭集训 + 论文研讨双轨制，近三年累计获国家级奖项 21 项。",
      tags: ["国赛美赛", "暑期集训", "论文研讨", "MATLAB/Python"],
      cover: "images/clubs/club09.jpg?v=20261108i",
      album: ["images/gallery/photo14.jpg?v=20261108i", "images/gallery/photo22.jpg?v=20261108i", "images/gallery/photo04.jpg?v=20261108i"]
    },
    {
      id: 10, name: "疯狂英语协会", cat: "tech", color: "#34d399",
      founded: 2009, members: 42, hot: 4.5,
      slogan: "Speak out, stand out!",
      desc: "历史最悠久的语言类社团。每日晨读角、每周英语角、外教主题沙龙不间断；每年举办新生英语演讲比赛与配音大赛，是四六级备考的打卡圣地。",
      tags: ["英语角", "晨读打卡", "演讲比赛", "外教沙龙"],
      cover: "images/clubs/club10.jpg?v=20261108i",
      album: ["images/gallery/photo05.jpg?v=20261108i", "images/activities/act11.jpg?v=20261108i", "images/gallery/photo17.jpg?v=20261114f"]
    },
    {
      id: 11, name: "灌篮篮球社", cat: "sport", color: "#fb923c",
      founded: 2008, members: 58, hot: 4.8,
      slogan: "直到最后一秒，也不放弃",
      desc: "运营校园篮球联赛与院系杯两大品牌赛事，日常约球风雨无阻。社内裁判组、记录台培训体系完整，新生杯 MVP 将直通校队试训。",
      tags: ["校园联赛", "院系杯", "新生杯", "日常约球"],
      cover: "images/clubs/club11.jpg?v=20261108i",
      album: ["images/activities/act5.jpg?v=20261108i", "images/gallery/photo02.jpg?v=20261108i", "images/gallery/photo13.jpg?v=20261108i"]
    },
    {
      id: 12, name: "电竞社", cat: "sport", color: "#f472b6",
      founded: 2015, members: 68, hot: 5.0,
      slogan: "团结、拼搏、永不言弃",
      desc: "全校人数最多的社团。主办「峡谷杯」「巅峰联赛」等品牌赛事，战队管理、解说培养、赛事导播分工完备；线下观赛派对每逢大赛座无虚席。",
      tags: ["峡谷杯", "校园联赛", "观赛派对", "解说培养"],
      cover: "images/clubs/club12.jpg?v=20261108i",
      album: ["images/activities/act8.jpg?v=20261108i", "images/gallery/photo12.jpg?v=20261108i", "images/gallery/photo27.jpg?v=20261108i"]
    },
    {
      id: 13, name: "疾风羽毛球社", cat: "sport", color: "#facc15",
      founded: 2012, members: 34, hot: 4.5,
      slogan: "比风更快的杀球",
      desc: "每周三馆固定场地，从握拍到步伐系统教学。承办院际羽毛球联赛与新生杯，社内积分循环赛全年不断，「羽你同行」双打友谊赛面向全校开放。",
      tags: ["院际联赛", "新生杯", "积分循环赛", "系统教学"],
      cover: "images/clubs/club13.jpg?v=20261108i",
      album: ["images/gallery/photo13.jpg?v=20261108i", "images/activities/act5.jpg?v=20261108i", "images/gallery/photo21.jpg?v=20261108i"]
    },
    {
      id: 14, name: "青年志愿者协会", cat: "public", color: "#2dd4bf",
      founded: 2007, members: 62, hot: 4.9,
      slogan: "奉献、友爱、互助、进步",
      desc: "校志愿服务总队，年均志愿服务时长超两万小时。常态化开展敬老院陪伴、乡村支教、大型赛会服务；星级志愿者认证体系与公益学分挂钩。",
      tags: ["敬老院陪伴", "乡村支教", "赛会服务", "志愿时长认证"],
      cover: "images/clubs/club14.jpg?v=20261108i",
      album: ["images/activities/act6.jpg?v=20261108i", "images/gallery/photo15.jpg?v=20261108i", "images/gallery/photo25.jpg?v=20261108i"]
    },
    {
      id: 15, name: "绿野环保协会", cat: "public", color: "#4ade80",
      founded: 2010, members: 23, hot: 4.4,
      slogan: "守护绿色校园，从一件小事做起",
      desc: "发起校园碳普查、旧物置换市集与无废实验室行动。植树节认养绿植、地球一小时熄灯音乐会，把环保做成所有人都能参与的生活方式。",
      tags: ["旧物置换", "植树认养", "碳普查", "地球一小时"],
      cover: "images/clubs/club15.jpg?v=20261108i",
      album: ["images/gallery/photo10.jpg?v=20261108i", "images/gallery/photo23.jpg?v=20261108i", "images/gallery/photo20.jpg?v=20261108i"]
    },
    {
      id: 16, name: "谜之屋桌游推理社", cat: "fun", color: "#c084fc",
      founded: 2019, members: 38, hot: 4.7,
      slogan: "每一局，都是一个新的剧本",
      desc: "馆藏实体桌游 200+ 款，狼人杀、剧本杀、德式策略分组开桌。每周五「桌游之夜」固定营业，原创剧本《雾锁钟楼》入选高校推理联展。",
      tags: ["狼人杀", "剧本杀", "德式桌游", "原创剧本"],
      cover: "images/clubs/club16.jpg?v=20261108i",
      album: ["images/gallery/photo11.jpg?v=20261108i", "images/gallery/photo05.jpg?v=20261108i", "images/gallery/photo28.jpg?v=20261108i"]
    },
    {
      id: 17, name: "星野天文社", cat: "fun", color: "#818cf8",
      founded: 2013, members: 21, hot: 4.6,
      slogan: "仰望星空，脚踏实地",
      desc: "拥有校内天文台与两台专业级望远镜。每月举办路边天文夜，英仙座流星雨守候活动通宵达旦；天文摄影作品多次登上科普杂志。",
      tags: ["路边天文夜", "流星雨守候", "天文摄影", "科普讲堂"],
      cover: "images/clubs/club17.jpg?v=20261108i",
      album: ["images/gallery/photo19.jpg?v=20261108i", "images/gallery/photo29.jpg?v=20261108i", "images/gallery/photo23.jpg?v=20261108i"]
    }
  ],

  /* ---------------- 首页轮播图（6 张） ---------------- */
  banners: [
    {
      src: "images/banner/banner1.jpg?v=20261108i",
      tag: "2026 纳新季",
      title: "百团大战 · 等你入列",
      sub: "17 大社团同日开摊，总有一个位置属于你的热爱"
    },
    {
      src: "images/banner/banner2.jpg?v=20261108i",
      tag: "社团文化节",
      title: "热爱不设限",
      sub: "舞台、赛场、星空与远方——你的大学从加入开始"
    },
    {
      src: "images/banner/banner3.jpg?v=20261108i",
      tag: "迎新晚会",
      title: "舞台已就绪",
      sub: "灯光亮起的那一刻，主角就是你自己"
    },
    {
      src: "images/banner/banner4.jpg?v=20261108i",
      tag: "青春仪式",
      title: "以热爱，立誓言",
      sub: "护旗手迈出的每一步，都踩在热爱的节拍上"
    },
    {
      src: "images/banner/banner5.jpg?v=20261108i",
      tag: "青春现场",
      title: "让大学生活燃起来",
      sub: "每一次排练、每一场比赛、每一场活动，都算数"
    },
    {
      src: "images/banner/banner6.jpg?v=20261108i",
      tag: "星辰大海",
      title: "和我们一起发光",
      sub: "社联大家庭 689 名成员，在线等一位新朋友"
    }
  ],

  /* ---------------- 首页精选社团（展示 6 个） ---------------- */
  featured: [2, 1, 7, 6, 4, 12],

  /* ---------------- 社联人员（关于页使用，已脱敏） ---------------- */
  staff: [
    { name: "林**", role: "主席团 · 主席",     duty: "统筹社联全局工作，分管百团大战纳新季" },
    { name: "周**", role: "主席团 · 副主席",   duty: "分管活动策划部，负责文化节与迎新晚会" },
    { name: "吴**", role: "主席团 · 副主席",   duty: "分管宣传部与新媒体中心，负责品牌运营" },
    { name: "郑**", role: "办公室 · 部长",     duty: "档案管理、会议纪要与日常值班安排" },
    { name: "冯**", role: "活动策划部 · 部长", duty: "百团大战、文化节等大型活动的策划执行" },
    { name: "蒋**", role: "宣传部 · 部长",     duty: "海报设计、推文撰写与视觉规范管理" },
    { name: "沈**", role: "外联部 · 部长",     duty: "企业赞助洽谈、校际交流与资源对接" },
    { name: "韩**", role: "监察部 · 部长",     duty: "活动审批、财务监督与社团星级评定" },
    { name: "曹**", role: "新媒体中心 · 主任", duty: "直播技术支持、官网运维与活动数据统计" }
  ],

  /* ---------------- 全年活动总日程（活动风采页，悬停行显示图片） ----------------
     imgs：悬停时 1~3 张图片来回切换 */
  schedule: [
    { date: "11 月 12 日", week: "星期四", time: "09:00 - 17:00", place: "中心广场",           event: "「百团大战」纳新开幕 · 全社团联合摆摊", club: "社联",             imgs: ["images/activities/act1.jpg?v=20261108i", "images/gallery/photo21.jpg?v=20261108i"] },
    { date: "11 月 12 日", week: "星期四", time: "19:00 - 21:00", place: "活动中心多功能厅",   event: "街舞社 Open 舞会 · 新生体验专场",       club: "炫舞门街舞社",     imgs: ["images/gallery/photo03.jpg?v=20261108i"] },
    { date: "11 月 13 日", week: "星期五", time: "14:00 - 17:00", place: "实验楼 B203",        event: "机器人新生体验日 · 机甲操控初体验",     club: "AI机器人协会",     imgs: ["images/activities/act4.jpg?v=20261108i", "images/gallery/photo07.jpg?v=20261108i"] },
    { date: "11 月 13 日", week: "星期五", time: "19:00 - 21:30", place: "体育馆",             event: "校园篮球新生杯 · 揭幕战",               club: "灌篮篮球社",       imgs: ["images/activities/act5.jpg?v=20261108i", "images/gallery/photo02.jpg?v=20261108i"] },
    { date: "11 月 14 日", week: "星期六", time: "09:00 - 12:00", place: "樱花大道",           event: "汉服社「秋日雅集」· 投壶点茶体验",      club: "汉风雅韵汉服社",   imgs: ["images/activities/act9.jpg?v=20261108i", "images/gallery/photo09.jpg?v=20261108i"] },
    { date: "11 月 14 日", week: "星期六", time: "15:00 - 17:00", place: "羽毛球馆",           event: "羽毛球新生友谊赛 · 现场报名上场",       club: "疾风羽毛球社",     imgs: ["images/gallery/photo13.jpg?v=20261108i"] },
    { date: "11 月 15 日", week: "星期日", time: "19:00 - 21:00", place: "外语楼报告厅",       event: "英语角 · 外教主题沙龙",                 club: "疯狂英语协会",     imgs: ["images/activities/act11.jpg?v=20261108i"] },
    { date: "11 月 18 日", week: "星期二", time: "19:00 - 21:00", place: "学术报告厅",         event: "「峡谷杯」电竞小组赛 · 线下观赛夜",     club: "电竞社",           imgs: ["images/activities/act8.jpg?v=20261108i", "images/gallery/photo12.jpg?v=20261108i"] },
    { date: "11 月 19 日", week: "星期三", time: "16:00 - 17:30", place: "书法教室",           event: "书法公开课 · 零基础临帖体验",           club: "翰墨书法社",       imgs: ["images/gallery/photo08.jpg?v=20261108i"] },
    { date: "11 月 21 日", week: "星期六", time: "全天",          place: "黄山宏村",           event: "摄影协会「初冬物语」外拍采风",          club: "光影摄影协会",     imgs: ["images/activities/act7.jpg?v=20261108i", "images/gallery/photo04.jpg?v=20261108i", "images/gallery/photo23.jpg?v=20261108i"] },
    { date: "11 月 22 日", week: "星期日", time: "09:00 - 17:00", place: "心桥敬老院",         event: "敬老月志愿行动 · 文艺汇演陪伴",         club: "青年志愿者协会",   imgs: ["images/activities/act6.jpg?v=20261108i", "images/gallery/photo05.jpg?v=20261108i"] },
    { date: "11 月 23 日", week: "星期一", time: "14:00 - 18:00", place: "活动中心排练厅",     event: "Cos 舞台剧《千年纸鸢》排练观摩日",      club: "幻次元动漫Cos社",  imgs: ["images/gallery/photo11.jpg?v=20261108i"] },
    { date: "11 月 25 日", week: "星期三", time: "14:00 - 16:00", place: "图书馆前广场",       event: "旧物置换市集 · 绿色兑换计划",           club: "绿野环保协会",     imgs: ["images/gallery/photo10.jpg?v=20261108i", "images/gallery/photo20.jpg?v=20261108i"] },
    { date: "11 月 26 日", week: "星期四", time: "19:00 - 21:00", place: "实验楼机房",         event: "数学建模新生培训 · MATLAB 入门",        club: "数学建模协会",     imgs: ["images/gallery/photo14.jpg?v=20261108i"] },
    { date: "11 月 27 日", week: "星期五", time: "19:00 - 22:00", place: "桌游社活动室",       event: "桌游之夜 · 原创剧本《雾锁钟楼》专场",   club: "谜之屋桌游推理社", imgs: ["images/gallery/photo28.jpg?v=20261108i"] },
    { date: "11 月 28 日", week: "星期六", time: "20:00 - 22:30", place: "校内天文台",         event: "双子座流星雨前哨观测夜",                club: "星野天文社",       imgs: ["images/gallery/photo19.jpg?v=20261108i", "images/gallery/photo29.jpg?v=20261108i"] },
    { date: "11 月 29 日", week: "星期日", time: "19:00 - 21:00", place: "乐队排练室",         event: "「不插电之夜」彩排开放日",              club: "流年乐队",         imgs: ["images/gallery/photo06.jpg?v=20261108i", "images/gallery/photo18.jpg?v=20261108i"] },
    { date: "12 月 02 日", week: "星期三", time: "18:00",         place: "活动中心203 & 线上", event: "纳新面试结果公布 · 社员证发放",         club: "社联",             imgs: ["images/activities/act12.jpg?v=20261108i"] },
    { date: "12 月 06 日", week: "星期日", time: "14:00 - 17:00", place: "大学生活动中心",     event: "CTF 新生赛决赛 · 现场攻防演示",         club: "网络安全协会",     imgs: ["images/gallery/photo22.jpg?v=20261108i"] },
    { date: "12 月 18 日", week: "星期五", time: "19:00 - 21:30", place: "大礼堂",             event: "「星河」迎新晚会 · 百团同台",           club: "社联",             imgs: ["images/activities/act2.jpg?v=20261108i", "images/gallery/photo16.jpg?v=20261108i", "images/gallery/photo26.jpg?v=20261108i"] }
  ],

  /* ---------------- 活动风采页数据（20 条） ----------------
     status：报名中 / 进行中 / 预告 / 已结束 */
  activities: [
    {
      img: "images/activities/act1.jpg?v=20261108i", club: "社联", tag: "纳新", status: "报名中",
      title: "「百团大战」纳新开幕周", date: "2026-11-12", place: "中心广场",
      desc: "17 个社团同日开摊，三天累计咨询突破 5000 人次，现场才艺快闪轮番上演。"
    },
    {
      img: "images/activities/act2.jpg?v=20261108i", club: "社联", tag: "晚会", status: "预告",
      title: "「星河」迎新晚会", date: "2026-12-18", place: "大礼堂",
      desc: "流年乐队与炫舞门街舞社联合开场，汉服社压轴走秀《九州同》，往年线上直播观看 2.3 万人次。"
    },
    {
      img: "images/activities/act3.jpg?v=20261108i", club: "社联", tag: "文化节", status: "已结束",
      title: "社团文化节闭幕式", date: "2026-05-20", place: "中心广场",
      desc: "为期一个月的文化节落下帷幕，四大主题日 + 40 余场活动，全校师生累计参与超万人次。"
    },
    {
      img: "images/activities/act4.jpg?v=20261108i", club: "AI机器人协会", tag: "竞赛", status: "已结束",
      title: "RoboMaster 机甲大师区域赛", date: "2026-08-15", place: "华中赛区",
      desc: "战队一路过关斩将，斩获区域赛一等奖，挺进全国赛；新生梯队同期完成招新考核。"
    },
    {
      img: "images/activities/act5.jpg?v=20261108i", club: "灌篮篮球社", tag: "联赛", status: "已结束",
      title: "校园篮球联赛总决赛", date: "2026-04-26", place: "体育馆",
      desc: "决胜时刻最后 3.2 秒三分绝杀，全场沸腾；MVP 选手获得直通校队试训资格。"
    },
    {
      img: "images/activities/act6.jpg?v=20261108i", club: "青年志愿者协会", tag: "公益", status: "进行中",
      title: "心桥敬老院志愿行", date: "每月常态", place: "心桥敬老院",
      desc: "陪伴聊天、文艺演出、智能手机课堂——这项坚持了九年的约定，风雨无阻。"
    },
    {
      img: "images/activities/act7.jpg?v=20261108i", club: "光影摄影协会", tag: "外拍", status: "报名中",
      title: "「初冬物语」外拍采风", date: "2026-11-21", place: "黄山宏村",
      desc: "两日一夜的采风之行，往期产出作品 800 余张，优秀作品将在文化节摄影展区展出。"
    },
    {
      img: "images/activities/act8.jpg?v=20261108i", club: "电竞社", tag: "联赛", status: "已结束",
      title: "「峡谷杯」电竞决赛之夜", date: "2026-05-18", place: "学术报告厅",
      desc: "专业导播 + 全息投影舞台，决赛现场座无虚席，线上观赛峰值突破 8000 人。"
    },
    {
      img: "images/activities/act9.jpg?v=20261108i", club: "汉风雅韵汉服社", tag: "游园", status: "已结束",
      title: "花朝游园会", date: "2026-03-21", place: "樱花大道",
      desc: "十二花神巡游、投壶射艺、点茶体验，着汉服逛校园，成为春日最美的风景线。"
    },
    {
      img: "images/activities/act10.jpg?v=20261108i", club: "炫舞门街舞社", tag: "快闪", status: "已结束",
      title: "随机舞蹈快闪", date: "2026-09-12", place: "图书馆前广场",
      desc: "音乐随机切换，会跳的人上前领舞，半小时快闪围观人群里三层外三层。"
    },
    {
      img: "images/activities/act11.jpg?v=20261108i", club: "疯狂英语协会", tag: "比赛", status: "已结束",
      title: "新生英语演讲比赛", date: "2025-12-06", place: "外语楼报告厅",
      desc: "以 My University Life 为题，28 名新生同台竞技，前三名获外教一对一辅导资格。"
    },
    {
      img: "images/activities/act12.jpg?v=20261108i", club: "社联", tag: "表彰", status: "已结束",
      title: "年度社团表彰晚会", date: "2026-01-08", place: "大学生活动中心",
      desc: "揭晓年度最佳社团、最佳活动与十佳社长；百团大战的新故事，来年继续。"
    },
    {
      img: "images/activities/act13.jpg?v=20261108i", club: "流年乐队", tag: "音乐", status: "已结束",
      title: "「国风雅集」民乐专场音乐会", date: "2026-06-14", place: "音乐厅",
      desc: "琵琶、古筝、笛箫轮番登台，把传统民乐演出了新的生命力，返场三次才谢幕。"
    },
    {
      img: "images/activities/act14.jpg?v=20261108i", club: "社联", tag: "比赛", status: "已结束",
      title: "校园十佳歌手大赛决赛", date: "2026-04-19", place: "学术报告厅",
      desc: "十六强同台竞技，原创与翻唱轮番炸场，冠军选手直通迎新晚会独唱席位。"
    },
    {
      img: "images/activities/act15.jpg?v=20261108i", club: "青年志愿者协会", tag: "公益", status: "已结束",
      title: "敬老月·伴您出行行动", date: "2026-10-18", place: "心桥敬老院",
      desc: "陪老人晒太阳、推轮椅逛园区，把秋天的桂花香带进了敬老院的每个房间。"
    },
    {
      img: "images/activities/act16.jpg?v=20261108i", club: "翰墨书法社", tag: "文化", status: "已结束",
      title: "春联义写暖校园", date: "2026-01-15", place: "食堂前广场",
      desc: "义写春联六百余副，全部所得捐入公益基金；排队的师生从开摊站到收摊。"
    },
    {
      img: "images/activities/act17.jpg?v=20261108i", club: "炫舞门街舞社", tag: "公演", status: "已结束",
      title: "街舞社年度专场公演", date: "2026-06-28", place: "大学生活动中心",
      desc: "十个舞种连演两小时，安可环节全场手机灯海，是舞团十年里最燃的一场。"
    },
    {
      img: "images/activities/act18.jpg?v=20261108i", club: "流年乐队", tag: "音乐", status: "已结束",
      title: "草坪音乐节·春日场", date: "2026-04-12", place: "中心草坪",
      desc: "六支校园乐队接力开唱，野餐垫铺满草坪，风把歌声吹到了图书馆门口。"
    },
    {
      img: "images/activities/act19.jpg?v=20261108i", club: "社联", tag: "文化节", status: "已结束",
      title: "社团文化节·游园嘉年华", date: "2026-05-24", place: "中心广场",
      desc: "四十余个摊位一次逛完：投壶、糖画、电竞体验、桌游快局，集章换纪念徽章。"
    },
    {
      img: "images/activities/act20.jpg?v=20261108i", club: "社联", tag: "表彰", status: "预告",
      title: "年度表彰暨跨年专场", date: "2026-12-31", place: "大礼堂",
      desc: "十佳社团颁奖、社团联合公演与跨年倒计时，用一场晚会告别这一年。"
    },
  ],

  /* ---------------- 精彩瞬间图库（瀑布流 + 灯箱） ----------------
     cat 取值：stage 舞台演出 / match 比赛竞技 / daily 日常训练 /
              works 作品展示 / charity 公益出行
     club：所属社团（用于按社团筛选） */
  gallery: [
    { src: "images/gallery/photo01.jpg?v=20261108i", cat: "stage",   club: "炫舞门街舞社",     title: "晚会歌手特写" },
    { src: "images/gallery/photo02.jpg?v=20261108i", cat: "match",   club: "灌篮篮球社",       title: "篮球联赛决胜时刻" },
    { src: "images/gallery/photo03.jpg?v=20261108i", cat: "daily",   club: "炫舞门街舞社",     title: "街舞双人配合" },
    { src: "images/gallery/photo04.jpg?v=20261108i", cat: "works",   club: "光影摄影协会",     title: "摄影协会秋日作品" },
    { src: "images/gallery/photo05.jpg?v=20261108i", cat: "charity", club: "青年志愿者协会",   title: "社团手工课堂" },
    { src: "images/gallery/photo06.jpg?v=20261108i", cat: "stage",   club: "流年乐队",         title: "民乐专场演出现场" },
    { src: "images/gallery/photo07.jpg?v=20261108i", cat: "match",   club: "AI机器人协会",     title: "机器人对抗赛" },
    { src: "images/gallery/photo08.jpg?v=20261108i", cat: "daily",   club: "翰墨书法社",       title: "书法社临帖日常" },
    { src: "images/gallery/photo09.jpg?v=20261108i", cat: "works",   club: "汉风雅韵汉服社",   title: "花朝节汉服巡游" },
    { src: "images/gallery/photo10.jpg?v=20261108i", cat: "charity", club: "绿野环保协会",     title: "植树节添绿行动" },
    { src: "images/gallery/photo11.jpg?v=20261108i", cat: "stage",   club: "幻次元动漫Cos社",  title: "动漫社活动室日常" },
    { src: "images/gallery/photo12.jpg?v=20261108i", cat: "match",   club: "电竞社",           title: "峡谷杯决赛现场" },
    { src: "images/gallery/photo13.jpg?v=20261108i", cat: "daily",   club: "疾风羽毛球社",     title: "羽毛球队内积分赛" },
    { src: "images/gallery/photo14.jpg?v=20261108i", cat: "works",   club: "数学建模协会",     title: "文创手工作品展" },
    { src: "images/gallery/photo15.jpg?v=20261108i", cat: "charity", club: "青年志愿者协会",   title: "敬老志愿服务" },
    { src: "images/gallery/photo16.jpg?v=20261108i", cat: "stage",   club: "汉风雅韵汉服社",   title: "汉服社花朝雅集合影" },
    { src: "images/gallery/photo17.jpg?v=20261114f", cat: "match",   club: "疯狂英语协会",     title: "英语演讲比赛" },
    { src: "images/gallery/photo18.jpg?v=20261108i", cat: "daily",   club: "流年乐队",         title: "草坪弹唱之夜" },
    { src: "images/gallery/photo19.jpg?v=20261108i", cat: "works",   club: "星野天文社",       title: "天文社星空摄影" },
    { src: "images/gallery/photo20.jpg?v=20261108i", cat: "charity", club: "绿野环保协会",     title: "旧物置换市集" },
    { src: "images/gallery/photo21.jpg?v=20261108i", cat: "stage",   club: "社联",             title: "晚会现场观众" },
    { src: "images/gallery/photo22.jpg?v=20261108i", cat: "match",   club: "网络安全协会",     title: "CTF 通宵解题" },
    { src: "images/gallery/photo23.jpg?v=20261108i", cat: "daily",   club: "光影摄影协会",     title: "摄影外拍途中" },
    { src: "images/gallery/photo24.jpg?v=20261108i", cat: "works",   club: "翰墨书法社",       title: "汉服社茶艺体验课" },
    { src: "images/gallery/photo25.jpg?v=20261108i", cat: "charity", club: "青年志愿者协会",   title: "志愿者团队合影" },
    { src: "images/gallery/photo26.jpg?v=20261108i", cat: "stage",   club: "社联",             title: "合唱节目展演" },
    { src: "images/gallery/photo27.jpg?v=20261108i", cat: "match",   club: "电竞社",           title: "电竞社训练营" },
    { src: "images/gallery/photo28.jpg?v=20261108i", cat: "daily",   club: "谜之屋桌游推理社", title: "社团嘉年华摊位" },
    { src: "images/gallery/photo29.jpg?v=20261108i", cat: "works",   club: "星野天文社",       title: "天文社路边观星" },
    { src: "images/gallery/photo30.jpg?v=20261108i", cat: "charity", club: "绿野环保协会",     title: "文艺汇演压轴之夜" }
  ],

  /* ---------------- 图库分类筛选标签 ---------------- */
  galleryCats: [
    { id: "all",     name: "全部" },
    { id: "stage",   name: "舞台演出" },
    { id: "match",   name: "比赛竞技" },
    { id: "daily",   name: "日常训练" },
    { id: "works",   name: "作品展示" },
    { id: "charity", name: "公益出行" }
  ],

  /* ---------------- 活动状态样式映射 ---------------- */
  statusStyle: {
    "报名中": { color: "#3df0c0" },
    "进行中": { color: "#ffb84d" },
    "预告":   { color: "#00d4ff" },
    "已结束": { color: "#97a2c4" }
  },

  /* ---------------- 荣誉数据（首页「58 荣誉」悬停弹层用，与关于页荣誉表对应） ---------------- */
  honors: [
    { year: "2026", unit: "AI机器人协会",    name: "RoboMaster 机甲大师区域赛", level: "一等奖" },
    { year: "2026", unit: "数学建模协会",     name: "全国大学生数学建模竞赛",     level: "国家二等奖 x 3" },
    { year: "2026", unit: "炫舞门街舞社",     name: "省高校街舞联赛齐舞组",       level: "冠军" },
    { year: "2025", unit: "网络安全协会",     name: "全国大学生信息安全竞赛",     level: "区域二等奖" },
    { year: "2025", unit: "幻次元动漫Cos社",  name: "省高校动漫文化节舞台剧",     level: "银奖" },
    { year: "2025", unit: "青年志愿者协会",   name: "省优秀志愿服务组织",         level: "省级表彰" },
    { year: "2024", unit: "学生社团联合会",   name: "校「十佳学生组织」评选",     level: "第一名" },
    { year: "2024", unit: "流年乐队",         name: "市大学生原创音乐节",         level: "最佳人气奖" },
    { year: "2026", unit: "灌篮篮球社",       name: "市高校篮球联赛（乙组）",     level: "四强" },
    { year: "2026", unit: "疯狂英语协会",     name: "全国大学生英语演讲大赛初赛", level: "特等奖 1 人" },
    { year: "2026", unit: "星野天文社",       name: "省大学生天文摄影大赛",       level: "一等奖 2 幅" },
    { year: "2026", unit: "幻次元动漫Cos社",  name: "漫展宅舞团体赛",             level: "季军" },
    { year: "2025", unit: "电竞社",           name: "省高校电竞联赛（王者荣耀）", level: "八强" },
    { year: "2025", unit: "谜之屋桌游推理社", name: "高校推理联赛原创剧本单元",   level: "最佳剧本" },
    { year: "2025", unit: "翰墨书法社",       name: "省大学生书画艺术展",         level: "入选 6 件" },
    { year: "2025", unit: "绿野环保协会",     name: "省青少年生态环保项目大赛",   level: "银奖" }
  ]
};
