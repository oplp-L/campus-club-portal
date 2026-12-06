/* ============================================================
   百团大战 · 学生社团联合会 —— 精彩瞬间页逻辑 (gallery.js)
   ------------------------------------------------------------
   功能：主题分类筛选 + 按社团筛选（双维度）/
        瀑布流渲染 / 灯箱（键盘翻页）
   依赖：data.js、main.js（$ / $$ / observeReveals）
   ============================================================ */

/* 分类 id -> 展示色（角标色点用） */
const CAT_COLOR = {
  stage: "#ff5c8a", match: "#ffb84d", daily: "#00d4ff",
  works: "#b18cff", charity: "#3df0c0"
};
const CAT_NAME = {};
SITE.galleryCats.forEach(c => CAT_NAME[c.id] = c.name);

let activeCat = "all";        // 当前主题筛选
let activeClub = "全部";      // 当前社团筛选
let visibleList = [];         // 当前可见照片（灯箱翻页范围）
let curIndex = 0;             // 灯箱当前序号

/* ---------- 1. 渲染主题筛选标签 ---------- */
function renderFilter() {
  const bar = $("#gFilterBar");
  bar.innerHTML = SITE.galleryCats.map(c => {
    const cnt = c.id === "all"
      ? SITE.gallery.length
      : SITE.gallery.filter(p => p.cat === c.id).length;
    const color = c.id === "all" ? "#7c5cff" : CAT_COLOR[c.id];
    return `<button class="filter-btn${activeCat === c.id ? " active" : ""}"
                   style="--btn-color:${color}" data-cat="${c.id}">
              ${c.name}<span class="cnt">${cnt}</span>
            </button>`;
  }).join("");

  $$(".filter-btn", bar).forEach(btn => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      renderFilter();
      renderShots();
    });
  });
}

/* ---------- 2. 渲染按社团筛选标签（第二维度） ---------- */
function renderClubFilter() {
  const bar = $("#gClubBar");
  /* 社团列表：全部 + 社联 + 17 社团（仅显示有照片的） */
  const inGallery = new Set(SITE.gallery.map(p => p.club));
  const names = ["全部", ...[...inGallery]];

  bar.innerHTML = names.map(n => {
    const club = SITE.clubs.find(c => c.name === n);
    const color = n === "全部" ? "#7c5cff" : (club ? club.color : "#b18cff");
    const cnt = n === "全部"
      ? SITE.gallery.length
      : SITE.gallery.filter(p => p.club === n).length;
    return `<button class="filter-btn chip-sm${activeClub === n ? " active" : ""}"
                   style="--btn-color:${color}" data-club="${n}">
              ${n}<span class="cnt">${cnt}</span>
            </button>`;
  }).join("");

  $$(".filter-btn", bar).forEach(btn => {
    btn.addEventListener("click", () => {
      activeClub = btn.dataset.club;
      renderClubFilter();
      renderShots();
    });
  });
}

/* ---------- 3. 渲染瀑布流（双维度过滤） ---------- */
function renderShots() {
  const box = $("#masonry");

  /* 主题过滤 */
  visibleList = activeCat === "all"
    ? SITE.gallery.slice()
    : SITE.gallery.filter(p => p.cat === activeCat);
  /* 社团过滤 */
  if (activeClub !== "全部") {
    visibleList = visibleList.filter(p => p.club === activeClub);
  }

  box.innerHTML = visibleList.map((p, i) => `
    <figure class="shot reveal" data-i="${i}" style="--dot:${CAT_COLOR[p.cat]}">
      <img src="${p.src}" alt="${p.title}" loading="lazy">
      <i></i>
      <figcaption>${p.title} · ${p.club}</figcaption>
    </figure>`).join("");

  /* 结果统计 */
  $("#gCount").textContent =
    `共 ${visibleList.length} 张` +
    (activeCat !== "all" ? ` · 主题「${CAT_NAME[activeCat]}」` : "") +
    (activeClub !== "全部" ? ` · 社团「${activeClub}」` : "");

  /* 交错延迟 + 渐入 */
  $$(".reveal", box).forEach((el, i) => el.dataset.delay = i % 4 + 1);
  observeReveals(box);

  /* 点击打开灯箱 */
  $$(".shot", box).forEach(el => {
    el.addEventListener("click", () => openLightbox(+el.dataset.i));
  });
}

/* ---------- 4. 灯箱 ---------- */
function openLightbox(i) {
  curIndex = i;
  updateLightbox();
  $("#lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  $("#lightbox").hidden = true;
  document.body.style.overflow = "";
}
function updateLightbox() {
  const p = visibleList[curIndex];
  $("#lbImg").src = p.src;
  $("#lbImg").alt = p.title;
  $("#lbTitle").textContent = p.title + " · " + p.club;
  $("#lbCount").textContent = `${curIndex + 1} / ${visibleList.length}`;
}
function stepLightbox(dir) {
  curIndex = (curIndex + dir + visibleList.length) % visibleList.length;
  updateLightbox();
}

/* 灯箱按钮事件 */
$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => stepLightbox(-1));
$("#lbNext").addEventListener("click", () => stepLightbox(1));
$("#lightbox").addEventListener("click", e => {
  if (e.target === $("#lightbox")) closeLightbox();   // 点空白处关闭
});

/* 键盘操作：Esc 关闭，左右翻页 */
document.addEventListener("keydown", e => {
  if ($("#lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

/* ---------- 初始化 ---------- */
renderFilter();
renderClubFilter();
renderShots();
