/* ============================================================
   百团大战 · 学生社团联合会 —— 纳新报名页逻辑 (join.js)
   ------------------------------------------------------------
   功能：意向社团选项渲染 / 文件上传预览 / 字数统计 /
        表单前端校验（正则）/ 报名编号生成 / 成功弹窗
   依赖：data.js（SITE 数据）、main.js（$ / $$）
   ============================================================ */

/* ---------- 1. 意向社团下拉框：从 data.js 读取 17 个社团 ---------- */
(function initClubSelect() {
  const sel1 = $("#club");
  const sel2 = $("#club2");
  SITE.clubs.forEach(c => {
    const text = `${String(c.id).padStart(2, "0")} · ${c.name}（${c.members}人）`;
    const opt1 = document.createElement("option");
    opt1.value = c.name; opt1.textContent = text;
    sel1.appendChild(opt1);
    const opt2 = document.createElement("option");
    opt2.value = c.name; opt2.textContent = text;
    sel2.appendChild(opt2);
  });
})();

/* ---------- 2. 文件上传：显示文件名 + FileReader 本地预览 ---------- */
(function initFilePreview() {
  const input = $("#avatar");
  const name = $("#fileName");
  const preview = $("#filePreview");
  const err = $("#err-avatar");

  input.addEventListener("change", () => {
    const file = input.files[0];
    err.textContent = "";
    if (!file) { name.textContent = "未选择任何文件"; preview.hidden = true; return; }

    /* 校验类型与大小（jpg/png，≤ 5MB） */
    const okType = ["image/jpeg", "image/png"].includes(file.type);
    if (!okType) { err.textContent = "仅支持 jpg / png 格式图片"; input.value = ""; return; }
    if (file.size > 5 * 1024 * 1024) { err.textContent = "文件大小不能超过 5MB"; input.value = ""; return; }

    name.textContent = `${file.name}（${(file.size / 1024).toFixed(0)} KB）`;
    /* FileReader 读取本地图片，生成缩略图预览 */
    const reader = new FileReader();
    reader.onload = e => { preview.src = e.target.result; preview.hidden = false; };
    reader.readAsDataURL(file);
  });
})();

/* ---------- 3. 自我介绍：实时字数统计 ---------- */
(function initWordCount() {
  const area = $("#intro");
  const cnt = $("#wordCount");
  area.addEventListener("input", () => { cnt.textContent = area.value.length; });
})();

/* ---------- 4. 表单校验工具 ----------
   showErr：填写错误文字并给控件加红框抖动 */
function showErr(id, msg, inputSel) {
  $("#" + id).textContent = msg;
  if (inputSel) {
    const el = $(inputSel);
    el.classList.remove("error");
    void el.offsetWidth;            /* 触发重绘，保证抖动动画可重复播放 */
    el.classList.add("error");
  }
}
function clearErr(id, inputSel) {
  $("#" + id).textContent = "";
  if (inputSel) $(inputSel).classList.remove("error");
}

/* 输入时即时清除对应错误提示，体验更友好 */
["stuId", "realName", "pwd", "pwd2", "birth", "college", "grade",
 "phone", "qq", "wechat", "dorm", "club", "club2", "hours", "workurl", "intro"
].forEach(id => {
  const sel = "#" + id;
  $(sel).addEventListener("input", () => clearErr("err-" + id, sel));
  $(sel).addEventListener("change", () => clearErr("err-" + id, sel));
});
/* 单选组变化时清除组错误 */
["gender", "level", "adjust"].forEach(name => {
  $$(`input[name="${name}"]`).forEach(r =>
    r.addEventListener("change", () => clearErr("err-" + name)));
});
$$('input[name="interest"], input[name="channel"]').forEach(r =>
  r.addEventListener("change", () => clearErr("err-" + r.name)));

/* ---------- 5. 提交校验（核心） ---------- */
const form = $("#joinForm");
form.addEventListener("submit", e => {
  e.preventDefault();               // 阻止默认提交，先做前端校验

  let pass = true;                  // 是否全部通过

  /* ① 学号：8-12 位数字 */
  const stuId = $("#stuId").value.trim();
  if (!/^\d{8,12}$/.test(stuId)) { showErr("err-stuId", "学号必须为 8 - 12 位数字", "#stuId"); pass = false; }

  /* ② 姓名：非空且不少于 2 个字符 */
  const realName = $("#realName").value.trim();
  if (realName.length < 2) { showErr("err-realName", "请输入不少于 2 个字的姓名", "#realName"); pass = false; }

  /* ③ 密码：至少 6 位 */
  const pwd = $("#pwd").value;
  if (pwd.length < 6) { showErr("err-pwd", "密码长度不能少于 6 位", "#pwd"); pass = false; }

  /* ④ 确认密码：需与密码一致 */
  if ($("#pwd2").value !== pwd || !$("#pwd2").value) { showErr("err-pwd2", "两次输入的密码不一致", "#pwd2"); pass = false; }

  /* ⑤ 性别：必须选择一项 */
  const gender = form.querySelector('input[name="gender"]:checked');
  if (!gender) { showErr("err-gender", "请选择性别"); pass = false; }

  /* ⑥ 学院与年级 */
  if (!$("#college").value) { showErr("err-college", "请选择所在学院", "#college"); pass = false; }
  if (!$("#grade").value) { showErr("err-grade", "请选择年级", "#grade"); pass = false; }

  /* ⑦ 手机号：1 开头的 11 位数字 */
  const phone = $("#phone").value.trim();
  if (!/^1[3-9]\d{9}$/.test(phone)) { showErr("err-phone", "请输入正确的 11 位手机号（1 开头）", "#phone"); pass = false; }

  /* ⑧ QQ 号：5-12 位数字 */
  const qq = $("#qq").value.trim();
  if (!/^\d{5,12}$/.test(qq)) { showErr("err-qq", "QQ 号应为 5 - 12 位数字", "#qq"); pass = false; }

  /* ⑨ 第一意向社团 */
  if (!$("#club").value) { showErr("err-club", "请选择第一意向社团", "#club"); pass = false; }

  /* ⑩ 第二意向社团：不能与第一重复 */
  if ($("#club2").value && $("#club2").value === $("#club").value) {
    showErr("err-club2", "第二意向不能与第一意向相同", "#club2"); pass = false;
  }

  /* ⑪ 基础情况与服从调剂 */
  if (!form.querySelector('input[name="level"]:checked')) { showErr("err-level", "请选择相关基础情况"); pass = false; }
  if (!form.querySelector('input[name="adjust"]:checked')) { showErr("err-adjust", "请选择是否服从调剂"); pass = false; }

  /* ⑫ 每周可投入时间 */
  if (!$("#hours").value) { showErr("err-hours", "请选择每周可投入时间", "#hours"); pass = false; }

  /* ⑬ 兴趣方向：至少一项 */
  const interests = [...form.querySelectorAll('input[name="interest"]:checked')].map(i => i.value);
  if (interests.length === 0) { showErr("err-interest", "请至少选择一个感兴趣的方向"); pass = false; }

  /* ⑭ 作品链接：选填，但填了必须像网址 */
  const workurl = $("#workurl").value.trim();
  if (workurl && !/^https?:\/\/\S+\.\S+/.test(workurl)) {
    showErr("err-workurl", "链接需以 http(s):// 开头且格式正确", "#workurl"); pass = false;
  }

  /* ⑮ 自我介绍：10 - 300 字 */
  const intro = $("#intro").value.trim();
  if (intro.length < 10) { showErr("err-intro", "自我介绍不少于 10 个字，让大家认识你", "#intro"); pass = false; }

  /* ⑯ 条款勾选 */
  if (!$("#agree").checked) { showErr("err-agree", "请先阅读并同意纳新条款"); pass = false; }

  /* 未通过：滚动到第一个错误处，终止提交 */
  if (!pass) {
    const firstErr = $(".err:not(:empty)");
    if (firstErr) firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  /* 全部通过：生成报名编号，展示成功弹窗并回显关键信息
     回显内容全部用文本节点插入，避免姓名/学号等用户输入被当成 HTML 解析 */
  const no = "BT2026-" + randomCode();
  const club2 = $("#club2").value ? `；第二意向「${$("#club2").value}」` : "（未填第二意向）";
  const okInfo = $("#okInfo");
  okInfo.replaceChildren();
  okInfo.append(`${realName} 同学（${stuId}）`);
  okInfo.append(document.createElement("br"));
  okInfo.append("第一意向「");
  const clubName = document.createElement("b");
  clubName.style.color = "var(--c-tech)";
  clubName.textContent = $("#club").value;
  okInfo.append(clubName, `」${club2}`);

  const okNo = $("#okNo");
  okNo.replaceChildren("📋 报名编号：");
  const noB = document.createElement("b");
  noB.textContent = no;
  okNo.append(noB);
  $("#okModal").hidden = false;
  document.body.style.overflow = "hidden";
});

/* ---------- 6. 成功弹窗关闭（表单自动清零） ---------- */
$("#okClose").addEventListener("click", () => {
  $("#okModal").hidden = true;
  document.body.style.overflow = "";
  form.reset();                     // 关闭时清空全部内容
  $("#wordCount").textContent = 0;
  $("#fileName").textContent = "未选择任何文件";
  $("#filePreview").hidden = true;
  form.scrollIntoView({ behavior: "smooth", block: "start" });
});
$("#okModal").addEventListener("click", e => { if (e.target === $("#okModal")) $("#okClose").click(); });

/* ---------- 7. 重置按钮：清空并回到表单顶部 ---------- */
$("#resetBtn").addEventListener("click", () => {
  /* reset 事件延迟触发，此处用 setTimeout 在清空后再做界面处理 */
  setTimeout(() => {
    $$(".err").forEach(el => (el.textContent = ""));
    $$(".error").forEach(el => el.classList.remove("error"));
    $("#wordCount").textContent = 0;
    $("#fileName").textContent = "未选择任何文件";
    $("#filePreview").hidden = true;
  }, 0);
});
