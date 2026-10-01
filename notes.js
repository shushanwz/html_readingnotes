/* ============================================================
   notes.js · 读书笔记索引数据
   ------------------------------------------------------------
   由 index_scan.py 自动维护，也可以手工编辑。改完存盘刷新页面即可。

   【字段说明】
     title    书名（必填）
     subtitle 副标题（可空）
     author   作者（可空）
     cat      分类编号 "01"–"12"（必填；空字符串 = 未归类）
     desc     一句话简介（建议 ≤ 45 字）
     tags     标签数组（可空）
     updated  更新日期 YYYY-MM-DD
     links    入口数组（至少一个）
         label  入口名，如「PPT 翻页版」「长文笔记版」
         file   相对路径，如 "01人文社科/置身事内_ppt.html"
         pages  页数（可选，翻页版填）

   分类编号与文件夹一一对应：
     01 人文社科    02 文学小说    03 传记回忆录  04 经管商业
     05 自我成长心理 06 科技计算机  07 科普科学    08 艺术设计
     09 少儿绘本    10 生活实用    11 教辅学习    12 工具书方法论
   ============================================================ */
window.NOTES = [
  {
    "title": "破相论",
    "subtitle": "达摩大师破相论",
    "author": "（托名）菩提达摩",
    "cat": "01",
    "desc": "逐条重解烧香、燃灯、绕塔、持斋：一切事相皆是表法，唯观心一法总摄诸行。",
    "tags": ["禅宗", "破相表法", "观心"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/破相论_ppt网页版.html", "pages": 22 }
    ]
  },
  {
    "title": "置身事内",
    "subtitle": "中国政府与经济发展",
    "author": "兰小欢",
    "cat": "01",
    "desc": "从分税制、土地财政到债务与政府转型，讲清「政府为什么这样干」的中国经济运行逻辑。",
    "tags": ["分税制", "土地财政", "政府投资", "债务风险"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/zhishenshinei-ppt.html", "pages": 20 },
      { "label": "长文笔记版", "file": "01人文社科/zhishenshinei-notes.html" }
    ]
  },
  {
    "title": "童年",
    "subtitle": "自传体三部曲之一",
    "author": "高尔基",
    "cat": "02",
    "desc": "阿廖沙在外祖父家的灰暗童年，以及那些把他从泥里托起来的人。",
    "tags": ["自传体小说", "苦难与成长", "人物群像"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "02文学小说/tongnian-gorky-ppt.html", "pages": 16 }
    ]
  },
  {
    "title": "穷查理宝典",
    "subtitle": "查理·芒格的智慧箴言录",
    "author": "查理·芒格（彼得·考夫曼 编）",
    "cat": "04",
    "desc": "多元思维模型格栅、逆向思维、能力圈，与 25 种人类误判心理倾向。",
    "tags": ["思维模型", "逆向思维", "能力圈", "误判心理学"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 精读版", "file": "04经管商业/qiong-chali-baodian-ppt.html", "pages": 25 }
    ]
  },
  {
    "title": "思考，快与慢",
    "subtitle": "System 1 / System 2",
    "author": "丹尼尔·卡尼曼",
    "cat": "05",
    "desc": "系统 1 与系统 2、启发式与偏误、前景理论——关于「人到底怎么判断」的行为科学经典。",
    "tags": ["双系统", "前景理论", "认知偏误"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "05自我成长心理/thinking-fast-and-slow-ppt.html", "pages": 17 },
      { "label": "长文笔记版", "file": "05自我成长心理/thinking-fast-and-slow-notes.html" }
    ]
  },
  {
    "title": "小英雄雨来",
    "subtitle": "课文精读",
    "author": "管桦",
    "cat": "09",
    "desc": "课文精读与写法拆解：故事地图、人物群像、三处景物描写、那行字的两次出现，以及节选留下的成长缺口。",
    "tags": ["课文精读", "亲子共读", "儿童文学", "写法拆解", "教学"],
    "updated": "2026-09-19",
    "links": [
      { "label": "PPT 翻页版", "file": "09少儿绘本/xiaoyingxiong-yulai-ppt.html", "pages": 15 },
      { "label": "讲解版", "file": "09少儿绘本/小英雄雨来_讲解版.html", "pages": 20 }
    ]
  },
  {
    "title": "国画",
    "subtitle": "Chinese Painting · 1999",
    "author": "王跃文",
    "cat": "02",
    "desc": "以一幅画开局的官场长卷：朱怀镜的仕途、李明溪的疯、曾俚的撤稿，以及一个读书人怎样把自己一步步交出去。",
    "tags": ["官场小说", "长篇小说", "知识分子", "1999", "反讽"],
    "updated": "2026-09-15",
    "links": [
      { "label": "普通网页版", "file": "02文学小说/国画_普通网页版.html" }
    ]
  },
  {
    "title": "省委大院",
    "subtitle": "The Provincial Committee Compound · 全四部",
    "author": "纳川",
    "cat": "02",
    "desc": "纳川《省委大院（全四部）》PPT 翻页版读书笔记：官场现实主义长篇的人物、主题与叙事拆解",
    "tags": ["官场小说", "现实主义", "长篇小说", "编年体", "群像"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "02文学小说/省委大院_ppt网页版.html", "pages": 16 }
    ]
  },
  {
    "title": "枪炮、病菌与钢铁",
    "subtitle": "Guns, Germs, and Steel · 人类社会的命运",
    "author": "贾雷德·戴蒙德",
    "cat": "07",
    "desc": "亚力之问、终极原因与近似原因、四大地理因素与主要争议：一部反种族主义的大历史名作，含普通版与 PPT 翻页版。",
    "tags": ["大历史", "地理决定论", "普利策奖", "人类社会发展史", "跨学科"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "07科普科学/枪炮、病菌与钢铁_ppt网页版.html", "pages": 18 },
      { "label": "普通网页版", "file": "07科普科学/枪炮、病菌与钢铁_普通网页版.html" }
    ]
  },
  {
    "title": "精英的傲慢",
    "subtitle": "The Tyranny of Merit · 好的社会该如何定义成功？",
    "author": "迈克尔·桑德尔",
    "cat": "01",
    "desc": "桑德尔《精英的傲慢》读书笔记：优绩制的暴政、道德运气、文凭主义与贡献正义，含深度阶梯、视角矩阵与反读页。",
    "tags": ["优绩制", "政治哲学", "教育公平", "文凭主义", "共同善"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/精英的傲慢_ppt网页版.html", "pages": 23 },
      { "label": "普通网页版", "file": "01人文社科/精英的傲慢_普通网页版.html" }
    ]
  },
  {
    "title": "工作、消费主义和新穷人",
    "subtitle": "Work, Consumerism and the New Poor · 贫穷含义的变迁史",
    "author": "齐格蒙特·鲍曼",
    "cat": "01",
    "desc": "鲍曼《工作、消费主义和新穷人》读书笔记（普通版 + PPT 翻页版）：生产者社会到消费者社会的转型、工作伦理的发明、新穷人与福利国家衰败",
    "tags": ["社会学", "消费社会", "工作伦理", "新穷人", "后现代批判"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/工作、消费主义和新穷人_ppt网页版.html", "pages": 18 },
      { "label": "普通网页版", "file": "01人文社科/工作、消费主义和新穷人_普通网页版.html" }
    ]
  },
  {
    "title": "红星照耀中国",
    "subtitle": "Red Star Over China",
    "author": "埃德加·斯诺",
    "cat": "01",
    "desc": "一个记者在封锁线另一侧的实地求证：用脚步与对话，把被妖魔化的名字还原成真实的力量。",
    "tags": ["报告文学", "红色经典", "近代史", "纪实"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/红星照耀中国_ppt网页版.html", "pages": 16 },
      { "label": "普通网页版", "file": "01人文社科/红星照耀中国_普通网页版.html" }
    ]
  },
  {
    "title": "制造消费者",
    "subtitle": "The Manufacture of Consumers · 消费主义全球史",
    "author": "安东尼·加卢佐",
    "cat": "04",
    "desc": "《制造消费者：消费主义全球史》PPT 翻页读书笔记——拆解「消费者是如何被商业社会一步步制造出来的」。",
    "tags": ["消费主义", "营销史", "品牌", "符号消费", "经济史"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "04经管商业/制造消费者_ppt网页版.html", "pages": 15 },
      { "label": "普通网页版", "file": "04经管商业/制造消费者_普通网页版.html" }
    ]
  },
  {
    "title": "宏观经济学",
    "subtitle": "Macroeconomics",
    "author": "曼昆（N. Gregory Mankiw）",
    "cat": "11",
    "desc": "曼昆《宏观经济学》PPT 翻页笔记：知识地图、核心模型、公式速查、易错对照与深度阶梯/视角矩阵",
    "tags": ["宏观经济学", "GDP", "IS-LM", "菲利普斯曲线", "索洛增长", "教材"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "11教辅学习/宏观经济学_ppt网页版.html", "pages": 16 },
      { "label": "普通网页版", "file": "11教辅学习/宏观经济学_普通网页版.html" }
    ]
  },
  {
    "title": "毛泽东传",
    "subtitle": "Mao: A Biography",
    "author": "罗斯·特里尔",
    "cat": "03",
    "desc": "罗斯·特里尔《毛泽东传》PPT 翻页读书笔记",
    "tags": ["传记", "现代中国史", "毛泽东", "西方视角", "领导力"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "03传记回忆录/毛泽东传_ppt网页版.html", "pages": 15 },
      { "label": "普通网页版", "file": "03传记回忆录/毛泽东传_普通网页版.html" }
    ]
  },
  {
    "title": "毛泽东传（逄先知·金冲及）",
    "subtitle": "毛泽东传（1949—1976）",
    "author": "逄先知、金冲及 主编",
    "cat": "03",
    "desc": "中央文献出版社官方授权编年体传记的翻页笔记：史料方法、决策语境与如何读一本官方档案传记",
    "tags": ["传记", "现代中国史", "官方传记", "史料方法", "毛泽东"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "03传记回忆录/毛泽东传（逄先知·金冲及）_ppt网页版.html", "pages": 14 },
      { "label": "普通网页版", "file": "03传记回忆录/毛泽东传（逄先知·金冲及）_普通网页版.html" }
    ]
  },
  {
    "title": "计算机简史（第 3 版）",
    "subtitle": "Computer: A History of the Information Machine · 第3版",
    "author": "马丁·坎贝尔-凯利 等",
    "cat": "07",
    "desc": "一部把计算当作「信息机器」连续谱来写的通史：从人肉计算员到制表机，到通用电子计算机、微处理器与个人计算机，再到互联网。",
    "tags": ["计算机史", "信息机器", "计算史", "科技史", "通史"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "07科普科学/计算机简史_ppt网页版.html", "pages": 17 },
      { "label": "普通网页版", "file": "07科普科学/计算机简史_普通网页版.html" }
    ]
  },
  {
    "title": "父与子的编程之旅",
    "subtitle": "Hello World! Computer Programming for Kids and Other Beginners",
    "author": "沃伦·桑德、卡特·桑德",
    "cat": "06",
    "desc": "零基础 Python 入门经典《父与子的编程之旅：与小卡特一起学Python》的结构化拆解笔记",
    "tags": ["Python", "编程入门", "零基础", "亲子", "代码可运行"],
    "updated": "2026-09-15",
    "links": [
      { "label": "普通网页版", "file": "06科技计算机/父与子的编程之旅_普通网页版.html" }
    ]
  },
  {
    "title": "浪潮之巅",
    "subtitle": "On Top of Tides · 科技产业兴衰史",
    "author": "吴军",
    "cat": "04",
    "desc": "吴军《浪潮之巅》PPT 翻页式读书笔记：科技公司兴衰规律、基因决定定律与产业浪潮",
    "tags": ["科技史", "产业规律", "基因决定定律", "公司兴衰", "商业战略"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "04经管商业/浪潮之巅_ppt网页版.html", "pages": 17 },
      { "label": "普通网页版", "file": "04经管商业/浪潮之巅_普通网页版.html" }
    ]
  },
  {
    "title": "文明之光",
    "subtitle": "The Light of Civilization · 全四册",
    "author": "吴军",
    "cat": "01",
    "desc": "吴军《文明之光》全四册 PPT 翻页笔记：16 页读懂文明如何被能量、信息与制度一点点攒出来。",
    "tags": ["文明史", "世界史", "科技史", "通史", "理性乐观", "跨学科"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/文明之光_ppt网页版.html", "pages": 16 },
      { "label": "普通网页版", "file": "01人文社科/文明之光_普通网页版.html" }
    ]
  },
  {
    "title": "写给大家看的设计书",
    "subtitle": "The Non-Designer's Design Book",
    "author": "Robin Williams（罗宾·威廉斯）",
    "cat": "08",
    "desc": "把版面设计拆成可检验的四条原则：亲密性、对齐、重复、对比，再补上色彩与字体两块拼图。",
    "tags": ["平面设计", "版式", "四大原则", "配色", "字体", "入门"],
    "updated": "2026-09-15",
    "links": [
      { "label": "普通网页版", "file": "08艺术设计/写给大家看的设计书_普通网页版.html" }
    ]
  },
  {
    "title": "小王子",
    "subtitle": "Le Petit Prince",
    "author": "安托万·德·圣埃克苏佩里",
    "cat": "02",
    "desc": "《小王子》读书笔记：驯养、本质与成人世界的寓言，按文学小说模板生成。",
    "tags": ["寓言式哲理童话", "驯养与联结", "存在主义寓言", "成长与纯真"],
    "updated": "2026-09-19",
    "links": [
      { "label": "普通网页版", "file": "02文学小说/小王子_普通网页版.html" },
      { "label": "讲解版", "file": "02文学小说/小王子_讲解版.html", "pages": 20 }
    ]
  },
  {
    "title": "1984",
    "subtitle": "Nineteen Eighty-Four",
    "author": "乔治·奥威尔",
    "cat": "02",
    "desc": "《1984》PPT 翻页阅读笔记：极权、语言与自由的反乌托邦寓言，含深度阶梯与视角矩阵。",
    "tags": ["反乌托邦", "政治寓言", "极权与自由", "语言即权力"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "02文学小说/1984_ppt网页版.html", "pages": 19 },
      { "label": "普通网页版", "file": "02文学小说/1984_普通网页版.html" }
    ]
  },
  {
    "title": "我们",
    "subtitle": "We",
    "author": "叶夫根尼·扎米亚京",
    "cat": "02",
    "desc": "扎米亚京《我们》翻页式读书笔记：统一国、玻璃房、号码化的人与一场自愿的自我切除。讲解版另加出版史、英国船厂来历与三处批判。",
    "tags": ["反乌托邦", "日记体小说", "集体与个体", "透明社会", "讲解版"],
    "updated": "2026-09-21",
    "links": [
      { "label": "PPT 翻页版", "file": "02文学小说/我们_ppt网页版.html", "pages": 20 },
      { "label": "普通网页版", "file": "02文学小说/我们_普通网页版.html" },
      { "label": "讲解版", "file": "02文学小说/我们_讲解版.html", "pages": 20 }
    ]
  },
  {
    "title": "论自由",
    "subtitle": "On Liberty",
    "author": "约翰·斯图亚特·密尔",
    "cat": "01",
    "desc": "密尔《论自由》结构化拆解：伤害原则、自我/他人关涉的划界、多数人的暴政与思想自由，含 10 张关键概念卡与批判性思考。",
    "tags": ["政治哲学", "伤害原则", "言论自由", "个性与习俗", "古典自由主义"],
    "updated": "2026-09-15",
    "links": [
      { "label": "普通网页版", "file": "01人文社科/论自由_普通网页版.html" }
    ]
  },
  {
    "title": "娱乐至死",
    "subtitle": "Amusing Ourselves to Death",
    "author": "尼尔·波兹曼",
    "cat": "01",
    "desc": "尼尔·波兹曼《娱乐至死》PPT 翻页阅读笔记：媒介即隐喻、信息—行动比、娱乐作为超意识形态，含深度阶梯、四视角与反读页。",
    "tags": ["媒介批评", "公共话语", "反乌托邦", "技术批判", "信息过载"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/娱乐至死_ppt网页版.html", "pages": 19 },
      { "label": "普通网页版", "file": "01人文社科/娱乐至死_普通网页版.html" }
    ]
  },
  {
    "title": "人性的弱点",
    "subtitle": "How to Win Friends and Influence People",
    "author": "戴尔·卡耐基",
    "cat": "05",
    "desc": "《人性的弱点》PPT 翻页阅读笔记：方法卡、误区对照、21 天计划、自我测评，附深度阶梯与四视角矩阵。",
    "tags": ["人际沟通", "影响力", "赞赏与倾听", "不批评", "自我成长"],
    "updated": "2026-09-15",
    "links": [
      { "label": "PPT 翻页版", "file": "05自我成长心理/人性的弱点_ppt网页版.html", "pages": 20 },
      { "label": "普通网页版", "file": "05自我成长心理/人性的弱点_普通网页版.html" }
    ]
  },
  {
    "title": "万历十五年",
    "subtitle": "1587, A Year of No Significance（1981）",
    "author": "黄仁宇",
    "cat": "01",
    "desc": "黄仁宇《万历十五年》PPT 翻页读书笔记：一个大失败的总记录与制度困局",
    "tags": ["明史", "大历史观", "制度史", "中国历史"],
    "updated": "2026-09-16",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/万历十五年_ppt网页版.html", "pages": 19 },
      { "label": "普通网页版", "file": "01人文社科/万历十五年_普通网页版.html" }
    ]
  },
  {
    "title": "中国历代政治得失",
    "subtitle": "汉·唐·宋·明·清五代制度（1952 讲演）",
    "author": "钱穆",
    "cat": "01",
    "desc": "钱穆《中国历代政治得失》PPT 翻页读书笔记：汉唐宋明清制度与「历史意见」方法论",
    "tags": ["中国史", "制度史", "政治制度", "钱穆"],
    "updated": "2026-09-16",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/中国历代政治得失_ppt网页版.html", "pages": 19 },
      { "label": "普通网页版", "file": "01人文社科/中国历代政治得失_普通网页版.html" }
    ]
  },
  {
    "title": "乡土中国",
    "subtitle": "From the Soil（1947）",
    "author": "费孝通",
    "cat": "01",
    "desc": "滚轮翻页读完《乡土中国》：差序格局、礼治、无讼、长老统治，二十页速览",
    "tags": ["社会学", "人类学", "差序格局", "乡土社会", "经典"],
    "updated": "2026-09-16",
    "links": [
      { "label": "PPT 翻页版", "file": "01人文社科/乡土中国_ppt网页版.html", "pages": 20 },
      { "label": "普通网页版", "file": "01人文社科/乡土中国_普通网页版.html" }
    ]
  },
  {
    "title": "局外人",
    "subtitle": "L'Étranger（1942）",
    "author": "阿尔贝·加缪",
    "cat": "02",
    "desc": "加缪《局外人》PPT 翻页读书笔记：荒诞、审判与「不表演」的代价",
    "tags": ["法国文学", "存在主义", "荒诞", "中篇小说", "经典"],
    "updated": "2026-09-16",
    "links": [
      { "label": "PPT 翻页版", "file": "02文学小说/局外人_ppt网页版.html", "pages": 20 },
      { "label": "普通网页版", "file": "02文学小说/局外人_普通网页版.html" }
    ]
  },
  {
    "title": "经济学原理·微观经济学分册",
    "subtitle": "Principles of Microeconomics（原书 1997 首版）",
    "author": "N·格里高利·曼昆",
    "cat": "04",
    "desc": "曼昆《经济学原理·微观经济学分册》PPT 翻页读书笔记：十大原理、十张概念卡、政策案例、深度阶梯与视角矩阵。",
    "tags": ["经济学", "微观经济学", "曼昆", "入门教材", "供给与需求"],
    "updated": "2026-09-18",
    "links": [
      { "label": "PPT 翻页版", "file": "04经管商业/经济学原理微观经济学分册_ppt网页版.html", "pages": 22 },
      { "label": "普通网页版", "file": "04经管商业/经济学原理微观经济学分册_普通网页版.html" }
    ]
  }
];
