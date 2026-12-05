import { T as addAttribute, d as renderComponent, v as renderTemplate, y as maybeRenderHead } from "./server_DyuZAYLY.mjs";
import { t as createComponent } from "./astro-component_B8PpEeKP.mjs";
import { i as createAstro, n as $$Icon } from "./BaseLayout_H04PphjN.mjs";
// src/components/RepoCard.astro
createAstro("https://guyuezhicheng.github.io");
var $$RepoCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RepoCard;
	const { repo } = Astro.props;
	const detailHref = repo.detailSlug ? "/repos/" + repo.detailSlug + "/" : "";
	const readmeHref = repo.readmeSlug ? "/repos/readme/" + repo.readmeSlug + "/" : "";
	return renderTemplate`${maybeRenderHead($$result)}<article class="repo-card"><div class="repo-head">${renderComponent($$result, "Icon", $$Icon, {
		"name": "github",
		"size": 16
	})}<span class="repo-name">${repo.title}</span><span${addAttribute(`repo-badge${repo.isPrivate ? " is-private" : ""}`, "class")}>${repo.isPrivate ? "私有" : "公开"}</span></div><p class="repo-desc">${repo.desc}</p><div class="repo-foot"><span class="repo-dot"></span><span>${repo.lang}</span><span class="dot-sep"></span><span>更新于 ${repo.updated}</span></div><div class="repo-actions">${detailHref && renderTemplate`<a class="repo-link"${addAttribute(detailHref, "href")}>项目说明 ${renderComponent($$result, "Icon", $$Icon, {
		"name": "arrow-up-right",
		"size": 13
	})}</a>`}${readmeHref && renderTemplate`<a class="repo-link"${addAttribute(readmeHref, "href")}>README ${renderComponent($$result, "Icon", $$Icon, {
		"name": "arrow-up-right",
		"size": 13
	})}</a>`}${repo.url ? renderTemplate`<a class="repo-link repo-src"${addAttribute(repo.url, "href")} target="_blank" rel="noopener">源码→ ${renderComponent($$result, "Icon", $$Icon, {
		"name": "arrow-up-right",
		"size": 13
	})}</a>` : renderTemplate`<span class="repo-link repo-src" style="color:var(--text-faint)">源码·暂未公开</span>`}</div></article>`;
}, "D:/AI系统缓存目录/WorkBuddy/spaces/2026_11_20_18-28-20/portfolio/src/components/RepoCard.astro", void 0);
export { $$RepoCard as t };
