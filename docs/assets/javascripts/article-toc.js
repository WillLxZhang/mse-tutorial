document$.subscribe(() => {
  const toc = document.querySelector(".article-toc");
  if (!toc) return;

  const headings = document.querySelectorAll(
    ".md-content__inner h2[id], .md-content__inner h3[id], .md-content__inner h4[id]"
  );
  const title = document.createElement("strong");
  title.textContent = "目录：";
  const container = document.createElement("div");
  container.className = "toc";
  const root = document.createElement("ul");
  const levels = [{ level: 2, list: root }];

  headings.forEach((heading) => {
    if (heading.classList.contains("no-toc")) return;

    const level = Number(heading.tagName.slice(1));
    while (levels.length > 1 && levels[levels.length - 1].level > level) {
      levels.pop();
    }
    let current = levels[levels.length - 1];
    if (level > current.level && current.list.lastElementChild) {
      const list = document.createElement("ul");
      current.list.lastElementChild.appendChild(list);
      current = { level, list };
      levels.push(current);
    }
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#" + encodeURIComponent(heading.id);
    link.textContent = heading.textContent.trim();
    item.appendChild(link);
    current.list.appendChild(item);
  });

  container.appendChild(root);
  toc.replaceChildren(title, container);
});
