(function () {
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("[data-nav] a").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) a.classList.add("active");
  });

  const toc = document.querySelector("[data-toc]");
  const article = document.querySelector("article");
  if (toc && article) {
    const hs = Array.from(article.querySelectorAll("h2, h3"));
    hs.forEach((h, idx) => {
      if (!h.id) {
        const slug = h.textContent.trim().toLowerCase()
          .replace(/[^\p{L}\p{N}\s-]/gu, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-")
          .slice(0, 70) || ("muc-" + (idx + 1));
        h.id = slug;
      }
      const a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = (h.tagName === "H3" ? "— " : "") + h.textContent;
      toc.appendChild(a);
    });

    toc.addEventListener("click", (e) => {
      const t = e.target;
      if (t && t.tagName === "A") {
        const id = t.getAttribute("href");
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({behavior:"smooth", block:"start"});
          history.replaceState(null, "", id);
        }
      }
    });
  }

  const y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
})();