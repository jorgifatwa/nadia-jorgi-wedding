// Container query units (cqw / cqh) size the whole invitation to the width of its sections. Browsers without them
// (Safari before iOS 16) drop every such size: the landing collapses into a corner with all its text piled up. All
// sizes are written as `var(--cqw, 1cqw)` (see canvasLayout.ts); on those browsers this script, run from the page head
// before anything shows, sets --cqw (and --cqh on data-cq="size" containers) on every container marked data-cq to 1%
// of its width / height in px, and keeps them up to date as containers appear and resize. Elsewhere it does nothing.
// Written in old JavaScript on purpose: it has to run on the old browsers it exists for.
export const CQ_FALLBACK_SCRIPT = `(function () {
  try {
    if (window.__cqFallbackTest !== true && window.CSS && CSS.supports && CSS.supports("width", "1cqw")) return;
  } catch (e) {}
  var ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) update(entries[i].target);
  }) : null;
  function update(el) {
    el.style.setProperty("--cqw", el.clientWidth / 100 + "px");
    if (el.getAttribute("data-cq") === "size") el.style.setProperty("--cqh", el.clientHeight / 100 + "px");
  }
  function track(el) {
    update(el);
    if (ro && !el.__cqTracked) {
      el.__cqTracked = true;
      ro.observe(el);
    }
  }
  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.hasAttribute && root.hasAttribute("data-cq")) track(root);
    var found = root.querySelectorAll("[data-cq]");
    for (var i = 0; i < found.length; i++) track(found[i]);
  }
  new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var added = mutations[i].addedNodes;
      for (var j = 0; j < added.length; j++) if (added[j].nodeType === 1) scan(added[j]);
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", function () { scan(document); });
  if (!ro) window.addEventListener("resize", function () { scan(document); });
})();`;
