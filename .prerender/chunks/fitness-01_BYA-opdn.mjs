import { D as unescapeHTML, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import "./server_DbRlt0GZ.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
// src/content/posts/fitness-01.md
var html = () => "<h1 id=\"开篇把身体当成长期项目来经营\">开篇：把身体当成长期项目来经营</h1>\n<p>先把这个方向立在这儿。不是从今天起我练了什么、举了多少——那些没影的事我不写。这篇只说清楚我为什么开这个坑、准备怎么记。</p>\n<h2 id=\"1-为什么开这个方向\">1. 为什么开这个方向</h2>\n<ol>\n<li>健身是我第二个项目，练的是自律。这句不是口号：项目能排期、能拆里程碑、能复盘，身体也一样，只是反馈慢得多。</li>\n<li>脑力活得有体力撑着。写代码久坐，颈肩和腰最先抗议，状态一差，一下午的活儿全废在“缓过来”上。</li>\n<li>目标就两条：<strong>减脂、增肌</strong>。不追求练成什么样给人看，追求能长期稳定地做下去。</li>\n</ol>\n<h2 id=\"2-准备怎么记\">2. 准备怎么记</h2>\n<ol>\n<li><strong>按周记，不按天记。</strong> 天天上秤、天天写流水账，坚持不了几天就烦了。按周回头看趋势，比盯单日数字有用。</li>\n<li><strong>只记能验证的东西。</strong> 练了什么、吃了什么、睡了多久，这些是事实；“感觉状态不错”这种算感受，分开写，不混成结论。</li>\n<li><strong>允许断。</strong> 某周没练就写“这周断了”，不补编、不装没发生。断掉再接上，本来就是长期项目的一部分。</li>\n<li><strong>不写 waifu 式自我感动。</strong> 真实记录，不美化、不立 flag 打脸自己。</li>\n</ol>\n<h2 id=\"3-第一篇就到这\">3. 第一篇就到这</h2>\n<p>方向开了，第一篇先立个规矩。后面有真东西了再往上放——训练记录、踩过的坑、身体的变化，有什么写什么。</p>\n";
var frontmatter = {
	"title": "健身 · 开篇：把身体当成长期项目来经营",
	"date": "2026-11-28",
	"description": "健身是我第二个项目，练的是自律。这个方向只记能验证的东西：按周看趋势，不编数据，允许断。",
	"tags": [
		"健身",
		"减脂增肌",
		"记录"
	],
	"series": "健身",
	"readMin": 4
};
var file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/content/posts/fitness-01.md";
var url = void 0;
function rawContent() {
	return "   \r\n                             \r\n                  \r\n                                                           \r\n     \r\n        \r\n          \r\n        \r\n            \r\n          \r\n   \r\n# 开篇：把身体当成长期项目来经营\r\n\r\n先把这个方向立在这儿。不是从今天起我练了什么、举了多少——那些没影的事我不写。这篇只说清楚我为什么开这个坑、准备怎么记。\r\n\r\n## 1. 为什么开这个方向\r\n\r\n1. 健身是我第二个项目，练的是自律。这句不是口号：项目能排期、能拆里程碑、能复盘，身体也一样，只是反馈慢得多。\r\n2. 脑力活得有体力撑着。写代码久坐，颈肩和腰最先抗议，状态一差，一下午的活儿全废在\"缓过来\"上。\r\n3. 目标就两条：**减脂、增肌**。不追求练成什么样给人看，追求能长期稳定地做下去。\r\n\r\n## 2. 准备怎么记\r\n\r\n1. **按周记，不按天记。** 天天上秤、天天写流水账，坚持不了几天就烦了。按周回头看趋势，比盯单日数字有用。\r\n2. **只记能验证的东西。** 练了什么、吃了什么、睡了多久，这些是事实；\"感觉状态不错\"这种算感受，分开写，不混成结论。\r\n3. **允许断。** 某周没练就写\"这周断了\"，不补编、不装没发生。断掉再接上，本来就是长期项目的一部分。\r\n4. **不写 waifu 式自我感动。** 真实记录，不美化、不立 flag 打脸自己。\r\n\r\n## 3. 第一篇就到这\r\n\r\n方向开了，第一篇先立个规矩。后面有真东西了再往上放——训练记录、踩过的坑、身体的变化，有什么写什么。\r\n";
}
async function compiledContent() {
	return await html();
}
function getHeadings() {
	return [
		{
			"depth": 1,
			"slug": "开篇把身体当成长期项目来经营",
			"text": "开篇：把身体当成长期项目来经营"
		},
		{
			"depth": 2,
			"slug": "1-为什么开这个方向",
			"text": "1. 为什么开这个方向"
		},
		{
			"depth": 2,
			"slug": "2-准备怎么记",
			"text": "2. 准备怎么记"
		},
		{
			"depth": 2,
			"slug": "3-第一篇就到这",
			"text": "3. 第一篇就到这"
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
