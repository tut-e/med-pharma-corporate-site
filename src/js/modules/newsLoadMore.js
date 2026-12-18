export function initNewsLoadMore() {
  const grid = document.querySelector("#newsArchiveGrid");
  const loadMoreBtn = document.querySelector("#newsLoadMore");

  if (!grid || !loadMoreBtn) return;

  loadMoreBtn.addEventListener("click", () => {
    grid.classList.add("is-expanded");
    loadMoreBtn.closest(".news__footer")?.classList.add("is-hidden");
  });
}
