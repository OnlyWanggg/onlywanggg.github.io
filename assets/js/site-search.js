(() => {
  const dialog = document.getElementById("site-search");
  const toggle = document.getElementById("search-toggle");
  const input = document.getElementById("site-search-input");
  const empty = document.getElementById("site-search-empty");
  const results = Array.from(document.querySelectorAll("#site-search-results li"));
  const normalize = (value) => value.normalize("NFKC").toLowerCase();
  const keyLabel = document.getElementById("search-shortcut");

  if (/Mac|iPhone|iPad/.test(navigator.userAgent)) keyLabel.textContent = "⌘ K";

  function filterResults() {
    const terms = normalize(input.value).trim().split(/\s+/);
    for (const result of results) {
      const searchable = normalize(result.dataset.search);
      result.hidden = !terms.every((term) => searchable.includes(term));
    }
    empty.hidden = results.some((result) => !result.hidden);
  }

  function openSearch() {
    if (dialog.open) return;
    input.value = "";
    filterResults();
    dialog.showModal();
    input.focus();
  }

  toggle.addEventListener("click", openSearch);
  input.addEventListener("input", filterResults);
  dialog.addEventListener("close", () => toggle.focus());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
      return;
    }
    if (!dialog.open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Enter"].includes(event.key)) return;
    const links = results.filter((result) => !result.hidden).map((result) => result.firstElementChild);
    if (!links.length) return;
    const index = links.indexOf(document.activeElement);
    if (event.key === "Enter" && document.activeElement === input) {
      event.preventDefault();
      links[0].click();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = event.key === "ArrowDown" ? index + 1 : index < 0 ? links.length - 1 : index - 1;
      (links[next] || input).focus();
    }
  });
})();
