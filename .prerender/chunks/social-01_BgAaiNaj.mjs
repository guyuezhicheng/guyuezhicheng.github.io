import { D as unescapeHTML, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import "./server_DbRlt0GZ.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
// src/content/posts/social-01.md
var html = () => "<h1 id=\"开篇从-i-人到-e-人慢慢走出舒适区\">开篇：从 i 人到 e 人，慢慢走出舒适区</h1>\n<p>这个方向记我怎么从“能不说话就不说话”，变成“该开口时能开口”。不是要改性格，是想把社交当成一项能练的技能。</p>\n<h2 id=\"1-为什么开这个方向\">1. 为什么开这个方向</h2>\n<ol>\n<li>notes.ts 里我给这个方向写的是“从 i 人到 e 人的蜕变：主动表达、与人连接，慢慢走出舒适区”。这就是初衷，不改。</li>\n<li>当班长、做外联，逼着人跟各种人打交道。事情逼到面前了，躲不掉，那就干脆当成练习。</li>\n<li>技术写得再好，说不清楚也是白搭。表达是能练的，跟写代码一样——多写、多复盘、改。</li>\n</ol>\n<h2 id=\"2-准备怎么记\">2. 准备怎么记</h2>\n<ol>\n<li><strong>只记具体场景。</strong> 哪次聚会、哪场活动、跟谁说了什么、卡在哪，写事实。不写“我今天很社恐”这种笼统的情绪。</li>\n<li><strong>复盘一句话就够。</strong> 这次哪里做得还行、下次改一个点。一次只改一个，别贪多。</li>\n<li><strong>不美化也不自黑。</strong> 没做好就写没做好，做到了也不吹。这是记录，不是朋友圈。</li>\n<li><strong>允许退回舒适区。</strong> 退了就写退了，下次再试。蜕变不是直线。</li>\n</ol>\n<h2 id=\"3-第一篇就到这\">3. 第一篇就到这</h2>\n<p>方向开了，规矩立了。后面有真实的场景和复盘再往上放。</p>\n";
var frontmatter = {
	"title": "社交 · 开篇：从 i 人到 e 人，慢慢走出舒适区",
	"date": "2026-11-28",
	"description": "社交不是改性格，是当技能练：只记具体场景，一次复盘改一个点，不美化也不自黑，允许退回舒适区。",
	"tags": [
		"社交",
		"表达",
		"复盘"
	],
	"series": "社交",
	"readMin": 4
};
var file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/content/posts/social-01.md";
var url = void 0;
function rawContent() {
	return "   \r\n                                   \r\n                  \r\n                                                             \r\n     \r\n        \r\n        \r\n        \r\n            \r\n          \r\n   \r\n# 开篇：从 i 人到 e 人，慢慢走出舒适区\r\n\r\n这个方向记我怎么从\"能不说话就不说话\"，变成\"该开口时能开口\"。不是要改性格，是想把社交当成一项能练的技能。\r\n\r\n## 1. 为什么开这个方向\r\n\r\n1. notes.ts 里我给这个方向写的是\"从 i 人到 e 人的蜕变：主动表达、与人连接，慢慢走出舒适区\"。这就是初衷，不改。\r\n2. 当班长、做外联，逼着人跟各种人打交道。事情逼到面前了，躲不掉，那就干脆当成练习。\r\n3. 技术写得再好，说不清楚也是白搭。表达是能练的，跟写代码一样——多写、多复盘、改。\r\n\r\n## 2. 准备怎么记\r\n\r\n1. **只记具体场景。** 哪次聚会、哪场活动、跟谁说了什么、卡在哪，写事实。不写\"我今天很社恐\"这种笼统的情绪。\r\n2. **复盘一句话就够。** 这次哪里做得还行、下次改一个点。一次只改一个，别贪多。\r\n3. **不美化也不自黑。** 没做好就写没做好，做到了也不吹。这是记录，不是朋友圈。\r\n4. **允许退回舒适区。** 退了就写退了，下次再试。蜕变不是直线。\r\n\r\n## 3. 第一篇就到这\r\n\r\n方向开了，规矩立了。后面有真实的场景和复盘再往上放。\r\n";
}
async function compiledContent() {
	return await html();
}
function getHeadings() {
	return [
		{
			"depth": 1,
			"slug": "开篇从-i-人到-e-人慢慢走出舒适区",
			"text": "开篇：从 i 人到 e 人，慢慢走出舒适区"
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
