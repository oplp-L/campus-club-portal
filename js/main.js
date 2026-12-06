/* ============================================================
   百团大战 · 学生社团联合会 —— 全站公共脚本 (main.js)
   ------------------------------------------------------------
   功能：公共组件注入（导航栏 / 页脚模板，全站复用）/
        导航交互 / 滚动渐入动画 / 返回顶部 / 通用渲染函数
   说明：各页面专属逻辑见各自的 js 文件（如 index.js）
   ============================================================ */

/* ---------- 工具函数：简写选择器 ---------- */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* 生成 1000-9999 的随机编号：使用 Web Crypto，避免可预测的伪随机数 */
function randomCode() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return String(1000 + (buf[0] % 9000));
}

/* ============================================================
   1. 公共组件模板（导航栏 / 页脚）
   各页面只放置 <header id="navbar"> 与 <footer id="siteFooter">
   空占位符，由这里统一注入 —— 改一处，全站生效
   ============================================================ */
const NAV_TEMPLATE = `
  <a class="logo" href="index.html">
    <span class="badge-icon">🔥</span>
    <span>
      <span class="name">百团<em>大战</em></span>
      <span class="sub">学生社团联合会</span>
    </span>
  </a>
  <nav class="nav-links" id="navLinks">
    <a href="index.html">首页</a>
    <a href="clubs.html">社团大全</a>
    <a href="activities.html">活动风采</a>
    <a href="gallery.html">精彩瞬间</a>
    <a href="union.html">社联专区</a>
    <a href="about.html">关于社联</a>
    <a href="join.html" class="nav-cta">社团报名</a>
  </nav>
  <div class="nav-toggle" id="navToggle" title="菜单"><span></span><span></span><span></span></div>`;

const FOOTER_TEMPLATE = `
  <div class="container footer-grid">
    <div class="footer-col">
      <a class="logo" href="index.html">
        <span class="badge-icon">🔥</span>
        <span><span class="name">百团<em>大战</em></span><span class="sub">学生社团联合会</span></span>
      </a>
      <p>服务与管理全校学生社团的官方组织，让每一份热爱都有处安放。加入我们，让你的大学生活燃起来。</p>
    </div>
    <div class="footer-col">
      <h4><i>🗺</i>站点导航</h4>
      <ul>
        <li><a href="index.html">首页</a></li>
        <li><a href="clubs.html">社团大全</a></li>
        <li><a href="activities.html">活动风采</a></li>
        <li><a href="gallery.html">精彩瞬间</a></li>
        <li><a href="union.html">社联专区</a></li>
        <li><a href="about.html">关于社联</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4><i>🏷</i>社团分类</h4>
      <ul>
        <li><a href="clubs.html#cat-art">文化艺术</a></li>
        <li><a href="clubs.html#cat-tech">学术科技</a></li>
        <li><a href="clubs.html#cat-sport">体育竞技</a></li>
        <li><a href="clubs.html#cat-public">公益实践</a></li>
        <li><a href="clubs.html#cat-fun">兴趣社交</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4><i>📮</i>联系我们</h4>
      <ul>
        <li>📍 大学生活动中心 203 室</li>
        <li>🕐 周一至周五 14:00 - 21:00</li>
        <li>📮 slunion@example.com</li>
      </ul>
    </div>
  </div>
  <div class="footer-bar">
    © 2026 百团大战 · 学生社团联合会 | 用热爱，点亮校园 | 校园社团门户示例项目
  </div>`;

/* 统一注入公共组件 */
(function injectChrome() {
  const navbar = $("#navbar");
  const footer = $("#siteFooter");
  if (navbar) navbar.innerHTML = NAV_TEMPLATE;
  if (footer) footer.innerHTML = FOOTER_TEMPLATE;
})();

/* ---------- 2. 导航栏：滚动加深 + 当前页高亮 + 移动端菜单 ---------- */
(function initNavbar() {
  const navbar = $(".navbar");
  if (!navbar) return;
  const toggle = $(".nav-toggle");
  const links  = $(".nav-links");

  /* 页面下滑后导航栏加深并显示底部分割线 */
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  });

  /* 移动端：点击汉堡按钮展开 / 收起菜单 */
  if (toggle) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
    /* 点击菜单项后自动收起，避免遮挡内容 */
    $$("a", links).forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
  }

  /* 根据当前页面文件名，为对应导航链接加 .active 高亮
     兼容 GitHub Pages 的 /repo/ 与 /repo 两种根路径 */
  let page = location.pathname.split("/").pop();
  if (!page || !page.includes(".")) page = "index.html";
  $$(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === page) a.classList.add("active");
  });
})();

/* ---------- 3. 滚动渐入动画 ----------
   为所有 .reveal 元素设置监听：进入视口时添加 .in 类触发过渡 */
(function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);      /* 只播放一次 */
      }
    });
  }, { threshold: 0.12 });

  $$(".reveal").forEach(el => io.observe(el));
})();

/* ---------- 4. 渐入动画注册工具 ----------
   页面加载时 main.js 已为静态 .reveal 元素注册监听；
   后续由 JS 动态生成的卡片调用本函数补充注册 */
function observeReveals(root = document) {
  const io = new IntersectionObserver((entries, ob) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        ob.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal", root).forEach(el => {
    if (!el.classList.contains("in")) io.observe(el);
  });
}

/* ---------- 5. 返回顶部按钮 ---------- */
(function initBackTop() {
  const btn = document.createElement("button");
  btn.className = "back-top";
  btn.title = "返回顶部";
  btn.innerHTML = "↑";
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 600);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();

/* ---------- 6. 通用渲染：社团卡片 HTML ----------
   供社团大全页复用，保证卡片风格统一 */
function renderClubCard(club) {
  /* 根据 cat 找到所属分类 */
  const cat = SITE.categories.find(c => c.id === club.cat);
  return `
    <a class="club-card glass-card reveal" href="clubs.html#club-${club.id}">
      <div class="cover">
        <img src="${club.cover}" alt="${club.name}封面" loading="lazy">
        <span class="cat-chip" style="background:${cat.color}33;border-color:${cat.color};color:${cat.color}">${cat.icon} ${cat.name}</span>
      </div>
      <div class="info">
        <h3>${club.name}</h3>
        <p class="slogan">${club.slogan}</p>
        <div class="meta">
          <span>👥 ${club.members} 人</span>
          <span>🔥 ${club.hot.toFixed(1)}</span>
          <span class="go" style="color:${club.color}">加入 →</span>
        </div>
      </div>
    </a>`;
}
