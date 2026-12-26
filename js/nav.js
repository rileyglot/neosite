// Swap only #contents when internal links are clicked, so the sidebars
// (and the music player inside them) keep running.

const SWAP_SELECTOR = "#contents";

async function loadPage(url, addToHistory = true) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(response.status);

    const html = await response.text();
    const newDoc = new DOMParser().parseFromString(html, "text/html");
    const newContents = newDoc.querySelector(SWAP_SELECTOR);
    if (!newContents) throw new Error("No " + SWAP_SELECTOR + " on that page");

    document.querySelector(SWAP_SELECTOR).replaceWith(newContents);
    document.title = newDoc.title;

    // Scripts inserted via the DOM don't run, so recreate them
    newContents.querySelectorAll("script").forEach((old) => {
      const script = document.createElement("script");
      [...old.attributes].forEach((a) => script.setAttribute(a.name, a.value));
      script.textContent = old.textContent;
      old.replaceWith(script);
    });

    if (addToHistory) history.pushState({}, "", url);
    window.scrollTo(0, 0);
  } catch (err) {
    // If anything goes wrong, fall back to a normal page load
    window.location.href = url;
  }
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  // Let the browser handle these normally
  if (
    link.origin !== location.origin ||          // external sites
    link.target === "_blank" ||                 // new tab links
    link.hasAttribute("download") ||
    event.ctrlKey || event.metaKey ||           // ctrl/cmd-click
    event.shiftKey || event.button !== 0 ||
    (link.pathname === location.pathname && link.hash) // same-page #anchors
  ) return;

  event.preventDefault();
  loadPage(link.href);
});

// Back/forward buttons
window.addEventListener("popstate", () => {
  loadPage(location.href, false);
});
