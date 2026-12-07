import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { d as renderComponent, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
import { t as $$BaseLayout } from "./BaseLayout_Bz3YYwf-.mjs";
import { t as $$ProjectCard } from "./ProjectCard_B3ogOWLT.mjs";
import { i as projects } from "./honors_BBvJ9YEx.mjs";
// src/pages/projects.astro
var projects_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Projects,
	file: () => $$file,
	url: () => $$url
});
var $$Projects = createComponent(($$result, $$props, $$slots) => {
	const groups = Array.from(new Set(projects.map((p) => p.category)));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "项目",
		"active": "projects",
		"description": "做过的项目，从毕设到练习，每个都写清楚要解决什么、做成了什么。"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap section" data-guide="projects"><div class="section-head"><div class="eyebrow">Projects</div><h1 class="section-title">项目</h1><p class="section-sub">共 11 个项目：1 个毕设主项目、5 个鸿蒙原生 App、5 个全栈作品。小嘀嗒是鸿蒙 + Vue + 小艺 Agent 三端打通的毕设；音你猩动拿了第四届湖北省信创大赛鸿蒙赛道三等奖，灵犀博栈和獬豸破妄分别是第十八届、第十九届中国大学生计算机设计大赛中南地区赛三等奖；类抖音、类番茄是百里半实习时的鸿蒙项目。每个都写清了解决什么问题、做成了什么样，卡片直接给项目说明、README 和源码入口；公开/私有状态也标在卡片上。</p></div>${groups.map((g) => {
		const list = projects.filter((p) => p.category === g);
		return list.length ? renderTemplate`<div class="series-group"><div class="series-label"><h2>${g}</h2><span>${list.length} 个</span></div><div class="grid-2">${list.map((p) => renderTemplate`${renderComponent($$result, "ProjectCard", $$ProjectCard, { "project": p })}`)}</div></div>` : null;
	})}</div>` })}`;
}, "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/projects.astro", void 0);
var $$file = "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/pages/projects.astro";
var $$url = "/projects";
// \0virtual:astro:page:src/pages/projects@_@astro
var page = () => projects_exports;
export { page };
