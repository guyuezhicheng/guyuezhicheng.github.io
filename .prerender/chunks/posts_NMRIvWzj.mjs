// src/data/posts.ts
var posts = [
	{
		slug: "deveco-session-01",
		title: "DevEco Code 大版本更新后丢失全部 AI 会话？三层根因排查与 37 万行数据找回实录",
		date: "2026-11-20",
		kind: "tech",
		series: "DevEco Code 排障",
		seriesNo: 1,
		summary: "升级后历史会话一夜清空，数据一个字节没丢。数据库搬家、项目 ID 规则变更、snip 部件被移除，三层根因逐个拆，附 37.6 万行 SQLite 完整迁移脚本。",
		tags: [
			"DevEco Code",
			"HarmonyOS",
			"SQLite",
			"数据恢复"
		],
		readMin: 14,
		cover: "/posts/cover-session-01.jpg",
		featured: true
	},
	{
		slug: "deveco-session-02",
		title: "AI 助手升级后聊天记录丢了（二）：数据一直都在，丢的是看见",
		date: "2026-11-21",
		kind: "tech",
		series: "DevEco Code 排障",
		seriesNo: 2,
		summary: "终端版升级后聊天记录没了？三套数据库并存、环境变量劫持，改对项目 ID 之后 31 个会话全部回来了。",
		tags: [
			"DevEco Code",
			"终端版",
			"项目ID",
			"SQLite"
		],
		readMin: 8,
		cover: "/posts/cover-session-02.jpg",
		featured: true
	},
	{
		slug: "deveco-session-03",
		title: "这么多聊天记录，AI 是怎么加载的？迁移旧会话后上下文加载慢的三刀排查",
		date: "2026-11-21",
		kind: "tech",
		series: "DevEco Code 排障",
		seriesNo: 3,
		summary: "旧记录迁移完反而变慢了。模型开场税、700MB 会话库、684MB 未结账的 WAL、超长会话 prefill，最后落到三刀优化。",
		tags: [
			"DevEco Code",
			"性能优化",
			"WAL",
			"SQLite"
		],
		readMin: 7,
		cover: "/posts/cover-session-03.jpg",
		featured: true
	},
	{
		slug: "agent-concepts",
		title: "Agent 概念笔记：从 LLM 到 MCP 的一层层拆解",
		date: "2026-11-20",
		kind: "tech",
		series: "AI 笔记",
		seriesNo: 1,
		summary: "LLM、Agent、RAG、Skill、Multi-Agent、MCP 这几个词老是混着说。其实它们是一层套一层，按层拆开就清楚了。",
		tags: [
			"AI",
			"Agent",
			"MCP",
			"RAG"
		],
		readMin: 15,
		featured: true
	},
	{
		slug: "github-accel-deploy",
		title: "GitHub 加速与毕设仓库部署：主仓 + 镜像怎么配",
		date: "2026-11-20",
		kind: "tech",
		series: "开发环境搭建",
		seriesNo: 1,
		summary: "毕设仓库放哪、主仓和镜像怎么分工、国内访问慢按场景选哪个加速方案，一条条给结论。",
		tags: [
			"GitHub",
			"Git",
			"部署",
			"工具"
		],
		readMin: 6
	},
	{
		slug: "nvm-node-deveco-setup",
		title: "Windows 环境搭建：nvm-windows + 双版本 Node + DevEco Code",
		date: "2026-11-20",
		kind: "tech",
		series: "开发环境搭建",
		seriesNo: 2,
		summary: "装 nvm 之前先卸掉独立 Node，权限选 Harden，shim mode 勾 Auto-install。顺序错了就得重装一遍。",
		tags: [
			"Windows",
			"nvm",
			"Node.js",
			"DevEco Code"
		],
		readMin: 7,
		cover: "/posts/cover-deveco-setup.jpg"
	},
	{
		slug: "github-concepts",
		title: "GitHub 到底是个啥：仓库、分支、提交、归档、迭代，一次说人话",
		date: "2026-11-27",
		kind: "tech",
		series: "开发环境搭建",
		seriesNo: 3,
		summary: "用毕设当例子，把仓库、分支、commit、合并、归档、迭代这几个词讲清楚。不是教程，是搞懂 GitHub 在管什么。",
		tags: [
			"GitHub",
			"Git",
			"概念入门",
			"毕业设计"
		],
		readMin: 8
	},
	{
		slug: "aieng-day01",
		title: "Day 1 · 2026-11-10（周二）",
		date: "2026-11-10",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "阶段：P1 筑基 / W1 / D1　｜　主题：环境 + 第一个 C 程序 + 编译四步 + sizeof 与地址",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 15
	},
	{
		slug: "aieng-day02",
		title: "Day 2 · 2026-11-11（周三）",
		date: "2026-11-11",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "阶段：P1 筑基 / W1 / D2　｜　主题：数据类型、变量、运算符、补码",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 21
	},
	{
		slug: "aieng-day03",
		title: "Day 3 · 2026-11-12（周四）",
		date: "2026-11-12",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "阶段：P1 筑基 / W1 / D3　｜　主题：分支与循环",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 26
	},
	{
		slug: "aieng-day04",
		title: "Day 4 · 2026-11-13（周五）",
		date: "2026-11-13",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "阶段：P1 筑基 / W1 / D4　｜　主题：函数、参数传递、作用域、递归",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 29
	},
	{
		slug: "aieng-day05",
		title: "Day 5 · 2026-11-14（周六）",
		date: "2026-11-14",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "阶段：P1 筑基 / W1 / D5　｜　主题：数组与字符串",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 43
	},
	{
		slug: "aieng-day08",
		title: "Day 8 · 2026-11-17（周二）",
		date: "2026-11-17",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "阶段：P1 筑基 / W2（内存与指针）/ D1　｜　主题：指针：&、、指针宽度、地址运算",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 35
	},
	{
		slug: "aieng-day10",
		title: "Day 10 讲义与学术雷达 · 2026-11-19（周四）",
		date: "2026-11-19",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "目录核查发现 D6、D7、D9 三次自动执行缺失，没有讲义、没有代码、看板停在 Day 8：",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 17
	},
	{
		slug: "aieng-day13",
		title: "Day 13 讲义与学术雷达 · 项目日：自己实现动态数组",
		date: "2026-11-22",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "- 日期：2026-11-22（周日）· 起点 2026-11-10 = Day 1 → 今天 Day 13",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 18
	},
	{
		slug: "aieng-day15",
		title: "Day 15 讲义与学术雷达 · 预处理、宏、头文件守卫",
		date: "2026-11-24",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "- 日期：2026-11-24（周二）· 起点 2026-11-10 = Day 1 → 今天 Day 15",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 18
	},
	{
		slug: "aieng-day16",
		title: "Day 16 讲义与学术雷达 · 多文件编译、静态库/动态库、Makefile/CMake",
		date: "2026-11-25",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "- 日期：2026-11-25（周三）· 起点 2026-11-10 = Day 1 → 今天 Day 16（未到 182 天，正常授课）",
		tags: [
			"AI",
			"工程师",
			"C语言"
		],
		readMin: 22
	},
	{
		slug: "aieng-day17",
		title: "Day 17 讲义与学术雷达 · 文件 I/O、文本/二进制、errno",
		date: "2026-11-26",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "P1 筑基 / W3 D3：文本与二进制到底差在哪、打开失败怎么体面地不崩，读写文本文件与二进制文件，处理打开失败。",
		tags: [
			"AI",
			"工程师",
			"C语言",
			"工程化"
		],
		readMin: 20
	},
	{
		slug: "aieng-day18",
		title: "Day 18 讲义与学术雷达 · 位运算、大小端、补码、整数溢出",
		date: "2026-11-27",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "P1 筑基 / W3 D4：直接操作二进制位、多字节整数在内存里的排法、负数补码表示，以及溢出为何悄悄发生不报错——为后面的量化埋线。",
		tags: [
			"AI",
			"工程师",
			"C语言",
			"工程化"
		],
		readMin: 21
	},
	{
		slug: "aieng-day19",
		title: "Day 19 讲义与学术雷达 · 栈帧、函数调用约定、GDB 单步",
		date: "2026-11-28",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "P1 筑基 / W3 D5：一次调用在栈上压一个栈帧，模块之间靠调用约定对齐，崩了靠 GDB 逐帧倒查——看栈、查崩溃、跨语言互调的地基。",
		tags: [
			"AI",
			"工程师",
			"C语言",
			"GDB",
			"系统视角"
		],
		readMin: 22
	},
	{
		slug: "aieng-day21",
		title: "Day 21 讲义与学术雷达 · 复盘 + 周测：第一次性能测量",
		date: "2026-11-30",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "P1 筑基 / W3 D7：计时 1 亿次循环，改编译优化级别作对比——第一次把「快多少」测成能复现的数字，顺便拆穿只看时间的错觉。",
		tags: [
			"AI",
			"工程师",
			"C语言",
			"性能优化",
			"编译"
		],
		readMin: 22
	},
	{
		slug: "aieng-day22",
		title: "Day 22 讲义与学术雷达 · 单链表 / 双链表",
		date: "2026-12-01",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "P1 筑基 / W4 D1：增删查改、原地反转、Floyd 判环六个函数从零写；数组拿随机访问换插入便宜，链表反过来——动手术时手里得握着对的指针。",
		tags: [
			"AI",
			"工程师",
			"C语言",
			"数据结构",
			"链表"
		],
		readMin: 20
	},
	{
		slug: "aieng-day23",
		title: "Day 23 讲义与学术雷达 · 栈与队列（数组版 + 链表版）",
		date: "2026-12-02",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "W4 数据结构周：用链表那套指针手艺做栈和队列，第一次把接口当主角——同一段调用代码，底层换数组或换链表，一行不用改。",
		tags: [
			"AI",
			"工程师",
			"C语言",
			"数据结构",
			"栈与队列"
		],
		readMin: 20
	},
	{
		slug: "aieng-day24",
		title: "Day 24 讲义与学术雷达 · 时间/空间复杂度、大 O",
		date: "2026-12-03",
		kind: "note",
		track: "AI 工程师培养计划",
		series: "AI 工程师培养计划",
		summary: "前两天手搓了链表、栈和队列，今天给代码标价：同一件事两种写法，n 一小几乎没差别，n 一大差出几百倍，大 O 就是描述这个差别的语言。",
		tags: [
			"AI",
			"工程师",
			"C语言",
			"数据结构",
			"复杂度"
		],
		readMin: 20
	},
	{
		slug: "fin-d01",
		title: "金融入门 15 天 · D01：利率与复利",
		date: "2026-11-10",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "1. 本金 / 利息 / 利率：",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 4
	},
	{
		slug: "fin-d02",
		title: "金融入门 15 天 · D02：资产负债与现金流",
		date: "2026-11-17",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "1. D1 讲了利率与复利：本金、利息、利率、单利、复利、年化、基点、时间价值。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 4
	},
	{
		slug: "fin-d03",
		title: "金融入门 15 天 · D03：通胀与风险收益",
		date: "2026-11-19",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "1. D2 画了两张表：资产负债表是\"家底照片\"（存量），现金流表是\"钱来钱往\"（流量），净资产 = 资产 − 负债。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 4
	},
	{
		slug: "fin-d04",
		title: "金融入门 15 天 · D04：融资与金融体系",
		date: "2026-11-19",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "1. D3 讲了通胀：物价涨、钱变毛，实际收益率 ≈ 名义收益率 − 通胀率。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 4
	},
	{
		slug: "fin-d05",
		title: "金融入门 15 天 · D05：交易所与指数",
		date: "2026-11-22",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "1. D4 讲了资金搬运：储蓄者的钱经银行（间接融资）或经市场发债发股（直接融资）流到融资者手里。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 4
	},
	{
		slug: "fin-d06",
		title: "金融入门 15 天 · D06：参与者与规则",
		date: "2026-11-23",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "1. D5 讲了交易所和指数：交易所负责撮合、定规则、披露、监管；指数是市场温度计，用市值加权算涨跌。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 4
	},
	{
		slug: "fin-d07",
		title: "金融入门 15 天 · D07：存款货基国债",
		date: "2026-11-24",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "1. D6 认识了市场参与者（散户、机构、产业资本、国家队、做市商）和规则（交易时间、T+1、涨跌幅、印花税、融资保证金）。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 5
	},
	{
		slug: "fin-d08",
		title: "金融入门 15 天 · D08：债券与收益率",
		date: "2026-11-25",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "1. 昨天 D7 我们比了存款、货基、国债三样东西，核心是\"安全性、流动性、收益\"三者没法全占。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 5
	},
	{
		slug: "fin-d09",
		title: "金融入门 15 天 · D09：股票·基金·ETF",
		date: "2026-11-26",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "股票是\"我当公司股东\"的一张凭证，基金是\"把大家的钱凑起来打包买一堆资产\"的一辆车，ETF 是能像股票一样盘中实时买卖的指数基金。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 6
	},
	{
		slug: "fin-d10",
		title: "金融入门 15 天 · D10 GDP",
		date: "2026-11-27",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "GDP 就是\"一个国家一年在自己地盘上新创造了多少最终 worth\"，三个算法、两个版本（名义/实际），看增速要分清是价格涨了还是东西真多产了。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 6
	},
	{
		slug: "fin-d11",
		title: "金融入门 15 天 · D11 CPI 与 PPI",
		date: "2026-11-28",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "CPI 看你买东西贵没贵，PPI 看工厂出货价涨没涨；两个数不是一回事，PPI 涨了不代表 CPI 一定跟着涨。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 6
	},
	{
		slug: "fin-d12",
		title: "金融入门 15 天 · D12 利率与货币政策",
		date: "2026-11-30",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "利率就是借钱的价钱，货币政策就是央行拧这个价钱的旋钮——经济冷就调低、多放钱，经济热就调高、少放钱。",
		tags: [
			"金融",
			"入门",
			"每日一课"
		],
		readMin: 6
	},
	{
		slug: "fin-d13",
		title: "金融入门 15 天 · D13 风险分类",
		date: "2026-12-01",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "亏钱不止一种亏法——还不上钱是信用风险，价格跌是市场风险，卖不掉变现难是流动性风险；分清类型才知道自己承担的是什么。",
		tags: [
			"金融",
			"入门",
			"每日一课",
			"风险"
		],
		readMin: 6
	},
	{
		slug: "fin-d14",
		title: "金融入门 15 天 · D14 分散·杠杆·回撤",
		date: "2026-12-02",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "分散是把单个东西出事的伤害摊薄，杠杆是借钱把涨跌同时放大，回撤是从最高点掉下来最难受的那一段——搞懂这三个，才知道账户为什么这么颠。",
		tags: [
			"金融",
			"入门",
			"每日一课",
			"风险"
		],
		readMin: 6
	},
	{
		slug: "fin-d15",
		title: "金融入门 15 天 · D15 防骗与总复盘",
		date: "2026-12-03",
		kind: "note",
		track: "金融入门 15 天",
		series: "金融入门 15 天",
		summary: "最后一课，把骗局套路和这 15 天的知识串起来——凡是「高收益 + 催你马上转账/寄黄金/下载陌生 App」的，基本都是坑；守住钱比多赚几个点重要。",
		tags: [
			"金融",
			"入门",
			"每日一课",
			"防骗"
		],
		readMin: 6
	},
	{
		slug: "psy-l01",
		title: "心理学入门每日一讲 · 第 01 讲：心理学是什么",
		date: "2026-11-11",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. 中国科学报 / 科学网 2026-11-10《网聊影响青少年心理健康，跟谁聊很关键》：青少年网聊时的心理状态和\"跟谁聊\"有关，聊天对象的不同对应不同结果。跟今天的关联：心理学",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 4
	},
	{
		slug: "psy-l02",
		title: "心理学入门每日一讲 · 第 02 讲：心理学的四个目标",
		date: "2026-11-12",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. 可以这么回：\"我研究的是人普遍怎么想、怎么做，不是读心术；你不说，我可猜不着。\"关键是把\"心理学\"和\"知道你在想什么\"切开。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 4
	},
	{
		slug: "psy-l03",
		title: "心理学入门每日一讲 · 第 03 讲：从问题到可检验的假设",
		date: "2026-11-13",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. 推送那条\"每天走一万步的人更长寿\"停在描述+相关：它只说两件事一起出现。\"所以你赶紧多走路\"偷偷跳到了改善（干预），中间的解释环节被跳过了——为什么走得多会长寿、是不是身体好",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 5
	},
	{
		slug: "psy-l04",
		title: "心理学入门每日一讲 · 第 04 讲：实验法与相关法",
		date: "2026-11-14",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. 先把\"心态好\"和\"不慌\"拎出来当变量。操作化：\"心态好\"可定为某焦虑量表得分低于某个线；\"不慌\"可定为考场自评紧张得分或心跳、手抖等可记的指标。这样别人才好照着测。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 5
	},
	{
		slug: "psy-l05",
		title: "心理学入门每日一讲 · 第 05 讲：样本安慰剂与双盲",
		date: "2026-11-17",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. 他把\"相关\"当成了\"因果\"——一起打球和分高同时出现，不等于打球提分。不打球也能解释的可能至少两种：方向反过来（学习好的同学更爱约着打球）、第三变量（爱运动的人作息规律、精力",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 4
	},
	{
		slug: "psy-l06",
		title: "心理学入门每日一讲 · 第 06 讲：平均数差异与显著性",
		date: "2026-11-19",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. 不只看\"几个人说有用\"，要够大、随机的样本；找志愿者随机分两组，一组戴真手环、一组戴外观一样但没功能的，这就是安慰剂对照；别告诉受试者哪组是真的，也别让记录上课状态的人知道分",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 5
	},
	{
		slug: "psy-l07",
		title: "心理学入门每日一讲 · 第 07 讲：神经元与突触",
		date: "2026-11-22",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. 漏掉了组内分布——A 班挤在均值附近，B 班两极分化。用\"标准差\"补：A 班标准差小、B 班大。均值相同不代表两班情况相同。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 5
	},
	{
		slug: "psy-l08",
		title: "心理学入门每日一讲 · 第 08 讲：大脑分区与神经可塑性",
		date: "2026-11-23",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. 大致顺序：烫刺激激活手指的感受神经元 → 电信号沿它的轴突传到末梢 → 到突触处换成化学信号，释放神经递质 → 递质跨过突触间隙作用于下一个神经元（脊髓里的中间/运动神经元）",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 5
	},
	{
		slug: "psy-l09",
		title: "心理学入门每日一讲 · 第 09 讲：感觉与知觉",
		date: "2026-11-24",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. \"前额叶不发达\"说过头在两处：一是把群体平均的成熟年龄拿来给个人贴标签，二是拿脑区当\"自控\"的单一开关。更贴切：\"自控是前额叶等多个脑区联网的结果，我更可能是具体习惯和情境没",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 5
	},
	{
		slug: "psy-l10",
		title: "心理学入门每日一讲 · 第 10 讲：注意",
		date: "2026-11-25",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "1. 走路时背景噪声和身体晃动，把那阵振动压到了绝对阈限以下，所以没察觉；坐下来安静了，同样强度的振动就越过门槛被你发现——振动没变，是你的\"底噪\"变了。\"感觉到震动\"是感觉（信号",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 4
	},
	{
		slug: "psy-l11",
		title: "心理学入门每日一讲 · 第 11 讲：知觉组织与错觉",
		date: "2026-11-26",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "2026年11月26日 · 第 11 讲 / 共 36 讲 · 阶段二：硬件与入口——感觉、知觉与注意；知觉混着过去经验，不是当场快照。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 6
	},
	{
		slug: "psy-l12",
		title: "心理学入门每日一讲 · 第 12 讲：睡眠、昼夜节律与梦",
		date: "2026-11-27",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "2026年11月27日 · 第 12 讲 / 共 36 讲 · 阶段二：硬件与入口；光照校准生物钟也牵着情绪走，困意不全是被动耗尽。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 6
	},
	{
		slug: "psy-l13",
		title: "心理学入门每日一讲 · 第 13 讲：经典条件作用",
		date: "2026-11-28",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "2026年11月28日 · 第 13 讲 / 共 36 讲 · 阶段三：经验如何改变我们；一个本来没意义的信号，跟有意义的刺激绑到一起后，单靠信号就能起反应。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 6
	},
	{
		slug: "psy-l14",
		title: "心理学入门每日一讲 · 第 14 讲：操作性条件作用",
		date: "2026-11-30",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "2026年11月30日 · 第 14 讲 / 共 36 讲 · 阶段三：经验如何改变我们；行为在前、后果在后，强化让行为变多，惩罚让行为变少，可变比率最难消退。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 6
	},
	{
		slug: "psy-l15",
		title: "心理学入门每日一讲 · 第 15 讲：观察学习",
		date: "2026-12-01",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "2026年12月1日 · 第 15 讲 / 共 36 讲 · 阶段三：经验如何改变我们；不用亲自试，光看别人怎么做就学会——而「看着像自己的人做到」比「天才做到」更能推动你。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 6
	},
	{
		slug: "psy-l16",
		title: "心理学入门每日一讲 · 第 16 讲：记忆三阶段",
		date: "2026-12-02",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "2026年12月2日 · 第 16 讲 / 共 36 讲 · 阶段三：经验如何改变我们；记忆不是整块存进去，而是编码、存储、提取三道关，哪关掉了链子都觉得「记性差」。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 6
	},
	{
		slug: "psy-l17",
		title: "心理学入门每日一讲 · 第 17 讲：遗忘曲线与记忆的不可靠",
		date: "2026-12-03",
		kind: "note",
		track: "心理学入门每日一讲",
		series: "心理学入门每日一讲",
		summary: "2026年12月3日 · 第 17 讲 / 共 36 讲 · 阶段三：经验如何改变我们；忘得快不等于没学会，记得牢也不等于记得对。",
		tags: [
			"心理学",
			"入门",
			"每日一讲"
		],
		readMin: 6
	},
	{
		slug: "agent-concepts-01",
		title: "AI Agent 开发 · 开篇：把 Agent 这几个词一次讲清楚",
		date: "2026-11-20",
		kind: "note",
		track: "AI Agent 开发",
		series: "AI Agent 开发",
		summary: "LLM 给脑子，Agent 给手脚，Multi-Agent 给组织，MCP/A2A 给接口标准。从 AtomCode 的安装按钮讲起，一次拆清 LLM、RAG、Skill、Multi-Agent、MCP。",
		tags: [
			"AI",
			"Agent",
			"MCP",
			"概念笔记"
		],
		readMin: 18
	},
	{
		slug: "fitness-01",
		title: "健身 · 开篇：把身体当成长期项目来经营",
		date: "2026-11-28",
		kind: "note",
		track: "健身",
		series: "健身",
		summary: "健身是我第二个项目，练的是自律。这个方向只记能验证的东西：按周看趋势，不编数据，允许断。",
		tags: [
			"健身",
			"减脂增肌",
			"记录"
		],
		readMin: 4
	},
	{
		slug: "photo-01",
		title: "摄影 · 开篇：光影这东西，越琢磨越上头",
		date: "2026-11-28",
		kind: "note",
		track: "摄影",
		series: "摄影",
		summary: "摄影是新坑，构图后期都在学。这个方向一次只讲一个点，配图用自己拍的，允许拍废并记录废在哪。",
		tags: [
			"摄影",
			"构图",
			"后期"
		],
		readMin: 4
	},
	{
		slug: "social-01",
		title: "社交 · 开篇：从 i 人到 e 人，慢慢走出舒适区",
		date: "2026-11-28",
		kind: "note",
		track: "社交",
		series: "社交",
		summary: "社交不是改性格，是当技能练：只记具体场景，一次复盘改一个点，不美化也不自黑，允许退回舒适区。",
		tags: [
			"社交",
			"表达",
			"复盘"
		],
		readMin: 4
	}
];
var seriesCounter = /* @__PURE__ */ new Map();
[...posts].sort((a, b) => a.date.localeCompare(b.date)).forEach((p) => {
	if (!p.series) return;
	const n = (seriesCounter.get(p.series) ?? 0) + 1;
	seriesCounter.set(p.series, n);
	p.seriesNo = n;
});
var sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
var techPosts = sortedPosts.filter((p) => p.kind === "tech");
var notePosts = sortedPosts.filter((p) => p.kind === "note");
var SERIES_ORDER = [
	"DevEco Code 排障",
	"开发环境搭建",
	"AI 笔记"
];
var seriesList = Array.from(new Set(techPosts.map((p) => p.series).filter(Boolean))).sort((a, b) => {
	const ia = SERIES_ORDER.indexOf(a);
	const ib = SERIES_ORDER.indexOf(b);
	return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});
var CONTENT_SLUGS = new Set(Object.keys(/* @__PURE__ */ Object.assign({
	"../content/posts/agent-concepts-01.md": () => import("./agent-concepts-01_Dr2Qd0hF.mjs"),
	"../content/posts/agent-concepts.md": () => import("./agent-concepts_BgQNdazn.mjs"),
	"../content/posts/aieng-day01.md": () => import("./aieng-day01_D1j64CUN.mjs"),
	"../content/posts/aieng-day02.md": () => import("./aieng-day02_BUL3dVPh.mjs"),
	"../content/posts/aieng-day03.md": () => import("./aieng-day03_BzX_dm_A.mjs"),
	"../content/posts/aieng-day04.md": () => import("./aieng-day04_DYwPsC-w.mjs"),
	"../content/posts/aieng-day05.md": () => import("./aieng-day05_D2J5IH-5.mjs"),
	"../content/posts/aieng-day08.md": () => import("./aieng-day08_ChGq63Ty.mjs"),
	"../content/posts/aieng-day10.md": () => import("./aieng-day10_C8QUnwSh.mjs"),
	"../content/posts/aieng-day13.md": () => import("./aieng-day13_CUBLuEfx.mjs"),
	"../content/posts/aieng-day15.md": () => import("./aieng-day15_CFssOwsH.mjs"),
	"../content/posts/aieng-day16.md": () => import("./aieng-day16_DDbcTA_Q.mjs"),
	"../content/posts/aieng-day17.md": () => import("./aieng-day17_CcHQMJDw.mjs"),
	"../content/posts/aieng-day18.md": () => import("./aieng-day18_Bw40GNIe.mjs"),
	"../content/posts/aieng-day19.md": () => import("./aieng-day19_Dh3M70Tw.mjs"),
	"../content/posts/aieng-day21.md": () => import("./aieng-day21_CFrSiv4-.mjs"),
	"../content/posts/aieng-day22.md": () => import("./aieng-day22_DlcMxRdD.mjs"),
	"../content/posts/aieng-day23.md": () => import("./aieng-day23_DL0VzWtY.mjs"),
	"../content/posts/aieng-day24.md": () => import("./aieng-day24_COjnmNxv.mjs"),
	"../content/posts/deveco-session-01.md": () => import("./deveco-session-01_-fjb6wdA.mjs"),
	"../content/posts/deveco-session-02.md": () => import("./deveco-session-02_C9eFK-Io.mjs"),
	"../content/posts/deveco-session-03.md": () => import("./deveco-session-03_C_lc5ZSj.mjs"),
	"../content/posts/fin-d01.md": () => import("./fin-d01_D3FuwNIc.mjs"),
	"../content/posts/fin-d02.md": () => import("./fin-d02_BGRXUanX.mjs"),
	"../content/posts/fin-d03.md": () => import("./fin-d03_Bh8l9kpe.mjs"),
	"../content/posts/fin-d04.md": () => import("./fin-d04_DzYYLGrb.mjs"),
	"../content/posts/fin-d05.md": () => import("./fin-d05_DPcTD_IW.mjs"),
	"../content/posts/fin-d06.md": () => import("./fin-d06_tQz6n7bV.mjs"),
	"../content/posts/fin-d07.md": () => import("./fin-d07_CwrmqllJ.mjs"),
	"../content/posts/fin-d08.md": () => import("./fin-d08_D9S9CgGy.mjs"),
	"../content/posts/fin-d09.md": () => import("./fin-d09_DWebKdvj.mjs"),
	"../content/posts/fin-d10.md": () => import("./fin-d10_hswiyUl4.mjs"),
	"../content/posts/fin-d11.md": () => import("./fin-d11_CxAyry8T.mjs"),
	"../content/posts/fin-d12.md": () => import("./fin-d12_D4YYS4Qz.mjs"),
	"../content/posts/fin-d13.md": () => import("./fin-d13_C7esaR4d.mjs"),
	"../content/posts/fin-d14.md": () => import("./fin-d14_CrX89oQM.mjs"),
	"../content/posts/fin-d15.md": () => import("./fin-d15_VMdRh9Ji.mjs"),
	"../content/posts/fitness-01.md": () => import("./fitness-01_BYA-opdn.mjs"),
	"../content/posts/github-accel-deploy.md": () => import("./github-accel-deploy_bwNbC2hv.mjs"),
	"../content/posts/github-concepts.md": () => import("./github-concepts_BDlGOUid.mjs"),
	"../content/posts/nvm-node-deveco-setup.md": () => import("./nvm-node-deveco-setup_BDBytzeu.mjs"),
	"../content/posts/photo-01.md": () => import("./photo-01_CKfYmvs_.mjs"),
	"../content/posts/psy-l01.md": () => import("./psy-l01_bdzyHllA.mjs"),
	"../content/posts/psy-l02.md": () => import("./psy-l02_ClNIaspx.mjs"),
	"../content/posts/psy-l03.md": () => import("./psy-l03_i9lULXng.mjs"),
	"../content/posts/psy-l04.md": () => import("./psy-l04_G3AsFRel.mjs"),
	"../content/posts/psy-l05.md": () => import("./psy-l05_DgwpVLcR.mjs"),
	"../content/posts/psy-l06.md": () => import("./psy-l06_CPMf4AkD.mjs"),
	"../content/posts/psy-l07.md": () => import("./psy-l07_kmZ8qKiw.mjs"),
	"../content/posts/psy-l08.md": () => import("./psy-l08_BtYvr6Ed.mjs"),
	"../content/posts/psy-l09.md": () => import("./psy-l09_BkcbYBMy.mjs"),
	"../content/posts/psy-l10.md": () => import("./psy-l10_Col_Dk2r.mjs"),
	"../content/posts/psy-l11.md": () => import("./psy-l11_Vgq7_hK2.mjs"),
	"../content/posts/psy-l12.md": () => import("./psy-l12_BWW4cHvg.mjs"),
	"../content/posts/psy-l13.md": () => import("./psy-l13_D5ug08Z0.mjs"),
	"../content/posts/psy-l14.md": () => import("./psy-l14_3hKPBUy1.mjs"),
	"../content/posts/psy-l15.md": () => import("./psy-l15_Cz84fYWV.mjs"),
	"../content/posts/psy-l16.md": () => import("./psy-l16_CzVUVyHh.mjs"),
	"../content/posts/psy-l17.md": () => import("./psy-l17_CXTLLgMb.mjs"),
	"../content/posts/social-01.md": () => import("./social-01_BgAaiNaj.mjs")
})).map((p) => p.split("/").pop().replace(/\.md$/, "")));
var hasContent = (slug) => CONTENT_SLUGS.has(slug);
export { sortedPosts as a, seriesList as i, notePosts as n, techPosts as o, posts as r, hasContent as t };
