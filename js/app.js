/* ============================================================
 * 主应用：导航 + 渲染（理论 / 项目 / 沙盒 / 导师）
 * ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

let editors = []; // 当前页面的 CodeMirror 实例，切换页面时销毁

function clearEditors() {
  editors.forEach(e => e && e.toTextArea && e.toTextArea());
  editors = [];
}

/* ---------------- 渲染：理论文章 ---------------- */
function renderTheory(theory) {
  const blocks = theory.blocks.map(b => blockToHtml(b)).join("");
  const ex = theory.exercises ? renderExercises(theory) : "";
  return `<div class="prose">${blocks}</div>${ex}`;
}

/* ---------------- 渲染：交互式练习 + 自动判分 ---------------- */
const EX_MAP = {}; // exId -> exercise 对象，供判分使用

function renderExercises(theory) {
  if (!theory.exercises || !theory.exercises.length) return "";
  const cards = theory.exercises.map((ex, i) => {
    const exId = `${theory.id}_ex${i}`;
    EX_MAP[exId] = ex;
    const hint = ex.hint ? `<button class="ex-hint-btn" data-hint="${exId}">💡 提示</button>` : "";
    return `
      <div class="exercise" id="excard_${exId}">
        <div class="ex-head">
          <span class="ex-no">练习 ${i + 1}</span>
          ${hint}
        </div>
        <p class="ex-q">${inlineCode(escapeHtml(ex.q))}</p>
        <div class="code-card">
          <div class="code-card-head">
            <span>补全代码</span><span class="spacer"></span>
            <button class="grade-btn" data-grade="${exId}">✓ 运行判分</button>
          </div>
          <textarea id="ex_${exId}" class="code-area">${escapeHtml(ex.stub)}</textarea>
          <div class="code-output empty" id="exout_${exId}"></div>
        </div>
      </div>`;
  }).join("");
  return `<div class="ex-section"><h2 class="ex-title">🧩 动手练一练</h2>${cards}</div>`;
}

async function gradeExercise(exId) {
  const ex = EX_MAP[exId];
  const ed = editors.find(e => e.getTextArea().id === "ex_" + exId);
  const out = $(`#exout_${exId}`);
  const btn = $(`[data-grade="${exId}"]`);
  if (!ex || !ed || !out) return;
  const code = ed.getValue();
  const calls = ex.tests.map(t => JSON.stringify(t.call));
  const expects = ex.tests.map(t => JSON.stringify(t.expect));
  const driver = `
_user = ${JSON.stringify(code)}
_ns = {}
exec(_user, _ns)
_calls = [${calls.join(", ")}]
_expects = [${expects.join(", ")}]
_lines = []
for _c, _e in zip(_calls, _expects):
    try:
        _v = eval(_c, _ns)
        _lines.append(("OK" if str(_v) == _e else "NO") + "|" + _c + "=" + str(_v))
    except Exception as _ex:
        _lines.append("NO|" + _c + "=ERROR: " + str(_ex))
print("__GRADE__" + "##".join(_lines))
`;
  btn.disabled = true;
  btn.textContent = "判分中…";
  out.className = "code-output";
  out.textContent = "";
  const res = await PyRunner.run(driver);
  const m = res.output.match(/__GRADE__(.*)/);
  if (!m) {
    out.textContent = res.output || "（无输出）";
    out.classList.toggle("err", !res.ok);
  } else {
    const results = m[1].split("##");
    let passed = 0;
    const details = results.map(r => {
      const ok = r.startsWith("OK");
      if (ok) passed++;
      return `${ok ? "✓" : "✗"} ${r.slice(3)}`;
    }).join("\n");
    const allOk = passed === results.length;
    out.classList.toggle("err", !allOk);
    out.textContent = `通过 ${passed}/${results.length}\n${details}`;
  }
  btn.disabled = false;
  btn.textContent = "✓ 重新判分";
}

function bindExercises() {
  $$("[data-grade]").forEach(btn => {
    btn.addEventListener("click", () => gradeExercise(btn.dataset.grade));
  });
  $$("[data-hint]").forEach(btn => {
    btn.addEventListener("click", () => {
      const ex = EX_MAP[btn.dataset.hint];
      if (ex && ex.hint) alert("提示：" + ex.hint);
    });
  });
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function blockToHtml(b) {
  switch (b.type) {
    case "h2": return `<h2>${escapeHtml(b.text)}</h2>`;
    case "h3": return `<h3>${escapeHtml(b.text)}</h3>`;
    case "p":  return `<p>${inlineCode(escapeHtml(b.text))}</p>`;
    case "list": return `<ul>${b.items.map(i => `<li>${inlineCode(escapeHtml(i))}</li>`).join("")}</ul>`;
    case "callout": return `<div class="callout">${inlineCode(escapeHtml(b.text)).replace(/\n/g, "<br>")}</div>`;
    case "code": return codeCardHtml(b);
    default: return "";
  }
}

// 把 `code` 形式的行内代码转成 <code class="inline">
function inlineCode(s) {
  return s.replace(/`([^`]+)`/g, '<code class="inline">$1</code>');
}

function codeCardHtml(b) {
  const id = "code_" + Math.random().toString(36).slice(2, 8);
  const note = b.note ? `<span class="note">⚠ ${escapeHtml(b.note)}</span>` : "";
  const actions = b.runnable
    ? `<button class="run-btn" data-run="${id}">▶ 运行</button>`
    : `<button class="copy-btn" data-copy="${id}">复制</button>`;
  return `
    <div class="code-card">
      <div class="code-card-head">
        <span>Python</span> ${note}
        <span class="spacer"></span>
        ${actions}
      </div>
      <textarea id="${id}" class="code-area">${escapeHtml(b.code)}</textarea>
      <div class="code-output empty" id="out_${id}"></div>
    </div>`;
}

/* ---------------- 渲染：项目 ---------------- */
function renderProject(p) {
  const steps = p.steps.map((s, i) => `<li>${inlineCode(escapeHtml(s))}</li>`).join("");
  const tags = p.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("");
  const diffText = { 1: "入门", 2: "进阶", 3: "挑战" }[p.difficulty] || "";
  return `
    <div class="project-card">
      <h2 style="margin-top:0">${escapeHtml(p.title)}</h2>
      <div class="project-meta">
        <span class="tag diff-${p.difficulty}">难度 ${p.difficulty} · ${diffText}</span>
        ${tags}
      </div>
      <p>${inlineCode(escapeHtml(p.desc))}</p>
      <h3>任务步骤</h3>
      <ol>${steps}</ol>
      <div class="code-card">
        <div class="code-card-head">
          <span>起始代码（可运行/修改）</span>
          <span class="spacer"></span>
          <button class="run-btn" data-run="starter_${p.id}">▶ 运行</button>
        </div>
        <textarea id="starter_${p.id}" class="code-area">${escapeHtml(p.starter)}</textarea>
        <div class="code-output empty" id="out_starter_${p.id}"></div>
      </div>
    </div>`;
}

/* ---------------- 渲染：沙盒 ---------------- */
function renderPlayground() {
  return `
    <div class="prose"><h1>代码沙盒</h1>
    <p>自由练习 Python。已预装 <code class="inline">numpy</code>，可直接运行。下方写代码，点运行看结果。</p></div>
    <div class="code-card">
      <div class="code-card-head"><span>main.py</span><span class="spacer"></span>
        <button class="run-btn" data-run="sandbox">▶ 运行</button>
        <button class="copy-btn" data-copy="sandbox">复制</button>
      </div>
      <textarea id="sandbox" class="code-area">import numpy as np

a = np.arange(1, 11)
print("1~10 的平方:", a**2)
print("求和:", a.sum())</textarea>
      <div class="code-output empty" id="out_sandbox"></div>
    </div>`;
}

/* ---------------- 渲染：导师 ---------------- */
function renderMentor() {
  return `
    <div class="chat">
      <div class="chat-log" id="chatLog">
        <div class="msg bot">你好，我是你的 AI 学习导师 🤖\n可以问我 Python 语法、LLM 概念、怎么调 API、机器学习 / PyTorch，或让我出练习题。\n（默认模拟导师；点左下角「⚙️ 导师设置」填 Key 可接真实模型）</div>
      </div>
      <div class="chat-input">
        <textarea id="chatText" placeholder="输入你的问题，回车发送（Shift+Enter 换行）"></textarea>
        <button id="chatSend">发送</button>
      </div>
    </div>`;
}

/* ---------------- 首页 ---------------- */
function renderHome() {
  const entries = [
    ...COURSE.theories.map(t => ({ ico: "📘", title: t.title, id: t.id, kind: "theory" })),
    ...COURSE.projects.map(p => ({ ico: "🛠", title: p.title, id: p.id, kind: "project" })),
    { ico: "🧪", title: "代码沙盒", id: "playground", kind: "view" },
    { ico: "💬", title: "AI 导师", id: "mentor", kind: "view" },
  ];
  return `
    <div class="hero">
      <h1>Python + AI 学习实验室</h1>
      <p>为「学过 C、略懂 Python、冲刺大模型实习」的你打造，基于上海交大《动手学大模型》教材：理论对照 + 浏览器内跑代码 + 每节配套交互式练习（写完即时判分）+ AI 导师 + 能写进简历的项目。</p>
    </div>
    <div class="cards">
      ${entries.map(e => `<div class="entry-card" data-go="${e.id}"><div class="ico">${e.ico}</div><h3>${escapeHtml(e.title)}</h3><p>点击开始</p></div>`).join("")}
    </div>`;
}

/* ---------------- 页面切换 ---------------- */
function show(viewId) {
  clearEditors();
  const content = $("#content");
  const title = $("#topbarTitle");
  let html = "";
  let t = "欢迎";

  if (viewId === "home") { html = renderHome(); t = "Python + AI 学习实验室"; }
  else if (viewId === "playground") { html = renderPlayground(); t = "代码沙盒"; }
  else if (viewId === "mentor") { html = renderMentor(); t = "AI 导师"; }
  else {
    const theory = COURSE.theories.find(x => x.id === viewId);
    if (theory) { html = renderTheory(theory); t = theory.title; }
    const proj = COURSE.projects.find(x => x.id === viewId);
    if (proj) { html = renderProject(proj); t = proj.title; }
  }

  content.innerHTML = `<div class="content-inner">${html}</div>`;
  title.textContent = t;
  content.scrollTop = 0;

  // 初始化所有代码编辑器
  $$(".code-area").forEach(ta => {
    const ed = CodeMirror.fromTextArea(ta, {
      mode: "python",
      theme: "material-darker",
      lineNumbers: true,
      indentUnit: 4,
    });
    ed.setSize("100%", "auto");
    editors.push(ed);
  });

  bindCodeActions();
  bindExercises();
  if (viewId === "mentor") bindMentor();

  // 高亮导航
  $$(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.view === viewId));
  $$(".entry-card").forEach(c => c.addEventListener("click", () => show(c.dataset.go)));
  $("#sidebar")?.classList.remove("open");
}

/* ---------------- 代码运行 / 复制 ---------------- */
function bindCodeActions() {
  $$("[data-run]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.run;
      const ed = editors.find(e => e.getTextArea().id === id);
      const out = $(`#out_${id}`);
      if (!ed || !out) return;
      const code = ed.getValue();
      btn.disabled = true;
      const old = btn.textContent;
      btn.textContent = "运行中…";
      out.className = "code-output";
      out.textContent = "";
      const res = await PyRunner.run(code);
      out.textContent = res.output || "（无输出）";
      out.classList.toggle("err", !res.ok);
      btn.disabled = false;
      btn.textContent = old;
    });
  });

  $$("[data-copy]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.copy;
      const ed = editors.find(e => e.getTextArea().id === id);
      if (ed) navigator.clipboard.writeText(ed.getValue());
      const old = btn.textContent;
      btn.textContent = "已复制";
      setTimeout(() => (btn.textContent = old), 1200);
    });
  });
}

/* ---------------- 导师交互 ---------------- */
function bindMentor() {
  const log = $("#chatLog");
  const input = $("#chatText");
  const send = $("#chatSend");
  const history = []; // 真实模型用

  function addMsg(role, text) {
    const div = document.createElement("div");
    div.className = "msg " + role;
    div.innerHTML = escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\n/g, "<br>");
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  async function sendMsg() {
    const text = input.value.trim();
    if (!text) return;
    addMsg("user", text);
    history.push({ role: "user", content: text });
    input.value = "";
    const reply = await Mentor.ask(text, history);
    addMsg("bot", reply);
    history.push({ role: "assistant", content: reply });
  }

  send.addEventListener("click", sendMsg);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMsg(); }
  });
}

/* ---------------- 侧边栏导航构建 ---------------- */
function buildNav() {
  $("#theoryNav").innerHTML = COURSE.theories
    .map(t => `<button class="nav-item" data-view="${t.id}">${escapeHtml(t.title)}</button>`).join("");
  $("#projectNav").innerHTML = COURSE.projects
    .map(p => `<button class="nav-item" data-view="${p.id}">${escapeHtml(p.title)}</button>`).join("");
  $$(".nav-item[data-view]").forEach(n => n.addEventListener("click", () => show(n.dataset.view)));
}

/* ---------------- 导师设置弹窗 ---------------- */
function bindSettings() {
  const modal = $("#settingsModal");
  const cfg = Mentor.getConfig();
  $("#cfgBaseUrl").value = cfg.baseUrl || "";
  $("#cfgApiKey").value = cfg.apiKey || "";
  $("#cfgModel").value = cfg.model || "";
  $("#cfgUseReal").checked = !!cfg.useReal;

  $("#settingsBtn").addEventListener("click", () => (modal.hidden = false));
  $("#closeSettings").addEventListener("click", () => (modal.hidden = true));
  modal.addEventListener("click", e => { if (e.target === modal) modal.hidden = true; });
  $("#saveSettings").addEventListener("click", () => {
    Mentor.saveConfig({
      baseUrl: $("#cfgBaseUrl").value.trim(),
      apiKey: $("#cfgApiKey").value.trim(),
      model: $("#cfgModel").value.trim(),
      useReal: $("#cfgUseReal").checked,
    });
    modal.hidden = true;
    alert("已保存。重启对话即可生效。");
  });
}

/* ---------------- 启动 ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  buildNav();
  bindSettings();
  $("#menuToggle").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

  // 顶部状态徽标
  const status = $("#pyStatus");
  PyRunner.load((state, text) => {
    status.textContent = text;
    status.className = "badge " + (state === "ready" ? "ready" : state === "error" ? "error" : "");
  }).catch(() => {});

  show("home");
});
