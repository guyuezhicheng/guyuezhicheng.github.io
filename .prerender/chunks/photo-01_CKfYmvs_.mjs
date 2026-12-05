import { D as unescapeHTML, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import "./server_DbRlt0GZ.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
// src/content/posts/photo-01.md
var html = () => "<h1 id=\"开篇光影这东西越琢磨越上头\">开篇：光影这东西，越琢磨越上头</h1>\n<p>摄影是我最近的新坑，构图、后期都在学。第一篇先把坑开了，说清楚准备怎么记录，不装成已经拍出什么作品。</p>\n<h2 id=\"1-为什么开这个方向\">1. 为什么开这个方向</h2>\n<ol>\n<li>手里有大疆 Action 5 Pro，运动相机，适合记录日常生活和出去玩的第一视角。设备是真的，拍得好不好是另一回事。</li>\n<li>摄影和写代码有个共同点：<strong>都得先看见问题，再调参数</strong>。构图和调色说到底是取舍——留什么、舍什么、亮一点还是暗一点。</li>\n<li>纯兴趣，不图变现。学构图、学后期，就是为了把日子记得好看一点。</li>\n</ol>\n<h2 id=\"2-准备怎么记\">2. 准备怎么记</h2>\n<ol>\n<li><strong>一次只讲一个点。</strong> 这篇讲构图，下篇就只讲曝光，不把三个知识点塞一篇里充篇幅。</li>\n<li><strong>配图用自己拍的。</strong> 有就放，没有就不放，不用网图冒充自己的练习。</li>\n<li><strong>写清楚参数和环境。</strong> 光圈、快门、ISO、天气光线，能记多少记多少——三个月后回看，这些才是能复盘的东西。</li>\n<li><strong>允许拍废。</strong> 废片也放，标一句“这张废在哪”，比只放成片有用。</li>\n</ol>\n<h2 id=\"3-第一篇就到这\">3. 第一篇就到这</h2>\n<p>坑开了，规矩立了。后面拍到什么、琢磨出什么，就往上放什么。</p>\n";
var frontmatter = {
	"title": "摄影 · 开篇：光影这东西，越琢磨越上头",
	"date": "2026-11-28",
	"description": "摄影是新坑，构图后期都在学。这个方向一次只讲一个点，配图用自己拍的，允许拍废并记录废在哪。",
	"tags": [
		"摄影",
		"构图",
		"后期"
	],
	"series": "摄影",
	"readMin": 4
};
var file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/content/posts/photo-01.md";
var url = void 0;
function rawContent() {
	return "   \r\n                             \r\n                  \r\n                                                            \r\n     \r\n        \r\n        \r\n        \r\n            \r\n          \r\n   \r\n# 开篇：光影这东西，越琢磨越上头\r\n\r\n摄影是我最近的新坑，构图、后期都在学。第一篇先把坑开了，说清楚准备怎么记录，不装成已经拍出什么作品。\r\n\r\n## 1. 为什么开这个方向\r\n\r\n1. 手里有大疆 Action 5 Pro，运动相机，适合记录日常生活和出去玩的第一视角。设备是真的，拍得好不好是另一回事。\r\n2. 摄影和写代码有个共同点：**都得先看见问题，再调参数**。构图和调色说到底是取舍——留什么、舍什么、亮一点还是暗一点。\r\n3. 纯兴趣，不图变现。学构图、学后期，就是为了把日子记得好看一点。\r\n\r\n## 2. 准备怎么记\r\n\r\n1. **一次只讲一个点。** 这篇讲构图，下篇就只讲曝光，不把三个知识点塞一篇里充篇幅。\r\n2. **配图用自己拍的。** 有就放，没有就不放，不用网图冒充自己的练习。\r\n3. **写清楚参数和环境。** 光圈、快门、ISO、天气光线，能记多少记多少——三个月后回看，这些才是能复盘的东西。\r\n4. **允许拍废。** 废片也放，标一句\"这张废在哪\"，比只放成片有用。\r\n\r\n## 3. 第一篇就到这\r\n\r\n坑开了，规矩立了。后面拍到什么、琢磨出什么，就往上放什么。\r\n";
}
async function compiledContent() {
	return await html();
}
function getHeadings() {
	return [
		{
			"depth": 1,
			"slug": "开篇光影这东西越琢磨越上头",
			"text": "开篇：光影这东西，越琢磨越上头"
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
