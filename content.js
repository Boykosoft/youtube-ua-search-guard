(function () {
  const SEARCH_TRIGGER = /\bукраїнськ\w*/i;
  const BAD_CYRILLIC = /[ыэёъ]/i;
  const LATIN = /[A-Za-z]/;
  const BLOCK_STYLE_ID = "ua-lang-guard-style";
  const MARK_ATTR = "data-ua-lang-checked";
  const BLOCK_ATTR = "data-ua-lang-blocked";

  function ensureStyles() {
    if (document.getElementById(BLOCK_STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = BLOCK_STYLE_ID;
    style.textContent = `
      [${BLOCK_ATTR}="1"] {
        opacity: 0.2 !important;
        pointer-events: none !important;
        position: relative !important;
      }
      [${BLOCK_ATTR}="1"]::after {
        content: "Blocked: does not look Ukrainian";
        position: absolute;
        inset: auto 8px 8px 8px;
        background: #c1121f;
        color: #fff;
        padding: 4px 6px;
        border-radius: 4px;
        font-size: 12px;
        font-weight: 700;
        z-index: 9999;
      }
    `;
    document.head.appendChild(style);
  }

  function getSearchQuery() {
    const url = new URL(window.location.href);
    const query = url.searchParams.get("search_query");
    return query ? decodeURIComponent(query) : "";
  }

  function shouldFilterNow() {
    const query = getSearchQuery();
    return SEARCH_TRIGGER.test(query);
  }

  function pickTitleNode(card) {
    return (
      card.querySelector("#video-title") ||
      card.querySelector("h3 a") ||
      card.querySelector("a[title]") ||
      card.querySelector("#title")
    );
  }

  function isLikelyNotUkrainian(title) {
    if (!title) return true;
    if (LATIN.test(title)) return true;
    if (BAD_CYRILLIC.test(title)) return true;
    return false;
  }

  function markCard(card, blocked) {
    card.setAttribute(MARK_ATTR, "1");
    if (blocked) {
      card.setAttribute(BLOCK_ATTR, "1");
    } else {
      card.removeAttribute(BLOCK_ATTR);
    }
  }

  function processResults() {
    ensureStyles();
    const active = shouldFilterNow();
    const cards = document.querySelectorAll(
      [
        "ytd-video-renderer",
        "ytd-grid-video-renderer",
        "ytm-video-with-context-renderer",
        "ytm-compact-video-renderer"
      ].join(",")
    );

    cards.forEach((card) => {
      const titleNode = pickTitleNode(card);
      const title = (titleNode?.textContent || titleNode?.getAttribute("title") || "").trim();

      if (!active) {
        card.removeAttribute(BLOCK_ATTR);
        card.removeAttribute(MARK_ATTR);
        return;
      }

      markCard(card, isLikelyNotUkrainian(title));
    });
  }

  const observer = new MutationObserver(() => {
    processResults();
  });

  function start() {
    processResults();
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
    window.addEventListener("popstate", processResults);
  }

  start();
})();
