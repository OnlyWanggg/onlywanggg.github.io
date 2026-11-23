// Small, dependency-free behaviour for the "Signal" theme.
// 1) Demo videos: links with [data-video] open a modal player (fallback: the
//    link itself points to the MP4, so it still works without JavaScript).
// 2) Publication panels: buttons with [data-panel] toggle the abstract/BibTeX.
(() => {
  const dialog = document.getElementById("demo-dialog");

  if (dialog && typeof dialog.showModal === "function") {
    const video = dialog.querySelector("video");
    const title = document.getElementById("demo-dialog-title");
    const desc = document.getElementById("demo-dialog-desc");
    const more = document.getElementById("demo-dialog-link");
    let opener = null;

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("a[data-video]");
      if (!trigger || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = trigger;
      title.textContent = trigger.dataset.title || "";
      desc.textContent = trigger.dataset.desc || "";
      desc.hidden = !trigger.dataset.desc;
      if (more) {
        more.hidden = !trigger.dataset.link;
        if (trigger.dataset.link) more.href = trigger.dataset.link;
      }
      dialog.dataset.orientation = trigger.dataset.orientation || "landscape";
      video.src = trigger.dataset.video;
      dialog.showModal();
      const playing = video.play();
      if (playing && playing.catch) playing.catch(() => {});
    });

    dialog.addEventListener("close", () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
      if (opener) opener.focus();
    });

    // Clicking the backdrop (outside the dialog box) closes it.
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  document.querySelectorAll("button[data-panel]").forEach((button) => {
    const panel = document.getElementById(button.dataset.panel);
    if (!panel) return;
    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      const scope = button.closest(".pub");
      if (scope) {
        scope.querySelectorAll('button[data-panel][aria-expanded="true"]').forEach((other) => {
          if (other === button) return;
          other.setAttribute("aria-expanded", "false");
          const otherPanel = document.getElementById(other.dataset.panel);
          if (otherPanel) otherPanel.hidden = true;
        });
      }
      button.setAttribute("aria-expanded", String(!isOpen));
      panel.hidden = isOpen;
    });
  });
})();
