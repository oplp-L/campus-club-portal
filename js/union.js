/* ============================================================
   百团大战 · 学生社团联合会 —— 社联专区逻辑 (union.js)
   ------------------------------------------------------------
   功能：六大部门卡片渲染 / 部门下拉选项 / 干事报名表校验 /
        文件上传校验 / 字数统计 / 成功弹窗与编号
   依赖：data.js、main.js（$ / $$）
   ============================================================ */

/* ---------- 1. 六大部门数据与卡片渲染 ---------- */
const DEPTS = [
  { name: "办公室",     icon: "🗄", color: "#7c5cff", quota: 10,
    duty: "档案管理、会议纪要、值班安排与物资管理——社联的「大管家」。",
    fit: "细心稳重，会 Excel 基本操作" },
  { name: "活动策划部", icon: "🎪", color: "#ff5c8a", quota: 15,
    duty: "百团大战、文化节、迎新晚会的策划与执行——脑洞落地的部门。",
    fit: "点子多、执行力强、能扛事" },
  { name: "宣传部",     icon: "🖌", color: "#ffb84d", quota: 12,
    duty: "海报设计、推文撰写、视觉规范——全校活动都用的「颜值担当」。",
    fit: "会 PS/AI 或文笔好" },
  { name: "外联部",     icon: "🤝", color: "#00d4ff", quota: 10,
    duty: "拉赞助、谈合作、对接校友企业——最锻炼口才与胆量的部门。",
    fit: "沟通表达好，抗压能力强" },
  { name: "监察部",     icon: "⚖️", color: "#3df0c0", quota: 8,
    duty: "活动审批、财务监督、星级评定——守住公平与规范的「守门员」。",
    fit: "原则性强，做事严谨" },
  { name: "新媒体中心", icon: "📡", color: "#b18cff", quota: 15,
    duty: "直播技术、官网运维、数据统计——玩转新技术平台的「技术流」。",
    fit: "对剪辑/直播/建站有兴趣" }
];

(function renderDepts() {
  const grid = $("#deptGrid");
  if (!grid) return;
  grid.innerHTML = DEPTS.map((d, i) => `
    <a class="dept-card glass-card reveal" data-delay="${i % 3 + 1}" href="#unionForm" data-dept="${d.name}"
       style="--dc:${d.color}">
      <div class="dept-head">
        <span class="dept-icon">${d.icon}</span>
        <h3>${d.name}</h3>
        <span class="quota">招 ${d.quota} 人</span>
      </div>
      <p class="dept-duty">${d.duty}</p>
      <p class="dept-fit">🙋 我们想要这样的人：<b>${d.fit}</b></p>
      <span class="dept-go">选 TA 为意向部门 →</span>
    </a>`).join("");
  observeReveals(grid);

  /* 点击部门卡片：滚动到报名表并自动选中该部门 */
  $$(".dept-card", grid).forEach(card => {
    card.addEventListener("click", () => {
      const dept = card.dataset.dept;
      setTimeout(() => {
        const sel1 = $("#u-dept1");
        if (sel1) { sel1.value = dept; }
        $("#unionForm").scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    });
  });
})();

/* ---------- 2. 部门下拉选项渲染 ---------- */
(function initDeptSelect() {
  const sel1 = $("#u-dept1");
  const sel2 = $("#u-dept2");
  if (!sel1) return;
  DEPTS.forEach(d => {
    const text = `${d.icon} ${d.name}（招 ${d.quota} 人）`;
    const o1 = document.createElement("option");
    o1.value = d.name; o1.textContent = text;
    sel1.appendChild(o1);
    const o2 = document.createElement("option");
    o2.value = d.name; o2.textContent = text;
    sel2.appendChild(o2);
  });
})();

/* ---------- 3. 简历文件校验（pdf/jpg/png，≤ 5MB） ---------- */
(function initResume() {
  const input = $("#u-resume");
  const name = $("#uFileName");
  if (!input) return;
  input.addEventListener("change", () => {
    const file = input.files[0];
    $("#err-u-resume").textContent = "";
    if (!file) { name.textContent = "未选择任何文件"; return; }
    const okType = ["image/jpeg", "image/png", "application/pdf"].includes(file.type);
    if (!okType) { $("#err-u-resume").textContent = "仅支持 pdf / jpg / png 格式"; input.value = ""; return; }
    if (file.size > 5 * 1024 * 1024) { $("#err-u-resume").textContent = "文件大小不能超过 5MB"; input.value = ""; return; }
    name.textContent = `${file.name}（${(file.size / 1024).toFixed(0)} KB）`;
  });
})();

/* ---------- 4. 字数统计 ---------- */
(function initWordCount() {
  const area = $("#u-intro");
  const cnt = $("#uWordCount");
  if (!area) return;
  area.addEventListener("input", () => { cnt.textContent = area.value.length; });
})();

/* ---------- 5. 校验工具（与 join.js 同一套模式） ---------- */
function uShowErr(id, msg, inputSel) {
  $("#" + id).textContent = msg;
  if (inputSel) {
    const el = $(inputSel);
    el.classList.remove("error");
    void el.offsetWidth;
    el.classList.add("error");
  }
}
function uClearErr(id, inputSel) {
  $("#" + id).textContent = "";
  if (inputSel) $(inputSel).classList.remove("error");
}

/* 输入即清除错误 */
["u-stuId", "u-realName", "u-phone", "u-college", "u-grade",
 "u-dept1", "u-dept2", "u-hours", "u-intro"].forEach(id => {
  const sel = "#" + id;
  $(sel).addEventListener("input", () => uClearErr("err-" + id, sel));
  $(sel).addEventListener("change", () => uClearErr("err-" + id, sel));
});
["u-gender", "u-adjust"].forEach(name => {
  $$(`input[name="${name}"]`).forEach(r =>
    r.addEventListener("change", () => uClearErr("err-" + name)));
});
$$('input[name="u-skill"]').forEach(r =>
  r.addEventListener("change", () => uClearErr("err-u-skill")));

/* ---------- 6. 干事报名表提交校验 ---------- */
const uForm = $("#unionForm");
uForm.addEventListener("submit", e => {
  e.preventDefault();
  let pass = true;

  const stuId = $("#u-stuId").value.trim();
  if (!/^\d{8,12}$/.test(stuId)) { uShowErr("err-u-stuId", "学号必须为 8 - 12 位数字", "#u-stuId"); pass = false; }

  const realName = $("#u-realName").value.trim();
  if (realName.length < 2) { uShowErr("err-u-realName", "请输入不少于 2 个字的姓名", "#u-realName"); pass = false; }

  if (!uForm.querySelector('input[name="u-gender"]:checked')) { uShowErr("err-u-gender", "请选择性别"); pass = false; }

  if (!/^1[3-9]\d{9}$/.test($("#u-phone").value.trim())) { uShowErr("err-u-phone", "请输入正确的 11 位手机号", "#u-phone"); pass = false; }

  if (!$("#u-college").value) { uShowErr("err-u-college", "请选择所在学院", "#u-college"); pass = false; }
  if (!$("#u-grade").value) { uShowErr("err-u-grade", "请选择年级", "#u-grade"); pass = false; }

  if (!$("#u-dept1").value) { uShowErr("err-u-dept1", "请选择第一意向部门", "#u-dept1"); pass = false; }
  if ($("#u-dept2").value && $("#u-dept2").value === $("#u-dept1").value) {
    uShowErr("err-u-dept2", "第二意向不能与第一意向相同", "#u-dept2"); pass = false;
  }

  if (!uForm.querySelector('input[name="u-adjust"]:checked')) { uShowErr("err-u-adjust", "请选择是否服从调剂"); pass = false; }
  if (!$("#u-hours").value) { uShowErr("err-u-hours", "请选择每周可投入时间", "#u-hours"); pass = false; }

  const skills = [...uForm.querySelectorAll('input[name="u-skill"]:checked')];
  if (skills.length === 0) { uShowErr("err-u-skill", "请至少选择一个特长方向"); pass = false; }

  const intro = $("#u-intro").value.trim();
  if (intro.length < 10) { uShowErr("err-u-intro", "自我介绍不少于 10 个字", "#u-intro"); pass = false; }

  if (!$("#u-agree").checked) { uShowErr("err-u-agree", "请先勾选同意事项"); pass = false; }

  if (!pass) {
    const firstErr = $(".err:not(:empty)");
    if (firstErr) firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  /* 成功：编号 UA2026-XXXX；回显内容同样只用文本节点插入 */
  const no = "UA2026-" + randomCode();
  const dept2 = $("#u-dept2").value ? `；第二意向「${$("#u-dept2").value}」` : "";
  const uOkInfo = $("#uOkInfo");
  uOkInfo.replaceChildren();
  uOkInfo.append(`${realName} 同学（${stuId}）`);
  uOkInfo.append(document.createElement("br"));
  uOkInfo.append("第一意向「");
  const deptName = document.createElement("b");
  deptName.style.color = "var(--c-tech)";
  deptName.textContent = $("#u-dept1").value;
  uOkInfo.append(deptName, `」${dept2}`);

  const uOkNo = $("#uOkNo");
  uOkNo.replaceChildren("📋 报名编号：");
  const uNoB = document.createElement("b");
  uNoB.textContent = no;
  uOkNo.append(uNoB);
  $("#uOkModal").hidden = false;
  document.body.style.overflow = "hidden";
});

/* ---------- 7. 成功弹窗关闭（清零） ---------- */
$("#uOkClose").addEventListener("click", () => {
  $("#uOkModal").hidden = true;
  document.body.style.overflow = "";
  uForm.reset();
  $("#uWordCount").textContent = 0;
  $("#uFileName").textContent = "未选择任何文件";
  uForm.scrollIntoView({ behavior: "smooth", block: "start" });
});
$("#uOkModal").addEventListener("click", e => { if (e.target === $("#uOkModal")) $("#uOkClose").click(); });

/* ---------- 8. 重置 ---------- */
$("#uResetBtn").addEventListener("click", () => {
  setTimeout(() => {
    $$(".err").forEach(el => (el.textContent = ""));
    $$(".error").forEach(el => el.classList.remove("error"));
    $("#uWordCount").textContent = 0;
    $("#uFileName").textContent = "未选择任何文件";
  }, 0);
});
