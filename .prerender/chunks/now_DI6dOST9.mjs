import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { d as renderComponent, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
import { t as $$BaseLayout } from "./BaseLayout_H04PphjN.mjs";
import { t as now } from "./now_BSWYzbRJ.mjs";
// src/pages/now.astro
var now_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Now,
	file: () => $$file,
	url: () => $$url
});
var $$Now = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "此刻",
		"active": "now",
		"description": "现在正在做的事、在找的机会，以及留下足迹的时间线。"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap section" data-guide="now"><div class="section-head"><div class="eyebrow">Now</div><h1 class="section-title">此刻</h1><p class="section-sub">最近更新于 ${now.updated}：在做毕设小嘀嗒，在找武汉优先的就业机会，在多平台发技术文章，在补鸿蒙分布式和 AI Agent。</p></div><p class="now-lead">${now.lead}</p><div style="margin-bottom:2.2rem">${now.items.map((it) => renderTemplate`<div class="now-item glass"><div class="now-tag">${it.tag}</div><div class="now-text">${it.text}</div></div>`)}</div><div class="section-head"><div class="eyebrow">Timeline</div><h2 class="section-title">足迹</h2><p class="section-sub">从 2023 年至今：班长、学生会外联部、两段实习，加上蓝桥杯、计算机设计大赛、信创大赛等竞赛获奖和鸿蒙高级认证，都能对上证书和简历。</p></div><ul class="timeline">${now.timeline.map((t) => renderTemplate`<li><div class="tl-date">${t.date}</div><div class="tl-text">${t.text}</div></li>`)}</ul></div>` })}`;
}, "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/now.astro", void 0);
var $$file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/now.astro";
var $$url = "/now";
// \0virtual:astro:page:src/pages/now@_@astro
var page = () => now_exports;
export { page };
