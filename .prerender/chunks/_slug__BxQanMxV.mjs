import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { T as addAttribute, d as renderComponent, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
import { i as createAstro, r as renderScript, t as $$BaseLayout } from "./BaseLayout_Bz3YYwf-.mjs";
import { n as render, t as getCollection } from "./_astro_content_cRA0rUbr.mjs";
import { r as posts } from "./posts_NMRIvWzj.mjs";
import { n as tracks } from "./notes_B53W47xy.mjs";
// src/pages/posts/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://guyuezhicheng.github.io");
async function getStaticPaths() {
	return (await getCollection("posts")).map((post) => ({
		params: { slug: post.id },
		props: { post }
	}));
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { post } = Astro.props;
	const { Content } = await render(post);
	const d = post.data;
	const dateStr = d.date.toISOString().slice(0, 10);
	const siblings = (await getCollection("posts")).filter((p) => p.data.series && p.data.series === d.series).sort((a, b) => (a.data.seriesNo ?? 0) - (b.data.seriesNo ?? 0));
	const idx = siblings.findIndex((p) => p.id === post.id);
	const prev = idx > 0 ? siblings[idx - 1] : null;
	const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;
	const meta = posts.find((p) => p.slug === post.id);
	const noteTrack = meta?.kind === "note" ? tracks.find((t) => t.name === meta.track) : void 0;
	const backHref = noteTrack ? `/notes/${noteTrack.slug}/` : "/writing/";
	const backLabel = noteTrack ? "返回上一级" : "返回博客";
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": d.title,
		"active": "writing",
		"description": d.description ?? d.title
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<article class="wrap section post-page" data-guide="writing"><a class="post-back"${addAttribute(backHref, "href")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M11 18l-6-6 6-6"></path></svg>${backLabel}</a><header class="post-head"><div class="post-kicker">${d.series && renderTemplate`<span class="series-badge">${d.series}${d.seriesNo ? ` #${d.seriesNo}` : ""}</span>`}<time${addAttribute(dateStr, "datetime")}>${dateStr}</time><span class="dot-sep"></span><span>${d.readMin} 分钟</span></div><h1 class="post-title">${d.title}</h1>${d.description && renderTemplate`<p class="post-lead">${d.description}</p>`}<div class="post-tags">${d.tags.map((t) => renderTemplate`<span>#${t}</span>`)}</div></header>${d.cover && renderTemplate`<figure class="post-cover"><img${addAttribute(d.cover, "src")} alt="" loading="eager"></figure>`}<div class="prose">${renderComponent($$result, "Content", Content, {})}</div><nav class="post-nav">${prev ? renderTemplate`<a class="post-nav-item"${addAttribute(`/posts/${prev.id}/`, "href")}><span>上一篇</span><strong>${prev.data.title}</strong></a>` : renderTemplate`<span class="post-nav-item is-empty"></span>`}${next ? renderTemplate`<a class="post-nav-item is-next"${addAttribute(`/posts/${next.id}/`, "href")}><span>下一篇</span><strong>${next.data.title}</strong></a>` : renderTemplate`<span class="post-nav-item is-empty"></span>`}</nav></article>` })}${renderScript($$result, "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/posts/[slug].astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/posts/[slug].astro", void 0);
var $$file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/posts/[slug].astro";
var $$url = "/posts/[slug]";
// \0virtual:astro:page:src/pages/posts/[slug]@_@astro
var page = () => _slug__exports;
export { page };
