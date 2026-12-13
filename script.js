function showTab(tabId) {
  // Hide all tabs
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => (tab.style.display = "none"));

  // Show selected tab
  const activeTab = document.getElementById(tabId);
  if (activeTab) {
    activeTab.style.display = "block";
  }
}

// Gallery carousels: arrow buttons scroll one card at a time
document.querySelectorAll(".carousel").forEach((carousel) => {
  const track = carousel.querySelector(".carousel-track");
  const prev = carousel.querySelector(".carousel-btn.prev");
  const next = carousel.querySelector(".carousel-btn.next");
  const count = carousel.querySelector(".carousel-count");
  const total = track.children.length;

  const currentIndex = () => Math.round(track.scrollLeft / track.clientWidth);

  const update = () => {
    const i = currentIndex();
    prev.disabled = i <= 0;
    next.disabled = i >= total - 1;
    if (count) count.textContent = `${i + 1} / ${total}`;
  };

  const go = (dir) => {
    track.scrollTo({ left: (currentIndex() + dir) * track.clientWidth });
  };

  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  track.addEventListener("scroll", () => requestAnimationFrame(update));
  window.addEventListener("resize", update);
  update();
});
