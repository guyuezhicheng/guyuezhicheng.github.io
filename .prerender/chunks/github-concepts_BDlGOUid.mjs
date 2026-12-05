import { D as unescapeHTML, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import "./server_DbRlt0GZ.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
// src/content/posts/github-concepts.md
var html = () => "<p>用了快一年 GitHub，我发现卡住大部分人的不是命令，是词。</p>\n<p>仓库、分支、提交、合并、归档、迭代——每个都认识，连起来就晕。这篇不讲怎么装、怎么加速（那些前面写过了），就讲这些词到底指什么，用我自己的毕设当例子。</p>\n<h2 id=\"一仓库一个项目的全部家当\">一、仓库：一个项目的全部家当</h2>\n<p>仓库（repository，简称 repo）就是<strong>一个项目的文件夹，但不是普通文件夹</strong>。</p>\n<p>普通文件夹你改完了就是改完了。仓库多了一样东西：它把你每一次改动都记下来。谁改的、什么时候改的、改了哪几行，全能翻出来。</p>\n<p>打个比方：</p>\n<ol>\n<li>普通文件夹 = 一本作业本，写完就写完了</li>\n<li>仓库 = 带版本记录的作业本，写错了能翻回上一版，还能看到中间改过几稿</li>\n</ol>\n<p>我的毕设「小嘀嗒」就是一个仓库，里面装着鸿蒙端、Vue 管理端、SpringBoot 后端的代码。截图、README、<code>.gitignore</code> 也都在里面。</p>\n<p>仓库分两种：</p>\n<ol>\n<li><strong>公开仓库</strong>：谁都能看，适合当作品集</li>\n<li><strong>私有仓库</strong>：只有你自己（和你加的人）能看，毕设没答辩完、或者里面有还没整理好的东西，就用私有</li>\n</ol>\n<blockquote>\n<p>一个常见误区：私有仓库不等于“藏着掖着”。等答辩完、代码整理干净了，一键就能改成公开，当作品集展示。我好几个项目就是先私有、后考虑公开。</p>\n</blockquote>\n<h2 id=\"二commit给改动拍一张快照\">二、commit：给改动拍一张快照</h2>\n<p>你在仓库里改了代码，不会自动存进“历史”。得手动打个标记，这个标记叫 <strong>commit（提交）</strong>。</p>\n<p>一次 commit 就是一张快照：把当前所有改动打包，配一句话说明改了啥。</p>\n<pre class=\"astro-code github-dark\" style=\"background-color:#24292e;color:#e1e4e8; overflow-x: auto;\" tabindex=\"0\" data-language=\"bash\"><code><span class=\"line\"><span style=\"color:#B392F0\">git</span><span style=\"color:#9ECBFF\"> add</span><span style=\"color:#9ECBFF\"> .</span><span style=\"color:#6A737D\">                        # 把改动 staging（放进待提交区）</span></span>\n<span class=\"line\"><span style=\"color:#B392F0\">git</span><span style=\"color:#9ECBFF\"> commit</span><span style=\"color:#79B8FF\"> -m</span><span style=\"color:#9ECBFF\"> \"修复登录接口的 token 过期判断\"</span><span style=\"color:#6A737D\">   # 拍快照，写说明</span></span></code></pre>\n<p>为什么要写清楚说明？因为过两周你回头翻历史，看到“修复 bug”这种提交会想打死自己——哪个 bug？怎么修的？看不到。</p>\n<p>好的提交说明就一句话，讲清<strong>改了什么、为什么</strong>。我最近几条是这样的：</p>\n<ol>\n<li><code>补回误删的 .nojekyll，GitHub Pages 不再跳过 _astro 目录</code></li>\n<li><code>足迹补全 14 条：22 证书逐条对应，去掉编造的奖项</code></li>\n<li><code>修抠图变白：去掉脆弱的四角色采样，B3 说话帧白底全抠净</code></li>\n</ol>\n<p>看说明就知道当时干了啥，不用翻代码。</p>\n<h2 id=\"三分支另开一条时间线改东西\">三、分支：另开一条时间线改东西</h2>\n<p>分支（branch）是 GitHub 最值钱的功能，但新手最不敢碰。</p>\n<p>想象你在写毕设论文，突然想大改第三章。你不会直接在定稿上划掉重写吧？你会<strong>复制一份</strong>，在副本上改。改得好，替换原文；改砸了，删掉副本，原件一点没伤。</p>\n<p>分支就是这个“副本”：</p>\n<ol>\n<li>默认分支一般叫 <code>main</code>（以前叫 <code>master</code>），是稳定版</li>\n<li>你要加新功能、修 bug，就从 <code>main</code> 切一个新分支出来</li>\n<li>在新分支上随便改、随便提交，不影响 <code>main</code></li>\n<li>改好了，合并回 <code>main</code>；改砸了，删掉分支，<code>main</code> 毫发无损</li>\n</ol>\n<pre class=\"astro-code github-dark\" style=\"background-color:#24292e;color:#e1e4e8; overflow-x: auto;\" tabindex=\"0\" data-language=\"bash\"><code><span class=\"line\"><span style=\"color:#B392F0\">git</span><span style=\"color:#9ECBFF\"> checkout</span><span style=\"color:#79B8FF\"> -b</span><span style=\"color:#9ECBFF\"> feature/login</span><span style=\"color:#6A737D\">     # 从 main 切出新分支 feature/login</span></span>\n<span class=\"line\"><span style=\"color:#6A737D\"># ... 改代码、commit 几次 ...</span></span>\n<span class=\"line\"><span style=\"color:#B392F0\">git</span><span style=\"color:#9ECBFF\"> checkout</span><span style=\"color:#9ECBFF\"> main</span><span style=\"color:#6A737D\">                 # 切回主分支</span></span>\n<span class=\"line\"><span style=\"color:#B392F0\">git</span><span style=\"color:#9ECBFF\"> merge</span><span style=\"color:#9ECBFF\"> feature/login</span><span style=\"color:#6A737D\">           # 把新分支的改动合进来</span></span></code></pre>\n<p><strong>什么时候该开分支？</strong></p>\n<ol>\n<li>加新功能（登录、支付、导出）</li>\n<li>做实验（换个算法试试，不确定能不能成）</li>\n<li>修一个可能影响别处的 bug</li>\n</ol>\n<p><strong>什么时候不用开？</strong></p>\n<ol>\n<li>改错别字、调格式</li>\n<li>写 README</li>\n<li>你自己一个人写的小练习，改坏了大不了重来</li>\n</ol>\n<p>别为了用分支而分支。一个人写课程作业，直接在 main 上改完全没问题。</p>\n<h2 id=\"四合并和冲突两条线改到同一处怎么办\">四、合并和冲突：两条线改到同一处怎么办</h2>\n<p>合并（merge）就是把分支的改动并回去。</p>\n<p>大部分时候很顺利。但如果你在分支上改了第 10 行，别人在 main 上也改了第 10 行，Git 不知道听谁的——这就是<strong>冲突（conflict）</strong>。</p>\n<p>冲突不可怕，它就是 Git 举手问你：“这两处你到底要哪个？“你打开冲突的文件，会看到这样的标记：</p>\n<pre class=\"astro-code github-dark\" style=\"background-color:#24292e;color:#e1e4e8; overflow-x: auto;\" tabindex=\"0\" data-language=\"plaintext\"><code><span class=\"line\"><span>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</span></span>\n<span class=\"line\"><span>这里是你 main 上的内容</span></span>\n<span class=\"line\"><span>=======</span></span>\n<span class=\"line\"><span>这里是分支上的内容</span></span>\n<span class=\"line\"><span>&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/login</span></span></code></pre>\n<p>手动删掉不要的那半、把 <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> 这些标记删干净，再 commit 一次，冲突就解决了。</p>\n<p><strong>减少冲突的办法</strong>：分支别开太久。开两周的分支，main 上可能已经变了十几次，合回来一堆冲突。功能做完就尽快合。</p>\n<h2 id=\"五归档项目结束了但不是删掉\">五、归档：项目结束了，但不是删掉</h2>\n<p>这个词很多人分不清。归档（archive）不是删除，是<strong>把项目从“活跃”状态转成“封存”状态</strong>。</p>\n<p>GitHub 上归档一个仓库后：</p>\n<ol>\n<li>代码、历史、截图全都在，随时能看能下载</li>\n<li>不能再改代码、不能提 issue、不能开 PR</li>\n<li>仓库页面会挂一个 <code>Public archive</code> 标记</li>\n</ol>\n<p>什么时候归档？</p>\n<ol>\n<li>毕设答辩完了，代码定稿，不会再改——归档</li>\n<li>课程作业做完了，留个纪念，但不想再维护——归档</li>\n<li>一个项目被新项目替代了，旧的留着backup——归档</li>\n</ol>\n<p><strong>归档和删掉的区别</strong>：删了就真没了（GitHub 有回收机制但别指望）；归档只是“冻结”，哪天想继续，点一下就能取消归档，恢复可写。</p>\n<p>我自己还没归档任何仓库——毕设还在改，项目都还在活跃期。但等答辩完，那几个竞赛仓库肯定要归档，免得以后手滑改坏定稿。</p>\n<h2 id=\"六迭代小步快跑一版一版来\">六、迭代：小步快跑，一版一版来</h2>\n<p>迭代（iteration）不是 GitHub 的功能，是一种<strong>做事方式</strong>。</p>\n<p>对应的是“瀑布式”：憋大招，一次性做完做完做完，最后交一版。</p>\n<p>迭代反过来：先做个能跑的最小版本，用起来，发现问题，改一点，再发布，再发现问题，再改……每一轮就是一次迭代。</p>\n<p>GitHub 天然适合迭代，因为：</p>\n<ol>\n<li>每次 commit 都是一个小改动，随时能回退</li>\n<li>每个分支都是一次尝试，成了就合，不成就扔</li>\n<li>每次发布打个 tag（标签），版本号清清楚楚</li>\n</ol>\n<p>拿我这个博客举例，最近几天的迭代：</p>\n<ol>\n<li>第一版：能打开、能看文章</li>\n<li>优化加载：视频全加载完再放页面，加进度条</li>\n<li>修抠图：说话帧露白底、衣领被抠掉，一帧一帧查</li>\n<li>补内容：足迹从 1 条补到 14 条</li>\n<li>修部署：误删 <code>.nojekyll</code> 导致样式全丢，补回来</li>\n</ol>\n<p>每一次都是一个小 commit，滚回去任何一个节点都行。这就是迭代——不追求一次完美，追求每次都比上次好一点。</p>\n<h2 id=\"七几个词放一起其实是同一件事\">七、几个词放一起，其实是同一件事</h2>\n<p>把上面串起来看，一个项目的生命周期是这样的：</p>\n<ol>\n<li>建<strong>仓库</strong>（项目安家）</li>\n<li>从 <code>main</code> 开<strong>分支</strong>（另开一条线改东西）</li>\n<li>改一点，commit 一次（<strong>拍快照</strong>）</li>\n<li>改好了，<strong>合并</strong>回 main</li>\n<li>重复 2-4，一次就是一轮<strong>迭代</strong></li>\n<li>项目结束，<strong>归档</strong>封存（不删，冻结）</li>\n</ol>\n<p>看着步骤多，其实就是“改东西 → 留记录 → 合并 → 下一轮”的循环。GitHub 帮你把每一步都记下来了，所以你永远知道：现在是第几版、改过什么、谁改的、能不能回去。</p>\n<h2 id=\"写在最后\">写在最后</h2>\n<p>工具命令忘了一次查一次就行，但这些概念搞懂了，用起来心里有底。</p>\n<p>我自己的经验：别怕把仓库搞坏。Git 最强的就是<strong>能后悔</strong>——commit 能回退，分支能删，tag 能定位到任何一个版本。大胆改，改坏了 <code>git reset</code> 回去就是。真正难的是攒出第一版能跑的东西，不是把版本管理玩得多熟练。</p>\n";
var frontmatter = {
	"title": "GitHub 到底是个啥：仓库、分支、提交、归档、迭代，一次说人话",
	"date": "2026-11-27",
	"description": "用毕设当例子，把仓库、分支、commit、合并、归档、迭代这几个词讲清楚。不是教程，是搞懂 GitHub 在管什么。",
	"tags": [
		"GitHub",
		"Git",
		"概念入门",
		"毕业设计"
	],
	"series": "开发环境搭建",
	"seriesNo": 3,
	"readMin": 8
};
var file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/content/posts/github-concepts.md";
var url = void 0;
function rawContent() {
	return "   \n                                          \n                  \n                                                                         \n                                       \n                \n           \n          \n   \n\n用了快一年 GitHub，我发现卡住大部分人的不是命令，是词。\n\n仓库、分支、提交、合并、归档、迭代——每个都认识，连起来就晕。这篇不讲怎么装、怎么加速（那些前面写过了），就讲这些词到底指什么，用我自己的毕设当例子。\n\n## 一、仓库：一个项目的全部家当\n\n仓库（repository，简称 repo）就是**一个项目的文件夹，但不是普通文件夹**。\n\n普通文件夹你改完了就是改完了。仓库多了一样东西：它把你每一次改动都记下来。谁改的、什么时候改的、改了哪几行，全能翻出来。\n\n打个比方：\n\n1. 普通文件夹 = 一本作业本，写完就写完了\n2. 仓库 = 带版本记录的作业本，写错了能翻回上一版，还能看到中间改过几稿\n\n我的毕设「小嘀嗒」就是一个仓库，里面装着鸿蒙端、Vue 管理端、SpringBoot 后端的代码。截图、README、`.gitignore` 也都在里面。\n\n仓库分两种：\n\n1. **公开仓库**：谁都能看，适合当作品集\n2. **私有仓库**：只有你自己（和你加的人）能看，毕设没答辩完、或者里面有还没整理好的东西，就用私有\n\n> 一个常见误区：私有仓库不等于\"藏着掖着\"。等答辩完、代码整理干净了，一键就能改成公开，当作品集展示。我好几个项目就是先私有、后考虑公开。\n\n## 二、commit：给改动拍一张快照\n\n你在仓库里改了代码，不会自动存进\"历史\"。得手动打个标记，这个标记叫 **commit（提交）**。\n\n一次 commit 就是一张快照：把当前所有改动打包，配一句话说明改了啥。\n\n```bash\ngit add .                        # 把改动 staging（放进待提交区）\ngit commit -m \"修复登录接口的 token 过期判断\"   # 拍快照，写说明\n```\n\n为什么要写清楚说明？因为过两周你回头翻历史，看到\"修复 bug\"这种提交会想打死自己——哪个 bug？怎么修的？看不到。\n\n好的提交说明就一句话，讲清**改了什么、为什么**。我最近几条是这样的：\n\n1. `补回误删的 .nojekyll，GitHub Pages 不再跳过 _astro 目录`\n2. `足迹补全 14 条：22 证书逐条对应，去掉编造的奖项`\n3. `修抠图变白：去掉脆弱的四角色采样，B3 说话帧白底全抠净`\n\n看说明就知道当时干了啥，不用翻代码。\n\n## 三、分支：另开一条时间线改东西\n\n分支（branch）是 GitHub 最值钱的功能，但新手最不敢碰。\n\n想象你在写毕设论文，突然想大改第三章。你不会直接在定稿上划掉重写吧？你会**复制一份**，在副本上改。改得好，替换原文；改砸了，删掉副本，原件一点没伤。\n\n分支就是这个\"副本\"：\n\n1. 默认分支一般叫 `main`（以前叫 `master`），是稳定版\n2. 你要加新功能、修 bug，就从 `main` 切一个新分支出来\n3. 在新分支上随便改、随便提交，不影响 `main`\n4. 改好了，合并回 `main`；改砸了，删掉分支，`main` 毫发无损\n\n```bash\ngit checkout -b feature/login     # 从 main 切出新分支 feature/login\n# ... 改代码、commit 几次 ...\ngit checkout main                 # 切回主分支\ngit merge feature/login           # 把新分支的改动合进来\n```\n\n**什么时候该开分支？**\n\n1. 加新功能（登录、支付、导出）\n2. 做实验（换个算法试试，不确定能不能成）\n3. 修一个可能影响别处的 bug\n\n**什么时候不用开？**\n\n1. 改错别字、调格式\n2. 写 README\n3. 你自己一个人写的小练习，改坏了大不了重来\n\n别为了用分支而分支。一个人写课程作业，直接在 main 上改完全没问题。\n\n## 四、合并和冲突：两条线改到同一处怎么办\n\n合并（merge）就是把分支的改动并回去。\n\n大部分时候很顺利。但如果你在分支上改了第 10 行，别人在 main 上也改了第 10 行，Git 不知道听谁的——这就是**冲突（conflict）**。\n\n冲突不可怕，它就是 Git 举手问你：\"这两处你到底要哪个？\"你打开冲突的文件，会看到这样的标记：\n\n```\n<<<<<<< HEAD\n这里是你 main 上的内容\n=======\n这里是分支上的内容\n>>>>>>> feature/login\n```\n\n手动删掉不要的那半、把 `<<<<<<<` 这些标记删干净，再 commit 一次，冲突就解决了。\n\n**减少冲突的办法**：分支别开太久。开两周的分支，main 上可能已经变了十几次，合回来一堆冲突。功能做完就尽快合。\n\n## 五、归档：项目结束了，但不是删掉\n\n这个词很多人分不清。归档（archive）不是删除，是**把项目从\"活跃\"状态转成\"封存\"状态**。\n\nGitHub 上归档一个仓库后：\n\n1. 代码、历史、截图全都在，随时能看能下载\n2. 不能再改代码、不能提 issue、不能开 PR\n3. 仓库页面会挂一个 `Public archive` 标记\n\n什么时候归档？\n\n1. 毕设答辩完了，代码定稿，不会再改——归档\n2. 课程作业做完了，留个纪念，但不想再维护——归档\n3. 一个项目被新项目替代了，旧的留着backup——归档\n\n**归档和删掉的区别**：删了就真没了（GitHub 有回收机制但别指望）；归档只是\"冻结\"，哪天想继续，点一下就能取消归档，恢复可写。\n\n我自己还没归档任何仓库——毕设还在改，项目都还在活跃期。但等答辩完，那几个竞赛仓库肯定要归档，免得以后手滑改坏定稿。\n\n## 六、迭代：小步快跑，一版一版来\n\n迭代（iteration）不是 GitHub 的功能，是一种**做事方式**。\n\n对应的是\"瀑布式\"：憋大招，一次性做完做完做完，最后交一版。\n\n迭代反过来：先做个能跑的最小版本，用起来，发现问题，改一点，再发布，再发现问题，再改……每一轮就是一次迭代。\n\nGitHub 天然适合迭代，因为：\n\n1. 每次 commit 都是一个小改动，随时能回退\n2. 每个分支都是一次尝试，成了就合，不成就扔\n3. 每次发布打个 tag（标签），版本号清清楚楚\n\n拿我这个博客举例，最近几天的迭代：\n\n1. 第一版：能打开、能看文章\n2. 优化加载：视频全加载完再放页面，加进度条\n3. 修抠图：说话帧露白底、衣领被抠掉，一帧一帧查\n4. 补内容：足迹从 1 条补到 14 条\n5. 修部署：误删 `.nojekyll` 导致样式全丢，补回来\n\n每一次都是一个小 commit，滚回去任何一个节点都行。这就是迭代——不追求一次完美，追求每次都比上次好一点。\n\n## 七、几个词放一起，其实是同一件事\n\n把上面串起来看，一个项目的生命周期是这样的：\n\n1. 建**仓库**（项目安家）\n2. 从 `main` 开**分支**（另开一条线改东西）\n3. 改一点，commit 一次（**拍快照**）\n4. 改好了，**合并**回 main\n5. 重复 2-4，一次就是一轮**迭代**\n6. 项目结束，**归档**封存（不删，冻结）\n\n看着步骤多，其实就是\"改东西 → 留记录 → 合并 → 下一轮\"的循环。GitHub 帮你把每一步都记下来了，所以你永远知道：现在是第几版、改过什么、谁改的、能不能回去。\n\n## 写在最后\n\n工具命令忘了一次查一次就行，但这些概念搞懂了，用起来心里有底。\n\n我自己的经验：别怕把仓库搞坏。Git 最强的就是**能后悔**——commit 能回退，分支能删，tag 能定位到任何一个版本。大胆改，改坏了 `git reset` 回去就是。真正难的是攒出第一版能跑的东西，不是把版本管理玩得多熟练。\n";
}
async function compiledContent() {
	return await html();
}
function getHeadings() {
	return [
		{
			"depth": 2,
			"slug": "一仓库一个项目的全部家当",
			"text": "一、仓库：一个项目的全部家当"
		},
		{
			"depth": 2,
			"slug": "二commit给改动拍一张快照",
			"text": "二、commit：给改动拍一张快照"
		},
		{
			"depth": 2,
			"slug": "三分支另开一条时间线改东西",
			"text": "三、分支：另开一条时间线改东西"
		},
		{
			"depth": 2,
			"slug": "四合并和冲突两条线改到同一处怎么办",
			"text": "四、合并和冲突：两条线改到同一处怎么办"
		},
		{
			"depth": 2,
			"slug": "五归档项目结束了但不是删掉",
			"text": "五、归档：项目结束了，但不是删掉"
		},
		{
			"depth": 2,
			"slug": "六迭代小步快跑一版一版来",
			"text": "六、迭代：小步快跑，一版一版来"
		},
		{
			"depth": 2,
			"slug": "七几个词放一起其实是同一件事",
			"text": "七、几个词放一起，其实是同一件事"
		},
		{
			"depth": 2,
			"slug": "写在最后",
			"text": "写在最后"
		}
	];
}
var Content = createComponent((result, _props, slots) => {
	const { layout, ...content } = frontmatter;
	content.file = file;
	content.url = void 0;
	return renderTemplate`${maybeRenderHead()}${unescapeHTML(html())}`;
});
export { Content, Content as default, compiledContent, file, frontmatter, getHeadings, rawContent, url };
