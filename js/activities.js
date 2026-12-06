/* ============================================================
   百团大战 · 学生社团联合会 —— 活动风采页逻辑 (activities.js)
   ------------------------------------------------------------
   功能：全年总日程表渲染 / 行悬停图片轮播预览 /
        按社团筛选的专属时间表 / 往期高光时间线
   依赖：data.js、main.js（$ / $$ / observeReveals）
   ============================================================ */

/* ---------- 1. 全年总日程表 ---------- */
(function renderSchedule() {
  const body = $("#scheduleBody");
  if (!body) return;

  body.innerHTML = SITE.schedule.map((r, i) => `
    <tr class="sch-row" data-i="${i}">
      <td class="td-strong">${r.date}<br><small>${r.week}</small></td>
      <td>${r.time}</td>
      <td>📍 ${r.place}</td>
      <td>${r.event}</td>
      <td><span class="club-mini" style="color:${clubColor(r.club)}">${r.club}</span></td>
    </tr>`).join("");

  /* ---------- 2. 行悬停图片轮播预览 ---------- */
  const preview = $("#rowPreview");
  const img = $("#previewImg");
  const title = $("#previewTitle");
  const page = $("#previewPage");
  let timer = null;        // 轮播定时器
  let curImgs = [];        // 当前行图片组
  let curIdx = 0;
  let curRow = null;       // 当前行（高亮用）

  /* 显示预览并启动图片轮播 */
  function startPreview(row, data) {
    curRow = row;
    $$(".sch-row").forEach(r => r.classList.remove("hovering"));
    row.classList.add("hovering");

    curImgs = data.imgs;
    curIdx = 0;
    img.src = curImgs[0];
    title.textContent = data.event;
    page.textContent = `1 / ${curImgs.length}`;
    preview.hidden = false;

    /* 1~3 张图片每 0.9 秒来回切换 */
    clearInterval(timer);
    timer = setInterval(() => {
      curIdx = (curIdx + 1) % curImgs.length;
      img.src = curImgs[curIdx];
      page.textContent = `${curIdx + 1} / ${curImgs.length}`;
    }, 900);
  }

  function stopPreview() {
    clearInterval(timer);
    preview.hidden = true;
    if (curRow) curRow.classList.remove("hovering");
  }

  /* 事件委托：监听表格行的进入 / 离开 / 移动 */
  const table = $("#scheduleTable");
  table.addEventListener("mouseover", e => {
    const row = e.target.closest(".sch-row");
    if (!row || row === curRow) return;
    startPreview(row, SITE.schedule[+row.dataset.i]);
  });
  table.addEventListener("mouseleave", stopPreview);
  /* 预览面板跟随鼠标位置 */
  table.addEventListener("mousemove", e => {
    if (preview.hidden) return;
    const pad = 18;
    const w = preview.offsetWidth || 300;
    const h = preview.offsetHeight || 220;
    let x = e.clientX + pad;
    let y = e.clientY - h / 2;
    /* 超出视口时翻转到鼠标另一侧 */
    if (x + w > window.innerWidth - 10) x = e.clientX - w - pad;
    y = Math.max(80, Math.min(y, window.innerHeight - h - 20));
    preview.style.left = x + "px";
    preview.style.top = y + "px";
  });
})();

/* ---------- 3. 各社团专属时间表 ---------- */
let activeClub = "全部社团";

/* 按社团名取主题色（社联用品牌紫） */
function clubColor(name) {
  const c = SITE.clubs.find(k => k.name === name);
  return c ? c.color : "#b18cff";
}

/* 渲染社团筛选 chips（全部 + 社联 + 17 社团） */
function renderClubChips() {
  const box = $("#clubChips");
  const names = ["全部社团", "社联", ...SITE.clubs.map(c => c.name)];
  box.innerHTML = names.map(n => {
    const color = n === "全部社团" ? "#7c5cff" : clubColor(n);
    const cnt = n === "全部社团"
      ? SITE.schedule.length
      : SITE.schedule.filter(r => r.club === n).length;
    return `<button class="filter-btn chip-sm${activeClub === n ? " active" : ""}"
                   style="--btn-color:${color}" data-club="${n}">
              ${n}<span class="cnt">${cnt}</span>
            </button>`;
  }).join("");

  $$(".filter-btn", box).forEach(btn => {
    btn.addEventListener("click", () => {
      activeClub = btn.dataset.club;
      renderClubChips();
      renderClubSchedule();
    });
  });
}

/* 渲染所选社团的日程表 */
function renderClubSchedule() {
  const body = $("#clubScheduleBody");
  const rows = activeClub === "全部社团"
    ? SITE.schedule
    : SITE.schedule.filter(r => r.club === activeClub);

  $("#clubTableCaption").textContent =
    activeClub === "全部社团"
      ? `全部社团的活动安排（共 ${rows.length} 条）`
      : `「${activeClub}」本学期活动安排（共 ${rows.length} 条）`;

  body.innerHTML = rows.map(r => `
    <tr>
      <td class="td-strong">${r.date}</td>
      <td>${r.week}</td>
      <td>${r.time}</td>
      <td>📍 ${r.place}</td>
      <td>${r.event}</td>
    </tr>`).join("") ||
    `<tr><td colspan="5" style="text-align:center;color:var(--muted)">该社团近期暂无安排</td></tr>`;
}

/* ---------- 4. 往期高光时间线 ---------- */
(function renderTimeline() {
  const box = $("#timeline");
  if (!box) return;

  box.innerHTML = SITE.activities.map(a => `
    <div class="tl-item">
      <span class="tl-date">📅 ${a.date}</span>
      <div class="act-card glass-card reveal">
        <div class="cover">
          <img src="${a.img}" alt="${a.title}" loading="lazy">
          <span class="tag-badge">${a.tag}</span>
          <span class="status-badge ${a.status === "进行中" ? "is-live" : ""}"
                style="--stc:${SITE.statusStyle[a.status].color}">${a.status}</span>
        </div>
        <div class="info">
          <h3>${a.title}</h3>
          <div class="meta"><span>🏆 ${a.club}</span><span>📍 ${a.place}</span></div>
          <p>${a.desc}</p>
        </div>
      </div>
    </div>`).join("");

  observeReveals(box);
})();

/* ---------- 初始化 ---------- */
renderClubChips();
renderClubSchedule();
