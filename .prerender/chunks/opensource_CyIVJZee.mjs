import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { T as addAttribute, d as renderComponent, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
import { n as $$Icon, t as $$BaseLayout } from "./BaseLayout_H04PphjN.mjs";
import { t as $$RepoCard } from "./RepoCard_EmuB2gdi.mjs";
import { n as repos, t as publicRepos } from "./repos_C5WpmdK4.mjs";
import { t as site } from "./site_CdTEWr_k.mjs";
// src/pages/opensource.astro
var opensource_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Opensource,
	file: () => $$file,
	url: () => $$url
});
var $$Opensource = createComponent(($$result, $$props, $$slots) => {
	const privateRepos = repos.filter((r) => r.isPrivate);
	const privateCount = privateRepos.length;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "开源",
		"active": "opensource",
		"description": "开源仓库与项目源码：公开的能直接看，私有的是比赛和毕设，面试可开权限。"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap section" data-guide="opensource"><div class="section-head"><div class="eyebrow">Open source</div><h1 class="section-title">开源</h1><p class="section-sub">共 10 个仓库：奇妙记账本和本站源码 2 个公开能直接读，另外 8 个私有仓库是比赛、实习和毕设项目，点卡片进站内说明页就能看做了什么、怎么做的，面试时可开源码权限。</p></div><div class="honor-stats" style="margin-bottom:1.8rem"><div class="stat glass"><strong>${repos.length}</strong><span>个仓库</span></div><div class="stat glass"><strong>${publicRepos.length}</strong><span>公开可读</span></div><div class="stat glass"><strong>${privateCount}</strong><span>私有仓库</span></div></div><div class="series-group"><div class="series-label"><h2>公开可读</h2><span class="group-hint">点开就能读源码</span><span class="group-count">${publicRepos.length} 个</span></div><div class="repo-grid">${publicRepos.map((r) => renderTemplate`${renderComponent($$result, "RepoCard", $$RepoCard, { "repo": r })}`)}</div></div><div class="series-group"><div class="series-label"><h2>私有仓库</h2><span class="group-hint">比赛、实习和毕设，面试时可开权限</span><span class="group-count">${privateCount} 个</span></div><div class="repo-grid">${privateRepos.map((r) => renderTemplate`${renderComponent($$result, "RepoCard", $$RepoCard, { "repo": r })}`)}</div></div><div class="about-block glass" style="margin-top:1.6rem;display:flex;align-items:center;gap:.9rem;flex-wrap:wrap">${renderComponent($$result, "Icon", $$Icon, {
		"name": "github",
		"size": 22
	})}<div style="flex:1;min-width:220px"><strong style="font-size:.95rem">GitHub 主页还有历史提交和 star</strong><p style="margin:.25rem 0 0;font-size:.84rem;color:var(--text-soft)">仓库列表是手工挑的，想看全部提交记录直接去主页。</p></div><a class="btn btn-primary"${addAttribute(`https://github.com/${site.github}`, "href")} target="_blank" rel="noopener">打开 GitHub${renderComponent($$result, "Icon", $$Icon, {
		"name": "arrow-up-right",
		"size": 15
	})}</a></div></div>` })}`;
}, "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/opensource.astro", void 0);
var $$file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/opensource.astro";
var $$url = "/opensource";
// \0virtual:astro:page:src/pages/opensource@_@astro
var page = () => opensource_exports;
export { page };
