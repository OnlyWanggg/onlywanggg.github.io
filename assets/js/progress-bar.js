(() => {
  const progress = document.getElementById("progress");
  const documentScroll = document.scrollingElement;

  function updateProgress() {
    const distance = documentScroll.scrollHeight - documentScroll.clientHeight;
    progress.value = distance > 0 ? documentScroll.scrollTop / distance : 0;
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("load", updateProgress);
  new ResizeObserver(updateProgress).observe(document.body);
  updateProgress();
})();
