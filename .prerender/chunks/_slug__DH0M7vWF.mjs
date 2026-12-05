import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { T as addAttribute, d as renderComponent, f as Fragment, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
import { i as createAstro, n as $$Icon, t as $$BaseLayout } from "./BaseLayout_H04PphjN.mjs";
import { n as render, t as getCollection } from "./_astro_content_cRA0rUbr.mjs";
import { t as $$BackBar } from "./BackBar_DA-6vhhY.mjs";
import { n as repos } from "./repos_C5WpmdK4.mjs";
import { i as projects } from "./honors_BBvJ9YEx.mjs";
// src/pages/repos/readme/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://guyuezhicheng.github.io");
async function getStaticPaths() {
	const docs = await getCollection("readmes");
	const bySlug = new Map(docs.map((d) => [d.id, d]));
	return repos.filter((r) => r.readmeSlug).map((r) => {
		const slug = r.readmeSlug;
		const p = projects.find((x) => x.slug === slug);
		return {
			params: { slug },
			props: {
				repo: r,
				project: p ?? null,
				doc: bySlug.get(slug) ?? null
			}
		};
	});
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { repo: r, project: p, doc } = Astro.props;
	const Content = doc ? (await render(doc)).Content : null;
	const title = doc?.data.title || r.title + " README";
	const stack = p?.stack || r.stack;
	const highlights = p?.highlights || [];
	const shots = p?.imgs ?? [];
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${title} · README`,
		"active": "opensource",
		"description": r.desc
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BackBar", $$BackBar, {
		"href": "/opensource/",
		"label": "返回开源",
		"fixed": true
	})}${maybeRenderHead($$result)}<div class="wrap section" data-guide="repo-readme"><header class="section-head"><div class="eyebrow">README</div><h1 class="section-title">${title}</h1><p class="section-sub">${r.desc}</p></header>${Content ? renderTemplate`<article class="readme-body glass">${renderComponent($$result, "Content", Content, {})}</article>` : renderTemplate`<article class="readme-body glass"><p class="readme-source">本站没有这个仓库的 README 原文，以下内容据项目资料整理，非仓库原文。</p><h2 id="项目简介">项目简介</h2><p>${p?.summary || r.desc}</p><h2 id="技术栈">技术栈</h2><table><thead><tr><th>技术</th></tr></thead><tbody>${stack.map((s) => renderTemplate`<tr><td>${s}</td></tr>`)}</tbody></table>${p?.problem && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<h2 id="解决什么问题">解决什么问题</h2><p>${p.problem}</p>` })}`}${p?.result && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<h2 id="怎么做的">怎么做的</h2><p>${p.result}</p>` })}`}${highlights.length > 0 && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<h2 id="功能与亮点">功能与亮点</h2><ol>${highlights.map((h) => renderTemplate`<li>${h}</li>`)}</ol>` })}`}${shots.length > 0 && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<h2 id="界面截图">界面截图</h2><p>项目页有 ${shots.length} 张界面截图，可点「项目说明」查看。</p>` })}`}</article>`}<div class="repo-detail-foot">${r.detailSlug && renderTemplate`<a class="btn btn-ghost"${addAttribute("/repos/" + r.detailSlug + "/", "href")}>${renderComponent($$result, "Icon", $$Icon, {
		"name": "arrow-up-right",
		"size": 14
	})}看项目说明</a>`}${r.url && renderTemplate`<a class="btn btn-primary"${addAttribute(r.url, "href")} target="_blank" rel="noopener">源码→ ${renderComponent($$result, "Icon", $$Icon, {
		"name": "arrow-up-right",
		"size": 14
	})}</a>`}</div></div>` })}`;
}, "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/repos/readme/[slug].astro", void 0);
var $$file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/repos/readme/[slug].astro";
var $$url = "/repos/readme/[slug]";
// \0virtual:astro:page:src/pages/repos/readme/[slug]@_@astro
var page = () => _slug__exports;
export { page };
