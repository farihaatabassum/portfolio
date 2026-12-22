const $ = s => document.querySelector(s);
const el = (tag, html) => Object.assign(document.createElement(tag), { innerHTML: html });
const press = (box, btn) => [...box.children].forEach(b => b.setAttribute("aria-pressed", b === btn));

function buttons(box, names, onPick) {
  names.forEach(name => {
    const b = el("button", name);
    b.onclick = () => { press(box, b); onPick(name); };
    box.append(b);
  });
  box.firstChild.click();
}

buttons($("#stages"), Object.keys(DATA.stages), s => $("#stageText").textContent = DATA.stages[s]);

buttons($("#filters"), ["All", ...new Set(DATA.projects.map(p => p[1]))], filter => {
  $("#grid").replaceChildren(...DATA.projects
    .filter(p => filter === "All" || p[1] === filter)
    .map(([name, type, text, tags, repo, live]) => el("article",
      `<h3>${name}</h3><p>${text}</p><small>${tags.join(", ")}</small><div>` +
      (live ? `<a href="https://farihaatabassum.github.io/${repo}/" target="_blank" rel="noopener">Live demo</a>` : "") +
      `<a href="https://github.com/farihaatabassum/${repo}" target="_blank" rel="noopener">Source code</a></div>`)));
});

DATA.links.forEach(([name, url]) => {
  const a = el("a", name);
  Object.assign(a, { href: url, target: "_blank", rel: "noopener", className: "btn ghost" });
  $("#links").append(a);
});

document.querySelectorAll(".copy").forEach(b => b.onclick = async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; }
  catch { b.textContent = "Copy failed"; }
  setTimeout(() => b.textContent = "Copy", 1500);
});

const nav = $("#nav"), menu = $("#menu");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = () => setMenu(false);

$("#theme").onclick = e => {
  const light = document.documentElement.classList.toggle("light");
  e.target.textContent = light ? "Dark mode" : "Light mode";
};

const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) nav.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section[id]").forEach(s => spy.observe(s));
