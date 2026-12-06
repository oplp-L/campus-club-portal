/* ============================================================
   百团大战 · 学生社团联合会 —— 首页逻辑 (index.js)
   ------------------------------------------------------------
   功能：公告渲染 / 轮播图 / 数据统计（四项悬停弹层）/
        分类入口 / 人气榜 / 社团名片滚动带 / 接下来去哪玩 /
        精彩瞬间横滑带
   依赖：data.js（SITE 数据）、main.js（$ / $$ / observeReveals）
   ============================================================ */

/* ---------- 1. 顶部滚动公告 ----------
   渲染两份相同内容拼接，CSS 位移动画 translateX(-50%) 实现无缝循环 */
(function renderTicker() {
  const track = $("#tickerTrack");
  const items = SITE.ticker.map(t => `<span><i>🔥</i>${t}</span>`).join("");
  track.innerHTML = items + items;      // 两份内容拼接
})();

/* ---------- 2. 首屏轮播图 ----------
   自动播放 + 左右箭头 + 指示点 + 悬停暂停 */
(function initCarousel() {
  const slidesBox = $("#heroSlides");
  const dotsBox   = $("#heroDots");
  const tag   = $("#heroTag");
  const title = $("#heroTitle");
  const sub   = $("#heroSub");
  if (!slidesBox) return;

  /* 生成图片层与指示点 */
  slidesBox.innerHTML = SITE.banners.map((b, i) =>
    `<div class="slide${i === 0 ? " active" : ""}"><img src="${b.src}" alt="${b.title}"></div>`
  ).join("");
  dotsBox.innerHTML = SITE.banners.map((_, i) =>
    `<button title="第${i + 1}张" class="${i === 0 ? "active" : ""}"></button>`
  ).join("");

  const slides = $$(".slide", slidesBox);
  const dots   = $$("button", dotsBox);
  let cur = 0;                          // 当前张序号
  let timer = null;                     // 自动播放定时器

  /* 切换到第 n 张：同步图片、指示点与文案 */
  function go(n) {
    cur = (n + slides.length) % slides.length;    // 越界回绕
    slides.forEach((s, i) => s.classList.toggle("active", i === cur));
    dots.forEach((d, i) => d.classList.toggle("active", i === cur));
    const b = SITE.banners[cur];
    tag.textContent = b.tag;
    title.textContent = b.title;
    sub.textContent = b.sub;
  }

  function play()  { stop(); timer = setInterval(() => go(cur + 1), 3000); }   // 3 秒一张
  function stop()  { clearInterval(timer); timer = null; }
  /* 手动切换后重置计时，避免刚点完就被自动轮播打断 */
  function manualGo(n) { go(n); if (timer !== null) play(); }

  $("#heroPrev").addEventListener("click", () => manualGo(cur - 1));
  $("#heroNext").addEventListener("click", () => manualGo(cur + 1));
  dots.forEach((d, i) => d.addEventListener("click", () => manualGo(i)));

  /* 初始化：先把第一张的文案填上，避免前 3 秒标题空白 */
  go(0);

  /* 鼠标悬停整个首屏时暂停自动播放，移出后继续 */
  const hero = $("#hero");
  hero.addEventListener("mouseenter", stop);
  hero.addEventListener("mouseleave", play);
  play();
})();

/* ---------- 3. 数据统计（数字滚动 + 四项悬停弹层，全部可跳转） ---------- */
(function renderStats() {
  const grid = $("#statsGrid");
  if (!grid) return;

  /* 社团总人数由 17 个社团人数实时求和，避免口径不一致 */
  const totalMembers = SITE.clubs.reduce((sum, c) => sum + c.members, 0);

  /* ① 17 在册社团 → 社团清单 */
  const clubPop = `
    <div class="stat-pop">
      <h5>🔥 全校 17 个在册社团一览</h5>
      <div class="pop-grid">
        ${SITE.clubs.map(c => `
          <a target="_blank" rel="noopener" href="clubs.html#club-${c.id}" title="点击查看 ${c.name} 详情">
            <i style="background:${c.color}"></i>${c.name}
          </a>`).join("")}
      </div>
      <p class="pop-tip">悬停展开 · 点击任一社团直达详情页</p>
    </div>`;

  /* ② 社团成员 → 各社团人数分布（按人数降序） */
  const memberPop = `
    <div class="stat-pop">
      <h5>👥 ${totalMembers} 名社员在各社团的分布</h5>
      <div class="pop-grid">
        ${[...SITE.clubs].sort((a, b) => b.members - a.members).map(c => `
          <a target="_blank" rel="noopener" href="clubs.html#club-${c.id}" title="点击查看 ${c.name} 详情">
            <i style="background:${c.color}"></i>${c.name}
            <b class="pop-num">${c.members} 人</b>
          </a>`).join("")}
      </div>
      <p class="pop-tip">按人数排序 · 点击任一社团直达详情页</p>
    </div>`;

  /* ③ 年度活动 → 近期活动日程（取总日程前 6 条） */
  const actPop = `
    <div class="stat-pop">
      <h5>📅 年度 126 场活动 · 近期安排</h5>
      <div class="pop-grid pop-grid-list">
        ${SITE.schedule.slice(0, 6).map(r => `
          <a target="_blank" rel="noopener" href="activities.html#schedule" title="查看完整日程">
            <i style="background:#00d4ff"></i>
            <span class="pop-text">${r.date.replace(/\s/g, "")} · ${r.event}</span>
          </a>`).join("")}
      </div>
      <p class="pop-tip">点击进入「活动风采」查看全年总日程</p>
    </div>`;

  /* ④ 所获荣誉 → 荣誉列表 */
  const honorPop = `
    <div class="stat-pop">
      <h5>🏆 近三年主要荣誉（共 58 项）</h5>
      <div class="pop-grid pop-grid-list">
        ${SITE.honors.map(h => `
          <a target="_blank" rel="noopener" href="about.html#honors" title="查看完整荣誉墙">
            <i style="background:#ffb84d"></i>
            <span class="pop-text">${h.year} ${h.unit} · ${h.name}</span>
            <b class="pop-num">${h.level}</b>
          </a>`).join("")}
      </div>
      <p class="pop-tip">点击进入「关于社联」查看荣誉墙</p>
    </div>`;

  const POPS = { clubs: clubPop, members: memberPop, activities: actPop, honors: honorPop };

  grid.innerHTML = SITE.stats.map(s => {
    /* 社团成员总数由数据实时求和，避免写死数字与社团数据不一致 */
    const num = s.pop === "members" ? totalMembers : s.num;
    return `
    <div class="stat-item${s.pop ? " has-pop" : ""}" data-pop="${s.pop || ""}">
      <div class="stat-num"><span class="count" data-target="${num}">0</span><i>${s.suffix}</i></div>
      <div class="stat-label">${s.label}</div>
      ${POPS[s.pop] || ""}
    </div>`;
  }).join("");

  /* 交互：触屏设备无悬停——点击统计项切换弹层；弹层内链接正常跳转 */
  $$(".stat-item.has-pop", grid).forEach(item => {
    item.addEventListener("click", e => {
      if (e.target.closest(".stat-pop a")) return;   // 点击弹层内的条目不拦截
      /* 同一时间只展开一个弹层 */
      $$(".stat-item.pop-open", grid).forEach(o => { if (o !== item) o.classList.remove("pop-open"); });
      item.classList.toggle("pop-open");
    });
  });
  /* 点击页面其他区域时收起已展开的弹层 */
  document.addEventListener("click", e => {
    $$(".stat-item.pop-open", grid).forEach(item => {
      if (!item.contains(e.target)) item.classList.remove("pop-open");
    });
  });

  /* 数字滚动动画：统计带进入视口时，四个数字从 0 补间增长到目标值 */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);                 // 只播放一次
      $$(".count", grid).forEach(el => {
        const target = +el.dataset.target;
        const t0 = performance.now();
        const dur = 1600;                      // 动画时长 1.6s
        (function step(t) {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3); // 缓出曲线，结尾减速
          el.textContent = Math.round(target * eased).toLocaleString();
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  io.observe(grid);
})();

/* ---------- 4. 五大分类快捷入口（含各门派旗下社团名单） ---------- */
(function renderCategories() {
  const grid = $("#catGrid");
  if (!grid) return;
  grid.innerHTML = SITE.categories.map((c, i) => {
    /* 该分类下的社团名单 */
    const clubs = SITE.clubs.filter(k => k.cat === c.id);
    return `
    <a class="cat-card glass-card reveal" target="_blank" rel="noopener" data-delay="${i % 5 + 1}"
       href="clubs.html#cat-${c.id}" style="--cat-color:${c.color}">
      <span class="icon">${c.icon}</span>
      <h3><i>「</i>${c.name}<i>」</i></h3>
      <p class="cat-desc">${c.desc}</p>
      <div class="cat-clubs">
        ${clubs.map(k => `<span><i style="background:${k.color}"></i>${k.name}</span>`).join("")}
      </div>
      <span class="cat-count">旗下 ${clubs.length} 个社团 · 点击进入</span>
    </a>`;
  }).join("");
  observeReveals(grid);
})();

/* ---------- 5. 社团人气榜（按热度优先、人数破平局的 principals 排序） ---------- */
(function renderHotRank() {
  const box = $("#hotRank");
  if (!box) return;
  /* 真实排序：人气值优先，相同人气按社员规模 */
  const top5 = [...SITE.clubs].sort((a, b) => (b.hot - a.hot) || (b.members - a.members)).slice(0, 5);
  box.innerHTML = top5.map((c, i) => `
    <a class="rank-row glass-card reveal" target="_blank" rel="noopener" data-delay="${i + 1}" href="clubs.html#club-${c.id}">
      <span class="rank-no">${String(i + 1).padStart(2, "0")}</span>
      <img class="rank-cover" src="${c.cover}" alt="${c.name}封面" loading="lazy">
      <div class="rank-info">
        <h3>${c.name}</h3>
        <p>${c.slogan}</p>
        <div class="rank-bar"><i style="width:${c.hot / 5 * 100}%;background:linear-gradient(90deg,${c.color},transparent)"></i></div>
      </div>
      <div class="rank-meta">
        <b style="color:${c.color}">🔥 ${c.hot.toFixed(1)}</b>
        <span>👥 ${c.members} 人</span>
      </div>
      <span class="rank-go">详情 →</span>
    </a>`).join("");
  observeReveals(box);
})();

/* ---------- 6. 社团名片滚动带（无限横滚，悬停暂停，点击直达社团） ---------- */
(function renderCoverMarquee() {
  const track = $("#coverTrack");
  if (!track) return;
  /* 内容渲染两遍，CSS 位移一半实现无缝循环 */
  const card = c => `
    <a class="cover-card" target="_blank" rel="noopener" href="clubs.html#club-${c.id}" title="${c.name}">
      <img src="${c.cover}" alt="${c.name}封面" loading="lazy">
      <span class="cc-name">${c.name}</span>
    </a>`;
  const cards = SITE.clubs.map(card).join("");
  track.innerHTML = cards + cards;
})();

/* ---------- 7. 接下来去哪玩（从全年总日程取最近 4 场，紧凑日程条形态） ---------- */
(function renderNextUp() {
  const box = $("#nextUp");
  if (!box) return;
  box.innerHTML = SITE.schedule.slice(0, 4).map((r, i) => `
    <a class="nextup glass-card reveal" target="_blank" rel="noopener" data-delay="${i % 4 + 1}" href="activities.html#schedule">
      <div class="nu-date"><b>${r.date.replace(/\s/g, "")}</b><span>${r.week}</span></div>
      <div class="nu-body">
        <h3>${r.event}</h3>
        <p>📍 ${r.place} · 🏆 ${r.club}</p>
      </div>
      <span class="nu-time">${r.time}</span>
    </a>`).join("");
  observeReveals(box);
})();

/* ---------- 8. 精彩瞬间横滑带（无限横滚，点击进入图库） ---------- */
(function renderGalleryStrip() {
  const track = $("#galleryTrack");
  if (!track) return;
  const item = p => `
    <a class="g-strip-card" target="_blank" rel="noopener" href="gallery.html" title="${p.title}">
      <img src="${p.src}" alt="${p.title}" loading="lazy">
      <span class="gs-name">${p.title}</span>
    </a>`;
  const items = SITE.gallery.slice(0, 12).map(item).join("");
  track.innerHTML = items + items;
})();
