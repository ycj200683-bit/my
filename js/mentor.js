/* ============================================================
 * AI 导师助手
 * - 默认：内置“模拟导师”（关键词命中 + 兜底）
 * - 设置里填 Key 后：调用 OpenAI 兼容接口（真实模型答疑）
 * 配置存 localStorage，键名 llm-lab-mentor-cfg
 * ============================================================ */

window.Mentor = (function () {
  const STORAGE_KEY = "llm-lab-mentor-cfg";

  function getConfig() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }
  function saveConfig(cfg) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  }

  /* ---------- 模拟导师：关键词知识库 ---------- */
  const KB = [
    { keys: ["你好", "hi", "hello", "在吗"], ans: "你好！我是你的 AI 学习导师 👋\n可以问我：Python 语法、LLM 概念、怎么调 API、机器学习/PyTorch 入门，或者让我出题练手。" },
    { keys: ["python", "语法", "列表", "字典", "函数"], ans: "Python 相比 C 最大的不同：\n1) 动态类型，变量只是名字；\n2) 内置 list/dict/set 等容器；\n3) 函数是一等公民，可以当参数传。\n建议先看「Python 基础语法」模块，里面和 C 做了对照。" },
    { keys: ["llm", "大模型", "token", "transformer", "注意力"], ans: "LLM 核心三词：\n• Token：模型读写的“字”，中文约 1 字≈1~2 token。\n• Transformer：靠自注意力让每个词关联全句。\n• 推理：你把 prompt 喂给 API，它逐 token 生成。\n详见「AI / LLM 基础概念」模块。" },
    { keys: ["api", "openai", "调用", "key", "接口"], ans: "调大模型 API 的最小步骤：\n1) pip install openai\n2) client = OpenAI(api_key=..., base_url=...)\n3) client.chat.completions.create(model=..., messages=[...])\nmessages 里 role 用 system/user/assistant。看「调用大模型 API」模块。" },
    { keys: ["机器学习", "numpy", "回归", "梯度下降", "sklearn"], ans: "机器学习本质=从数据找规律。先用 NumPy 感受向量化，再手写一次梯度下降线性回归，就懂了“训练”。sklearn 能一行训练，但建议先理解原理。看「机器学习入门」。" },
    { keys: ["pytorch", "深度学习", "张量", "神经网络", "训练"], ans: "PyTorch 三件套：Tensor（GPU 版 NumPy）、autograd（自动求导）、nn.Module（搭网络）。\n训练三步走：前向算 loss → loss.backward() → optimizer.step()（每轮先 zero_grad）。看「深度学习与 PyTorch」。" },
    { keys: ["项目", "练手", "实践"], ans: "平台里有 4 个阶段项目：词频统计、问答机器人、手写线性回归、PyTorch 分类器，难度从 1 到 3 递增。在侧边栏「阶段项目」里。" },
    { keys: ["报错", "error", "bug", "出错"], ans: "把完整报错信息发我，并说明：哪段代码、期望什么结果。常见的 Python 坑：缩进不一致、可变默认参数、list 赋值其实是引用（用 .copy()）。" },
    { keys: ["计划", "路线", "怎么学", "学习路径"], ans: "给你的任务是路线：\n① Python 基础（对比 C）\n② AI/LLM 基础概念\n③ 调用大模型 API（边学边调）\n④ 机器学习入门（NumPy + 手写回归）\n⑤ PyTorch 深度学习\n每节都配可运行代码，跟着敲一遍效果最好。" },
    { keys: ["实习", "求职", "面试", "简历", "工作", "offer", "大三", "大厂", "岗位"], ans: "大模型实习准备路线（你大二升大三）：\n① 夯实 Python + 算法题（笔试必考）；\n② 重点吃透 Transformer / RAG / 微调(LoRA) / Agent；\n③ 做 3 个能写进简历的项目：RAG 问答、LoRA 微调、Function-Calling Agent（平台里都有）；\n④ 简历用 STAR + 量化写成果；\n⑤ 大三下（2027 春）海投。详见「大模型实习求职路线与面试准备」模块。" },
  ];

  function mockReply(text) {
    const t = text.toLowerCase();
    for (const item of KB) {
      if (item.keys.some(k => t.includes(k.toLowerCase()))) {
        return item.ans;
      }
    }
    return (
      "我是模拟导师（未接入真实模型）。你的问题我暂时没有精准答案 🤔\n" +
      "可以试试问：Python 语法、LLM/Token/Transformer、怎么调 API、机器学习入门、PyTorch、或者要一个练手项目。\n" +
      "想用真实大模型答疑，点左下角「⚙️ 导师设置」填入 API Key 即可。"
    );
  }

  /* ---------- 真实模型调用 ---------- */
  async function realReply(cfg, history) {
    const res = await fetch(`${cfg.baseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${cfg.apiKey}`,
      },
      body: JSON.stringify({
        model: cfg.model || "gpt-4o-mini",
        messages: [
          { role: "system", content: "你是一位耐心、专业的 Python + AI 学习导师，面向学过 C、略懂 Python 的学习者。讲解时多用代码示例和类比，语言简洁。" },
          ...history,
        ],
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`API 返回 ${res.status}：${detail.slice(0, 200)}`);
    }
    const data = await res.json();
    return data.choices?.[0]?.message?.content || "（模型返回为空）";
  }

  /* ---------- 统一入口 ---------- */
  async function ask(text, history) {
    const cfg = getConfig();
    if (cfg.useReal && cfg.apiKey && cfg.baseUrl) {
      try {
        return await realReply(cfg, history);
      } catch (e) {
        return "⚠️ 真实模型调用失败：" + e.message + "\n已回退到模拟导师。";
      }
    }
    // 模拟回复稍作延迟，体验更自然
    await new Promise(r => setTimeout(r, 350));
    return mockReply(text);
  }

  return { getConfig, saveConfig, ask, mockReply };
})();
