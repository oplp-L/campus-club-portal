/* ============================================================
   百团大战 · 学生社团联合会 —— 社团大全页逻辑 (clubs.js)
   ------------------------------------------------------------
   功能：分类筛选 / 卡片墙渲染 / 详情模态框 / URL 定位
   依赖：data.js（SITE 数据）、main.js（$ / $$ / observeReveals / renderClubCard）
   ============================================================ */

const grid = $("#clubsGrid");
const filterBar = $("#filterBar");
const modal = $("#clubModal");
const searchInput = $("#clubSearch");
const sortSelect = $("#clubSort");
let activeCat = "all";      // 当前选中的分类，all 表示全部
let keyword = "";           // 搜索关键词
let sortBy = "default";     // 排序方式

/* 只接受合法的十六进制颜色，防止样式注入 */
const safeColor = value => /^#[0-9a-fA-F]{3,8}$/.test(value) ? value : "#7c5cff";

/* ---------- 1. 渲染筛选按钮（全部 + 五大分类，带数量） ---------- */
function renderFilter() {
  const all = [{ id: "all", name: "全部", color: "#7c5cff", icon: "✨" }].concat(SITE.categories);
  filterBar.innerHTML = all.map(c => {
    /* 统计该分类下的社团数量 */
    const cnt = c.id === "all" ? SITE.clubs.length : SITE.clubs.filter(k => k.cat === c.id).length;
    return `<button class="filter-btn${activeCat === c.id ? " active" : ""}"
                    style="--btn-color:${c.color}" data-cat="${c.id}">
              ${c.icon} ${c.name}<span class="cnt">${cnt}</span>
            </button>`;
  }).join("");

  /* 点击切换分类并重新渲染卡片墙 */
  $$(".filter-btn", filterBar).forEach(btn => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      renderFilter();
      renderClubs();
    });
  });
}

/* ---------- 2. 渲染社团卡片墙（分类过滤 + 关键词搜索 + 排序） ---------- */
function renderClubs() {
  /* ① 分类过滤 */
  let list = activeCat === "all"
    ? SITE.clubs.slice()
    : SITE.clubs.filter(c => c.cat === activeCat);

  /* ② 关键词搜索：匹配名称 / 口号 / 标签 */
  keyword = searchInput.value.trim().toLowerCase();
  if (keyword) {
    list = list.filter(c =>
      c.name.toLowerCase().includes(keyword) ||
      c.slogan.toLowerCase().includes(keyword) ||
      c.tags.some(t => t.toLowerCase().includes(keyword))
    );
  }

  /* ③ 排序 */
  if (sortBy === "hot")     list.sort((a, b) => b.hot - a.hot);
  if (sortBy === "members") list.sort((a, b) => b.members - a.members);
  if (sortBy === "founded") list.sort((a, b) => a.founded - b.founded);

  /* ④ 渲染 */
  grid.innerHTML = list.map(c => renderClubCard(c)).join("");
  $("#emptyTip").hidden = list.length > 0;    // 无结果时显示提示
  $("#resultCount").textContent =
    `共找到 ${list.length} 个社团` + (keyword ? `（关键词「${searchInput.value.trim()}」）` : "");

  /* 卡片入场交错延迟 + 注册渐入动画 */
  $$(".reveal", grid).forEach((el, i) => el.dataset.delay = i % 4 + 1);
  observeReveals(grid);

  /* 点击卡片打开详情弹窗（阻止默认锚点跳转） */
  $$(".club-card", grid).forEach(card => {
    card.addEventListener("click", e => {
      e.preventDefault();
      openModal(+card.getAttribute("href").split("-")[1]);
    });
  });
}

/* ---------- 2.5 搜索与排序事件绑定 ---------- */
searchInput.addEventListener("input", renderClubs);   // 输入即搜
sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  renderClubs();
});

/* ---------- 3. 打开社团详情模态框 ----------
   id 为社团编号，内容取自 data.js */
function openModal(id) {
  if (!Number.isInteger(id)) return;            // 只接受数字编号
  const club = SITE.clubs.find(c => c.id === id);
  if (!club) return;
  const cat = SITE.categories.find(c => c.id === club.cat);
  if (!cat) return;
  const color = safeColor(club.color);
  const catColor = safeColor(cat.color);

  $("#mCover").src = club.cover;
  $("#mCover").alt = club.name + " 封面";
  $("#mName").textContent = club.name;
  $("#mSlogan").textContent = "「 " + club.slogan + " 」";
  $("#mDesc").textContent = club.desc;
  $("#mCat").textContent = cat.icon + " " + cat.name;
  $("#mCat").style.cssText = `background:${catColor}33;border-color:${catColor};color:${catColor}`;

  /* 三个数据格：成立年份 / 社员人数 / 人气值
     全部用 DOM 创建 + textContent，不拼接 innerHTML */
  const statsBox = $("#mStats");
  statsBox.replaceChildren();
  [
    [String(club.founded), "成立年份", null],
    [String(club.members), "在册社员", null],
    ["🔥 " + club.hot.toFixed(1), "人气值", color]
  ].forEach(([value, label, valueColor]) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    const b = document.createElement("b");
    b.textContent = value;
    if (valueColor) b.style.color = valueColor;
    const span = document.createElement("span");
    span.textContent = label;
    cell.append(b, span);
    statsBox.append(cell);
  });

  /* 挂靠/指导单位（校级社团体系） */
  $("#mDept").textContent = SITE.depts[club.id] || "校团委直属";

  /* 标签与相册：同样只创建节点，不把数据拼进 HTML 字符串 */
  const tagsBox = $("#mTags");
  tagsBox.replaceChildren();
  club.tags.forEach(t => {
    const span = document.createElement("span");
    span.textContent = "# " + t;
    tagsBox.append(span);
  });

  const albumBox = $("#mAlbum");
  albumBox.replaceChildren();
  club.album.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = club.name + "活动照片" + (i + 1);
    img.loading = "lazy";
    albumBox.append(img);
  });

  modal.hidden = false;
  document.body.style.overflow = "hidden";     // 弹窗打开时锁定背景滚动
}

/* ---------- 4. 关闭模态框 ---------- */
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}
$("#modalClose").addEventListener("click", closeModal);
/* 点击遮罩空白处关闭 */
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
/* 按 Esc 关闭 */
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* ---------- 5. URL 锚点定位 ----------
   支持 clubs.html#cat-art（自动切换分类）
   与 clubs.html#club-7（直接打开 7 号社团弹窗） */
function handleHash() {
  const hash = location.hash;                  // 例如 "#cat-tech" / "#club-7"
  /* 切到非社团锚点时，收起上一个详情弹窗 */
  if (!hash.startsWith("#club-") && !modal.hidden) closeModal();
  if (hash.startsWith("#cat-")) {
    const cat = hash.slice(5);
    if (SITE.categories.some(c => c.id === cat)) activeCat = cat;
  }
  renderFilter();
  renderClubs();
  if (hash.startsWith("#club-")) {
    const id = Number(hash.slice(6));
    if (Number.isInteger(id)) openModal(id);
  }
}
handleHash();
/* 同一页面内只改 hash 时也重新定位，例如从 clubs.html#club-1 切到 #club-7 */
window.addEventListener("hashchange", handleHash);
