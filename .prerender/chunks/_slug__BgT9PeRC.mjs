import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { T as addAttribute, d as renderComponent, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
import { i as createAstro, n as $$Icon, t as $$BaseLayout } from "./BaseLayout_H04PphjN.mjs";
import { t as $$BackBar } from "./BackBar_DA-6vhhY.mjs";
import { i as projects } from "./honors_BBvJ9YEx.mjs";
import { n as repos } from "./repos_C5WpmdK4.mjs";
// src/pages/repos/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://guyuezhicheng.github.io");
function getStaticPaths() {
	return repos.filter((r) => r.detailSlug).map((r) => {
		const p = projects.find((x) => x.slug === r.detailSlug);
		return {
			params: { slug: r.detailSlug },
			props: {
				repo: r,
				project: p ?? null
			}
		};
	});
}
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { repo: r, project: p } = Astro.props;
	const thumbOf = (src) => src.replace(/\.(png|jpe?g)$/i, ".webp");
	const shots = p?.imgs ?? [];
	const name = p?.name || r.title;
	const summary = p?.summary || r.desc;
	const stack = p?.stack || r.stack;
	const highlights = p?.highlights || [];
	p?.cover;
	const category = p?.category || "开源项目";
	const status = p?.status || "已完成";
	const year = p?.year || `更新于 ${r.updated}`;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${name} · 项目说明`,
		"active": "opensource",
		"description": summary
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BackBar", $$BackBar, {
		"href": "/opensource/",
		"label": "返回开源",
		"fixed": true
	})}${maybeRenderHead($$result)}<div class="wrap section" data-guide="repo-detail"><header class="repo-detail-hero glass"><div class="repo-detail-cover cover {cover}"><span>${name}</span></div><div class="repo-detail-head"><div class="proj-meta"><span class="tag-pill">${category}</span><span${addAttribute(`repo-badge${r.isPrivate ? " is-private" : ""}`, "class")}>${r.isPrivate ? "私有" : "公开"}</span><span class="dot-sep"></span><span>${status}</span><span class="dot-sep"></span><span>${year}</span></div><h1 class="section-title" style="margin:.6rem 0 0">${name}</h1>${p?.enName && renderTemplate`<p class="repo-en">${p.enName}</p>`}<p class="repo-summary">${summary}</p><p class="repo-note">${r.isPrivate ? "源码在私有仓库，面试或合作时可单独开权限。下面把这个项目做了什么、怎么做的写清楚。" : "源码公开，点下方「源码→」直接去 GitHub 看；这里先把项目做了什么、怎么做的写清楚。"}</p></div></header><div class="repo-detail-grid"><section class="repo-detail-block glass"><h2>解决什么问题</h2><p>${p?.problem || r.desc}</p></section><section class="repo-detail-block glass"><h2>怎么做的</h2><p>${p?.result || r.desc}</p></section></div>${highlights.length > 0 && renderTemplate`<section class="repo-detail-block glass" style="margin-top:1.2rem"><h2>几个关键点</h2><ol class="repo-highlights">${highlights.map((h) => renderTemplate`<li>${h}</li>`)}</ol></section>`}<section class="repo-detail-block glass" style="margin-top:1.2rem"><h2>技术栈</h2><div class="stack">${stack.map((s) => renderTemplate`<span>${s}</span>`)}</div></section>${shots.length > 0 && renderTemplate`<section class="repo-detail-block glass" style="margin-top:1.2rem"${addAttribute(shots.join("|"), "data-shots")}><h2>界面截图</h2><div class="repo-detail-shots">${shots.map((src, i) => renderTemplate`<a${addAttribute(src, "href")} target="_blank" rel="noopener" class="shot-link"${addAttribute(i, "data-shot-index")} title="点开看大图"><img${addAttribute(thumbOf(src), "src")}${addAttribute(`${name} 截图 ${i + 1}`, "alt")} loading="lazy"></a>`)}</div></section>`}<div class="repo-detail-foot">${r.readmeSlug && renderTemplate`<a class="btn btn-ghost"${addAttribute("/repos/readme/" + r.readmeSlug + "/", "href")}>README ${renderComponent($$result, "Icon", $$Icon, {
		"name": "arrow-up-right",
		"size": 14
	})}</a>`}${r.url && renderTemplate`<a class="btn btn-ghost"${addAttribute(r.url, "href")} target="_blank" rel="noopener">源码→ ${renderComponent($$result, "Icon", $$Icon, {
		"name": "arrow-up-right",
		"size": 14
	})}</a>`}<a class="btn btn-primary" href="/opensource/">看其他项目${renderComponent($$result, "Icon", $$Icon, {
		"name": "arrow-up-right",
		"size": 14
	})}</a></div></div>` })}`;
}, "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/repos/[slug].astro", void 0);
var $$file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/repos/[slug].astro";
var $$url = "/repos/[slug]";
// \0virtual:astro:page:src/pages/repos/[slug]@_@astro
var page = () => _slug__exports;
export { page };
