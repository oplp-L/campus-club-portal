/* ============================================================
   百团大战 · 学生社团联合会 —— 关于社联页逻辑 (about.js)
   ------------------------------------------------------------
   功能：渲染社联人员卡片（隐私脱敏）
   依赖：data.js、main.js（$ / $$ / observeReveals）
   ============================================================ */

(function renderStaff() {
  const grid = $("#staffGrid");
  if (!grid) return;

  /* 横条列表形态（与首页社员风采的竖卡形成视觉差异） */
  grid.innerHTML = SITE.staff.map((s, i) => {
    const surname = s.name[0];
    /* 主席团与部门使用不同主题色 */
    const colors = ["#7c5cff", "#ff5c8a", "#00d4ff", "#ffb84d", "#3df0c0", "#b18cff"];
    const color = colors[i % colors.length];
    return `
    <div class="staff-row glass-card reveal" data-delay="${i % 3 + 1}" style="--sc:${color}">
      <div class="avatar">${surname}</div>
      <div class="sr-main">
        <h3>${s.name}</h3>
        <span class="role-chip">${s.role}</span>
      </div>
      <p class="duty">${s.duty}</p>
    </div>`;
  }).join("");

  observeReveals(grid);
})();
