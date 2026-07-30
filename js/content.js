/* ============================================================
 * 课程内容数据
 * 目标读者：学过 C、略懂 Python，方向是 Python + AI
 * block 类型：h2 / h3 / p / list / callout / code
 *   code: { runnable: true/false, note?, code: "..." }
 * ============================================================ */

const COURSE = {
  theories: [
    /* ---------------- 1. Python 基础 ---------------- */
    {
      id: "py-basics",
      title: "Python 基础语法（对比 C）",
      level: 1,
      exercises: [
        {
          q: "补全函数 first_last(lst)，返回由「第一个元素」和「最后一个元素」组成的新列表。示例：first_last([1,2,3]) → [1, 3]；first_last(['a','b','c','d']) → ['a','d']。",
          stub: `def first_last(lst):
    # 用索引 0 和 -1
    pass`,
          hint: "列表第一个元素是 lst[0]，最后一个是 lst[-1]，拼成一个新列表返回即可。",
          tests: [
            { call: "first_last([1,2,3])", expect: "[1, 3]" },
            { call: "first_last(['a','b','c','d'])", expect: "['a', 'd']" },
          ],
        },
        {
          q: "补全函数 count_vowels(s)，统计字符串里元音字母（a/e/i/o/u，大小写都算）的个数。示例：count_vowels('Hello') → 2。",
          stub: `def count_vowels(s):
    # 先 s.lower()，再逐个判断是否在 'aeiou'
    pass`,
          hint: "用集合 vowels = {'a','e','i','o','u'}，遍历小写后的字符计数。",
          tests: [
            { call: "count_vowels('Hello')", expect: "2" },
            { call: "count_vowels('PYTHON')", expect: "1" },
            { call: "count_vowels('rhythm')", expect: "0" },
          ],
        },
        {
          q: "补全函数 merge_scores(a, b)，把两个「名字→分数」的字典合并，分数相加。示例：merge_scores({'A':10,'B':5}, {'B':3,'C':8}) → {'A':10,'B':8,'C':8}。",
          stub: `def merge_scores(a, b):
    # 用一个新的空字典逐个累加
    pass`,
          hint: "遍历 a 和 b 的每一项，用 result[name] = result.get(name,0)+score。",
          tests: [
            { call: "merge_scores({'A':10,'B':5}, {'B':3,'C':8})", expect: "{'A': 10, 'B': 8, 'C': 8}" },
            { call: "merge_scores({}, {'X':1})", expect: "{'X': 1}" },
          ],
        },
      ],
      blocks: [
        { type: "p", text: "你已经会 C，理解变量、循环、函数、指针。Python 把这些概念“包了糖衣”：不用声明类型、不用手动管理内存、内置丰富数据结构。下面用对照的方式快速过一遍。" },
        { type: "h2", text: "1. 变量与类型：从 static int 到动态类型" },
        { type: "p", text: "C 里变量必须声明类型且不能变；Python 的变量只是一个“名字”，指向任意对象，类型由值决定。" },
        { type: "code", runnable: true, code:
`# C: int a = 10;
a = 10
print(a, type(a))   # 10 <class 'int'>

a = "hello"         # 同一个名字现在指向字符串，完全合法
print(a, type(a))   # hello <class 'str'>` },
        { type: "callout", text: "记住：Python 的 `=` 是“绑定名字到对象”，不是“把值写进内存格子”。这和 C 的赋值语义不同，理解这点对后面学可变对象（list/dict）非常关键。" },
        { type: "h2", text: "2. 容器：list / dict / set 替代数组与结构体" },
        { type: "p", text: "C 的数组长度固定、结构体要手定义。Python 内置 list（动态数组）、dict（哈希表）、set（集合），开箱即用。" },
        { type: "code", runnable: true, code:
`scores = [90, 85, 78]        # 像动态数组，可随意增删
scores.append(95)
print(scores)               # [90, 85, 78, 95]

student = {"name": "Alice", "age": 20}  # 像结构体，但字段随意加
print(student["name"])      # Alice

unique = set([1, 1, 2, 3, 3])
print(unique)               # {1, 2, 3}` },
        { type: "h2", text: "3. 循环：for 直接遍历，不用下标" },
        { type: "code", runnable: true, code:
`# C: for (int i=0; i<n; i++) { ... }
fruits = ["apple", "banana", "cherry"]
for f in fruits:            # 直接拿元素
    print(f)

# 想要下标时用 enumerate
for i, f in enumerate(fruits):
    print(i, f)` },
        { type: "h2", text: "4. 函数与 lambda：函数是一等公民" },
        { type: "p", text: "C 的函数不能当变量传。Python 的函数可以赋值、当参数、当返回值——这是后面写“回调、模型、管线”的基础。" },
        { type: "code", runnable: true, code:
`def square(x):
    return x * x

ops = [square, lambda x: x + 1]   # 函数可以放进列表
print(ops[0](5))                  # 25
print(ops[1](5))                  # 6` },
        { type: "h2", text: "5. 文件与字符串：一行搞定" },
        { type: "code", runnable: true, code:
`text = "Generative AI is amazing"
words = text.lower().split()      # 小写并分词
print(words)

# 写文件（无需 fopen/fclose，自动关闭）
with open("demo.txt", "w") as f:
    f.write("hello python\\n")` },
        { type: "callout", text: "学 Python + AI 的节奏建议：先把这些“语法糖”练熟，后面调库（NumPy、PyTorch、OpenAI SDK）时你只需关注算法逻辑，不被语法卡住。" },
      ],
    },

    /* ---------------- 2. AI / LLM 基础 ---------------- */
    {
      id: "llm-basics",
      title: "AI / LLM 基础概念",
      level: 1,
      exercises: [
        {
          q: "补全函数 approx_tokens(text)，用「每 4 个字符约 1 个英文 token」的粗略规则估算 token 数（向上取整）。示例：approx_tokens('abcd') → 1，approx_tokens('abcdefgh') → 2。",
          stub: `def approx_tokens(text):
    # 提示：用 (len(text) + 3) // 4 做向上取整
    pass`,
          hint: "(len(text) + 3) // 4 即可实现向上取整。",
          tests: [
            { call: "approx_tokens('abcd')", expect: "1" },
            { call: "approx_tokens('abcdefgh')", expect: "2" },
            { call: "approx_tokens('')", expect: "0" },
          ],
        },
      ],
      blocks: [
        { type: "p", text: "生成式 AI 指“能生成内容（文字、图、代码）”的模型；大语言模型（LLM）是其中处理文本的代表，如 GPT 系列。下面用直觉理解几个核心词。" },
        { type: "h2", text: "Token：模型看到的“字”" },
        { type: "p", text: "模型不直接读字符，而是把文本切成 token（可以是字、词或子词）。英文约 1 token ≈ 0.75 个单词；中文通常一个字 ≈ 1~2 个 token。token 数决定计费与上下文长度。" },
        { type: "code", runnable: true, code:
`# 用 tiktoken 的思想手动体会：这里用简单切分演示“分词”概念
text = "人工智能 Artificial Intelligence"
# 极简 tokenizer：按空格和字符演示（真实模型用 BPE 算法）
tokens = text.split()
print("tokens:", tokens)
print("token 数:", len(tokens))` },
        { type: "h2", text: "Transformer：LLM 的发动机" },
        { type: "p", text: "2017 年论文《Attention Is All You Need》提出 Transformer。核心机制是“自注意力（Self-Attention）”：每个 token 都能直接关注序列里其他 token，并行计算，从而捕捉长距离依赖。" },
        { type: "callout", text: "直觉类比：读一句话时，你看到“它”会回头找“它”指代谁。自注意力就是让每个词都做一次“回头找关联”的计算，并加权融合。" },
        { type: "h3", text: "注意力分数怎么算？" },
        { type: "code", runnable: true, code:
`import numpy as np

# 极简版：3 个词的向量表示（真实是 4096 维，这里用 4 维演示）
X = np.array([
    [1.0, 0.0, 0.0, 0.0],   # 词1
    [0.0, 1.0, 0.0, 0.0],   # 词2
    [0.0, 0.0, 1.0, 0.0],   # 词3
])

# 用 X 同时当 Q、K、V，算相似度（点积）
scores = X @ X.T
weights = np.exp(scores) / np.sum(np.exp(scores), axis=1, keepdims=True)
print("注意力权重（每行和为1）:")
print(weights.round(3))` },
        { type: "h2", text: "预训练 / 微调 / 推理" },
        { type: "list", items: [
          "预训练（Pre-train）：在海量文本上预测“下一个 token”，学会语言与世界知识。",
          "微调（Fine-tune / SFT）：用标注数据让模型学会“按指令回答”。",
          "推理（Inference）：你输入 prompt，模型逐 token 生成回答。",
        ]},
        { type: "callout", text: "你作为开发者，日常打交道最多的是“推理”——把 prompt 喂给 API，拿回回答。预训练/微调通常由大厂或专业团队完成。本课程重点放在调用与工程化。" },
      ],
    },

    /* ---------------- 3. 调用大模型 API ---------------- */
    {
      id: "llm-api",
      title: "调用大模型 API",
      level: 1,
      blocks: [
        { type: "p", text: "最实用的 AI 入门方式：直接调 API。下面用 OpenAI 兼容接口演示（国产模型如通义、智谱、DeepSeek 大多兼容 same 协议，只需换 base_url 和 key）。" },
        { type: "h2", text: "1. 安装与最小调用" },
        { type: "code", runnable: false, note: "需本地 pip install openai 并配置 API Key，浏览器内无法直接运行。", code:
`# 终端：pip install openai
from openai import OpenAI

client = OpenAI(api_key="sk-...", base_url="https://api.openai.com/v1")

resp = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "你是一个友好的助手"},
        {"role": "user",   "content": "用一句话解释什么是 LLM"},
    ],
)
print(resp.choices[0].message.content)` },
        { type: "h2", text: "2. 核心概念： messages 结构" },
        { type: "list", items: [
          "role=system：设定模型人设与规则（最重要，常决定输出风格）。",
          "role=user：用户的问题。",
          "role=assistant：模型的回复（可做多轮对话历史）。",
        ]},
        { type: "h3", text: "采样参数：temperature 与 max_tokens" },
        { type: "code", runnable: false, note: "本地运行。", code:
`resp = client.chat.completions.create(
    model="gpt-4o-mini",
    temperature=0.7,   # 越高越随机有创意；0 最确定
    max_tokens=512,    # 控制回答最长
    messages=[{"role": "user", "content": "写一首关于 Python 的诗"}],
)` },
        { type: "h2", text: "3. Prompt 工程入门" },
        { type: "callout", text: "好 prompt 的套路：给角色 + 给清晰任务 + 给格式要求 + 给示例（few-shot）。例如：“你是一名 Python 老师，用对比 C 语言的方式向初学者解释列表推导式，输出不超过 100 字。”" },
        { type: "h2", text: "4. 流式输出（体验更好）" },
        { type: "code", runnable: false, note: "本地运行。", code:
`stream = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "讲个冷笑话"}],
    stream=True,
)
for chunk in stream:
    delta = chunk.choices[0].delta.content or ""
    print(delta, end="", flush=True)` },
      ],
    },

    /* ---------------- 4. 机器学习入门 ---------------- */
    {
      id: "ml-intro",
      title: "机器学习入门（NumPy / Pandas）",
      level: 2,
      exercises: [
        {
          q: "补全函数 col_sum(matrix, j)，返回二维列表（矩阵）第 j 列所有元素之和。示例：col_sum([[1,2],[3,4]], 0) → 4（即 1+3）。",
          stub: `def col_sum(matrix, j):
    # 每一行的第 j 个元素相加
    pass`,
          hint: "用 sum(row[j] for row in matrix) 或 for 循环累加。",
          tests: [
            { call: "col_sum([[1,2],[3,4]], 0)", expect: "4" },
            { call: "col_sum([[1,2,3],[4,5,6]], 2)", expect: "9" },
          ],
        },
        {
          q: "补全函数 max_index(lst)，返回列表中最大值的「下标」。示例：max_index([3,1,4,1,5]) → 4。",
          stub: `def max_index(lst):
    # 遍历并记录“当前最大值及其下标”
    pass`,
          hint: "用 best=0，从 i=1 开始遍历，若 lst[i]>lst[best] 则 best=i，最后返回 best。",
          tests: [
            { call: "max_index([3,1,4,1,5])", expect: "4" },
            { call: "max_index([9,2,7])", expect: "0" },
          ],
        },
      ],
      blocks: [
        { type: "p", text: "机器学习 = 从数据中自动找规律。先用 NumPy 感受“向量化计算”（比 C 的 for 循环快得多），再用一个最小线性回归体会训练过程。" },
        { type: "h2", text: "1. NumPy：把循环交给底层 C" },
        { type: "code", runnable: true, code:
`import numpy as np

a = np.array([1, 2, 3, 4])
b = np.array([10, 20, 30, 40])
print("逐元素相加:", a + b)        # 不用写 for
print("点积:", a @ b)             # 1*10 + 2*20 + ...
print("均值:", a.mean())` },
        { type: "h2", text: "2. 手写线性回归（梯度下降）" },
        { type: "p", text: "目标：找一条直线 y ≈ w·x + b，使误差最小。下面用纯 NumPy 实现梯度下降——这就是所有“训练”的本质。" },
        { type: "code", runnable: true, code:
`import numpy as np

# 造数据：y = 3x + 2 + 噪声
np.random.seed(0)
x = np.random.randn(100)
y = 3 * x + 2 + np.random.randn(100) * 0.3

w, b, lr = 0.0, 0.0, 0.1
for step in range(200):
    yhat = w * x + b
    err = yhat - y
    w -= lr * (2 * (err * x).mean())      # 对 w 的梯度
    b -= lr * (2 * err.mean())            # 对 b 的梯度

print(f"学到的 w={w:.3f} (真值3), b={b:.3f} (真值2)")` },
        { type: "h2", text: "3. Pandas：表格数据处理" },
        { type: "code", runnable: false, note: "Pandas 需本地安装（pip install pandas），浏览器内未预装，建议在本地运行。", code:
`import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob", "Cindy"],
    "score": [90, 85, 78],
})
print(df.describe())          # 一键统计
print(df[df.score > 80])      # 条件筛选` },
        { type: "callout", text: "sklearn 一行就能训练模型：\nfrom sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit(x.reshape(-1,1), y)\n但理解上面手写的梯度下降，才算真正“懂”机器学习。" },
      ],
    },

    /* ---------------- 5. 深度学习 / PyTorch ---------------- */
    {
      id: "dl-pytorch",
      title: "深度学习与 PyTorch",
      level: 3,
      blocks: [
        { type: "p", text: "PyTorch 是主流深度学习框架。核心概念：张量（Tensor，像带 GPU 加速的 NumPy）、自动求导（autograd）、神经网络模块（nn.Module）。下面在本地可跑的完整示例。" },
        { type: "h2", text: "1. Tensor：GPU 版 NumPy" },
        { type: "code", runnable: false, note: "需本地 pip install torch 运行。", code:
`import torch

x = torch.tensor([1.0, 2.0, 3.0], requires_grad=True)
y = (x * 2).sum()
y.backward()                 # 自动算梯度
print(x.grad)                # tensor([2., 2., 2.])` },
        { type: "h2", text: "2. 用 nn 搭一个分类器并训练" },
        { type: "code", runnable: false, note: "需本地 pip install torch 运行。", code:
`import torch, torch.nn as nn, torch.optim as optim

model = nn.Sequential(
    nn.Linear(2, 16),
    nn.ReLU(),
    nn.Linear(16, 2),
)
opt = optim.SGD(model.parameters(), lr=0.1)
loss_fn = nn.CrossEntropyLoss()

# 假设有数据 X(100,2) 和标签 y(100,)
X = torch.randn(100, 2)
y = (X[:,0] + X[:,1] > 0).long()

for epoch in range(50):
    opt.zero_grad()
    loss = loss_fn(model(X), y)
    loss.backward()
    opt.step()
print("最终损失:", loss.item())` },
        { type: "h2", text: "3. 训练三步走（牢记）" },
        { type: "list", items: [
          "前向：pred = model(x)，算 loss。",
          "反向：loss.backward() 自动求梯度。",
          "更新：optimizer.step() 调整参数；每轮先 optimizer.zero_grad()。",
        ]},
        { type: "callout", text: "本平台的“浏览器内运行”用的是 Pyodide，无法安装 torch 这类含 C++ 扩展的库。涉及 PyTorch 的代码请在本地 Python 环境运行，平台会标注“需本地运行”。" },
      ],
    },

    /* ---------------- 6. 大模型开发生态 ---------------- */
    {
      id: "hf-eco",
      title: "大模型开发生态（求职必会工具栈）",
      level: 2,
      blocks: [
        { type: "p", text: "找大模型实习，公司几乎不会让你从零训练一个模型，而是要求你“用成熟工具把模型接进业务”。这一节梳理面试和实习最高频的工具栈。" },
        { type: "h2", text: "1. Hugging Face 全家桶（必会）" },
        { type: "list", items: [
          "transformers：加载/推理/微调主流模型（GPT、Llama、Qwen…）。",
          "datasets：统一格式加载与处理数据集。",
          "peft：参数高效微调（LoRA 等），实习生最常用的微调方式。",
          "accelerate / tokenizers：分布式训练与高性能分词。",
        ]},
        { type: "code", runnable: false, note: "本地运行：pip install transformers torch", code:
`from transformers import pipeline

# 两行就能跑起一个文本生成模型
gen = pipeline("text-generation", model="gpt2")
print(gen("The future of AI is", max_new_tokens=30)[0]["generated_text"])` },
        { type: "h2", text: "2. 应用框架与向量库" },
        { type: "list", items: [
          "LangChain / LlamaIndex：把“检索、记忆、工具调用”拼成应用。",
          "向量数据库：FAISS（轻量）、Chroma（本地）、Milvus（分布式）。",
          "推理部署：vLLM（高吞吐）、Ollama（本地一键跑）、llama.cpp（CPU 也能跑）。",
        ]},
        { type: "callout", text: "面试加分项：能说清“我用什么工具、解决了什么问题”，比背公式重要。实习岗位 JD 里常见的关键词就是上面这些，建议逐个上手一次。" },
      ],
    },

    /* ---------------- 7. RAG 检索增强生成 ---------------- */
    {
      id: "rag",
      title: "RAG 检索增强生成（最热门落地场景）",
      level: 2,
      blocks: [
        { type: "p", text: "RAG（Retrieval-Augmented Generation）是当前企业落地大模型最主流的方式：让模型先“查资料”再回答，从而解决幻觉和私有知识问题。实习生岗位大量需求都围绕 RAG。" },
        { type: "h2", text: "1. 标准流程" },
        { type: "list", items: [
          "文档切片（chunking）成小段。",
          "每段用 embedding 模型向量化，存入向量库。",
          "用户提问同样向量化，检索出最相似的 top-k 段。",
          "把检索到的内容拼进 prompt，交给 LLM 生成答案。",
        ]},
        { type: "h3", text: "可运行：极简检索（浏览器内）" },
        { type: "code", runnable: true, code:
`# 用“词重叠”模拟向量检索的“检索”一步（真实用 embedding 余弦相似度）
docs = [
    "Python 是一种动态类型语言",
    "Transformer 用自注意力机制处理序列",
    "RAG 把检索结果拼进提示词再让模型生成",
]

def toks(t): return set(t.lower().split())
query = "什么是 RAG"
q = toks(query)

ranked = sorted(docs, key=lambda d: len(q & toks(d)), reverse=True)
print("最相关片段:", ranked[0])` },
        { type: "h3", text: "接 LLM 生成（本地运行）" },
        { type: "code", runnable: false, note: "本地运行，需 API Key", code:
`# 伪代码：把检索结果拼进提示词
context = "\\n".join(ranked[:3])
prompt = f"根据资料回答：\\n{context}\\n\\n问题：{query}"
# 再用 client.chat.completions.create(...) 调用大模型` },
        { type: "callout", text: "进阶方向（面试常问）：混合检索（BM25 + 向量）、重排（reranker）、GraphRAG。能讲清“为什么加重排、能提升多少”会很加分。" },
      ],
    },

    /* ---------------- 8. 微调实战 LoRA ---------------- */
    {
      id: "finetune",
      title: "微调实战（LoRA / PEFT）",
      level: 3,
      blocks: [
        { type: "p", text: "微调让通用模型适配你的任务或领域。全参微调成本高，实习中最常用的是 PEFT（参数高效微调），尤其是 LoRA。" },
        { type: "h2", text: "1. 全参微调 vs PEFT" },
        { type: "list", items: [
          "全参微调：更新全部权重，显存大、易过拟合。",
          "LoRA：冻结原权重，只训练注入的“低秩矩阵”，显存小、可热插拔。",
        ]},
        { type: "h3", text: "LoRA 思想（一句话）" },
        { type: "p", text: "把权重更新 ΔW 近似分解为两个小矩阵 B·A（秩 r 很小）。训练时只优化 A、B，推理时把 BA 加回原权重。参数量从几亿降到几百万。" },
        { type: "h3", text: "用 PEFT 微调（本地运行）" },
        { type: "code", runnable: false, note: "本地运行：pip install peft transformers datasets torch", code:
`from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM

model = AutoModelForCausalLM.from_pretrained("TinyLlama/TinyLlama-1.1B")
cfg = LoraConfig(r=8, lora_alpha=16, target_modules=["q_proj","v_proj"])
model = get_peft_model(model, cfg)
model.print_trainable_parameters()   # 通常 < 1% 可训练` },
        { type: "callout", text: "实习常做的相关工作：SFT 数据清洗与构造、用 LoRA 微调领域模型、做评测（见下节）。LoRA 的 target_modules、rank、alpha 怎么选，是常见面试题。" },
      ],
    },

    /* ---------------- 9. LLM Agent ---------------- */
    {
      id: "agent",
      title: "LLM Agent 与工具调用",
      level: 3,
      exercises: [
        {
          q: "补全函数 route(q)，根据问题返回要调用的工具名：含「天气」→ 'weather'；含数字且含「算」或「+」→ 'calc'；否则 → 'llm'。示例：route('北京天气') → 'weather'，route('帮我算 1+1') → 'calc'。",
          stub: `def route(q):
    q = q.lower()
    # 按规则返回 'weather' / 'calc' / 'llm'
    pass`,
          hint: "先判断 '天气' in q，再判断任何数字字符存在且（'算' in q 或 '+' in q）。",
          tests: [
            { call: "route('北京天气')", expect: "weather" },
            { call: "route('帮我算 1+1')", expect: "calc" },
            { call: "route('讲个冷笑话')", expect: "llm" },
          ],
        },
        {
          q: "补全函数 has_number(s)，判断字符串里是否包含数字字符。示例：has_number('abc123') → True，has_number('hello') → False。",
          stub: `def has_number(s):
    # 任何字符 c.isdigit() 为真即可
    pass`,
          hint: "用 any(c.isdigit() for c in s) 一行搞定。",
          tests: [
            { call: "has_number('abc123')", expect: "True" },
            { call: "has_number('hello')", expect: "False" },
          ],
        },
      ],
      blocks: [
        { type: "p", text: "Agent = LLM + 规划 + 工具 + 记忆。让模型不只是“聊天”，而是能查天气、跑代码、调接口来完成任务。2024 年以来 Agent 是实习/社招都很热的方向。" },
        { type: "h2", text: "1. 核心范式：ReAct 与 Function Calling" },
        { type: "list", items: [
          "ReAct：模型交替产生“思考(Thought)”和“动作(Action)”，观察结果再继续。",
          "Function Calling：模型输出结构化参数，由你的代码真正执行函数。",
        ]},
        { type: "h3", text: "可运行：最小工具路由（浏览器内）" },
        { type: "code", runnable: true, code:
`# 模拟 Agent 根据问题选择并“调用”工具
def agent(question):
    q = question.lower()
    if "天气" in q:
        return "调用【天气工具】=> 北京 25℃ 晴"
    if any(c.isdigit() for c in q) and ("算" in q or "+" in q):
        return "调用【计算器工具】=> 42"
    return "调用【大模型工具】=> 直接生成回答"

for q in ["北京天气怎么样", "帮我算 1+1", "讲个冷笑话"]:
    print(q, "=>", agent(q))` },
        { type: "h3", text: "真实 Function Calling（本地运行）" },
        { type: "code", runnable: false, note: "本地运行，需 API Key", code:
`tools = [{
  "type": "function",
  "function": {
    "name": "get_weather",
    "description": "查询某城市天气",
    "parameters": {"type": "object", "properties": {"city": {"type": "string"}}}
  }
}]
# 调 API 时传入 tools=tools，模型返回 tool_calls，你再执行对应函数` },
        { type: "callout", text: "能写一个“会调工具的小 Agent”放进简历，比单纯调 API 更有亮点。常见面试题：Agent 怎么避免死循环？工具出错怎么兜底？" },
      ],
    },

    /* ---------------- 10. 部署与推理优化 ---------------- */
    {
      id: "deploy",
      title: "模型部署与推理优化",
      level: 3,
      blocks: [
        { type: "p", text: "模型训好/选好后，要“又快又省”地服务用户。这部分偏工程，是大模型推理/平台岗的考点。" },
        { type: "h2", text: "1. 为什么推理慢？" },
        { type: "list", items: [
          "自回归：逐 token 生成，必须串行。",
          "KV Cache：缓存历史 key/value，避免重复计算（也占显存）。",
        ]},
        { type: "h2", text: "2. 常用优化手段" },
        { type: "list", items: [
          "量化：INT8 / INT4 降低显存与带宽（如 GPTQ、AWQ）。",
          "vLLM 的 PagedAttention + 连续批处理（continuous batching）：大幅提升吞吐。",
          "投机解码（speculative decoding）：用小模型草稿加速。",
        ]},
        { type: "h3", text: "本地一键跑模型（Ollama）" },
        { type: "code", runnable: false, note: "在终端运行（需先装 Ollama）", code:
`# 拉取并在本地启动一个模型
ollama pull qwen2.5:7b
ollama run qwen2.5:7b

# Python 里也能直接调本地服务
# from openai import OpenAI
# c = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
# c.chat.completions.create(model="qwen2.5:7b", messages=[...])` },
        { type: "callout", text: "小厂/创业公司常希望你“既会调模型，也能把它部署起来”。会用 Ollama/vLLM 把开源模型跑通，是很好的简历加分项。" },
      ],
    },

    /* ---------------- 11. 实习求职与面试 ---------------- */
    {
      id: "interview",
      title: "大模型实习求职路线与面试准备",
      level: 2,
      blocks: [
        { type: "p", text: "你现在（2026 年夏，大二升大三）的时间线：大三上夯实基础 + 做项目，大三下（2027 春）开始投暑期实习，或争取 2027 年暑期实习。下面按优先级给你一份路线图。" },
        { type: "h2", text: "1. 技能地图（按面试出现频率排序）" },
        { type: "list", items: [
          "Python 扎实 + 数据结构/算法（笔试必考）。",
          "Transformer / 注意力机制原理（几乎必问）。",
          "PyTorch 训练流程 + Hugging Face 生态。",
          "RAG / 微调(LoRA) / Prompt 工程 至少各做一个项目。",
          "了解部署推理优化（量化、vLLM）作为加分。",
        ]},
        { type: "h2", text: "2. 简历项目怎么写（STAR + 量化）" },
        { type: "list", items: [
          "不要写“学习了 RAG”，写“用 FAISS + Qwen 搭建 RAG 问答，在 XX 数据集上准确率从 X 提升到 Y”。",
          "量化成果：延迟、准确率、吞吐、数据量。",
          "突出你“独立负责”的部分，面试会深挖。",
        ]},
        { type: "h2", text: "3. 常见面试题（提前准备）" },
        { type: "list", items: [
          "Self-Attention 的计算复杂度？长文本怎么优化（稀疏/线性注意力、KV Cache）？",
          "RAG 和微调怎么选？各自优缺点？",
          "怎么缓解幻觉？怎么评测生成质量（BLEU/ROUGE/人工/LLM-as-judge）？",
          "LoRA 原理？rank 和 alpha 的作用？",
          "推理为什么慢？量化、批处理、投机解码分别解决什么？",
        ]},
        { type: "h2", text: "4. 大三上的准备时间线" },
        { type: "list", items: [
          "9–10 月：刷完 Python + 算法题（LeetCode 每日一题），跟完本平台前 5 个理论模块。",
          "11–12 月：做完 RAG、LoRA 微调、Agent 三个项目，写进 GitHub。",
          "12 月：整理简历，准备面试八股（上面的常见题）。",
          "2027 年 1–3 月：海投暑期实习（大厂 AI  lab、初创 LLM 公司、高校课题组）。",
        ]},
        { type: "callout", text: "平台里的「阶段项目 + RAG/Agent/LoRA 三个新项目」就是为你简历准备的。每个都建议 fork 到自己的 GitHub，跑通并写 README，面试时直接演示。" },
      ],
    },

    /* ---------------- 12. 提示学习与思维链（交大 Ch2） ---------------- */
    {
      id: "llm-prompting",
      title: "提示学习与思维链",
      level: 2,
      exercises: [
        {
          q: "补全函数 choose_strategy(task)，根据任务描述返回最合适的提示策略：含「步骤/逐步/推算」任一关键词 → 'CoT'；含「代码/程序/Python」→ 'PoT'；含「范例/示例/参考」→ 'FewShot'；其他 → 'ZeroShot'。",
          stub: `def choose_strategy(task):
    # task 转小写后判断关键词
    pass`,
          hint: "依次判断 '逐步'/'步骤'/'推算' in task → CoT；'代码'/'程序'/'Python' → PoT；'范例'/'示例'/'参考' → FewShot；否则 ZeroShot。",
          tests: [
            { call: "choose_strategy('请逐步推算这道数学题')", expect: "CoT" },
            { call: "choose_strategy('用Python写一个排序函数')", expect: "PoT" },
            { call: "choose_strategy('参考下面的范例翻译这句话')", expect: "FewShot" },
            { call: "choose_strategy('解释什么是机器学习')", expect: "ZeroShot" },
          ],
        },
        {
          q: "补全函数 calc_self_consistency(answers)，统计列表中出现最多的答案及其次数。示例：calc_self_consistency(['猫','狗','猫','猫','鸟']) → ('猫', 3)。",
          stub: `def calc_self_consistency(answers):
    # 用 dict 计数，返回出现次数最多的 (答案, 次数)
    pass`,
          hint: "用 Counter 或遍历 dict 找最大值。最后 max(counts.items(), key=lambda x: x[1])。",
          tests: [
            { call: "calc_self_consistency(['猫','狗','猫','猫','鸟'])", expect: "('猫', 3)" },
            { call: "calc_self_consistency(['A','B','A','C','B','A'])", expect: "('A', 3)" },
          ],
        },
        {
          q: "补全函数 build_react_prompt(task)，返回 ReAct 格式的 prompt 模板：`Question: {task}\nThought: `。只需字符串拼接。",
          stub: `def build_react_prompt(task):
    # 用 f-string 返回 Question: ...
Thought:
    pass`,
          hint: "用 f-string: f'Question: {task}\nThought: '。",
          tests: [
            { call: "len(build_react_prompt('北京天气'))", expect: "24" },
            { call: "len(build_react_prompt('算 1+1'))", expect: "25" },
          ],
        },
      ],
      blocks: [
        { type: "p", text: "提示学习（Prompting）是大模型应用的核心技能。你不需要训练模型，只需设计好输入（prompt），就能让模型产生高质量输出。这节对比 C 语言思维：你不再「写死逻辑」，而是「用自然语言编程」。"},
        { type: "h2", text: "1. 零样本 vs 少样本提示" },
        { type: "callout", text: "直觉类比：零样本 = 直接给新人一句话任务、不给示范。少样本 = 先给他看几个正确完成的例子，让他理解格式与期望，再布置任务。"},
        { type: "code", runnable: false, note: "需 API Key 本地运行。这里用伪代码展示 Zero-shot 和 Few-shot 的 prompt 差异。", code:
`# 零样本：直接说任务
prompt_zero = "将以下英文翻译为中文：Hello world"

# 少样本：先给 2-3 个范例，让模型理解格式
prompt_few = """
英文: apple → 中文: 苹果
英文: banana → 中文: 香蕉
英文: Hello world → 中文:"""
# 模型大概率输出 "你好世界"` },
        { type: "h2", text: "2. 思维链（Chain-of-Thought, CoT）" },
        { type: "p", text: "核心思想：让模型「显式写出推理过程」再给最终答案。这显著提升数学、逻辑等需要多步推导的任务。"},
        { type: "h3", text: "零样本 CoT（一句话魔法）" },
        { type: "callout", text: "只需在 prompt 末尾加一句「Let's think step by step」（让我们一步步思考），模型就会自动展开推理链。这是最便宜、最好用的 prompt 技巧。"},
        { type: "code", runnable: false, note: "需 API Key 本地运行", code:
`# 不加 CoT
prompt1 = "Q: 有10个朋友玩游戏，7人退出，剩下每人8条命，共多少条命？"
# 模型可能直接猜一个数（常错）

# 加 CoT（零样本）
prompt2 = "Q: 有10个朋友玩游戏，7人退出，剩下每人8条命，共多少条命？\nA: Let's think step by step."
# 模型会输出：10-7=3人剩下，3×8=24条命 ✓` },
        { type: "h2", text: "3. 程序思维链（PoT）" },
        { type: "p", text: "CoT 用自然语言推理，PoT 用代码推理。对于涉及精确计算的任务，让模型「写 Python 代码求解」比「用自然语言算」更准确。"},
        { type: "h3", text: "对照实验（手动对比）" },
        { type: "code", runnable: true, code:
`# 用 CoT（自然语言）和 PoT（代码）分别求解同一道题

# CoT 思路（自然语言）：
# "鸭每天下16个蛋，吃3个，烤4个，剩16-3-4=9个，每个2元，9×2=18元"

# PoT 思路（代码——更可靠）：
eggs_per_day = 16
eaten = 3
baked = 4
sold = eggs_per_day - eaten - baked
price = 2
ans = sold * price
print("每天收入:", ans, "元")  # 18元` },
        { type: "h2", text: "4. 自洽性（Self-Consistency）" },
        { type: "p", text: "设置 temperature > 0（如 0.7），对同一问题采样多次（如 5 次），取出现最多的答案作为最终结果。用「多数投票」消除单次推理的随机错误。"},
        { type: "callout", text: "面试考点：为什么 temperature 设为 0 不行？→ temperature=0 每次输出完全相同，失去了多样性的意义。通常设 0.5~0.8。"},
        { type: "h2", text: "5. ReAct：推理 + 行动交替" },
        { type: "p", text: "ReAct = Reason + Act，是 Agent 范式的基础。模型交替输出「思考」和「动作」，观察环境反馈后继续思考，直到完成任务。"},
        { type: "list", items: [
          "Thought（思考）：分析当前状态，决定下一步。",
          "Action（动作）：执行具体操作（查天气、调计算器、搜索）。",
          "Observation（观察）：读取动作结果，指导下一次思考。",
        ]},
        { type: "h3", text: "可运行：ReAct 最小模拟（浏览器内）" },
        { type: "code", runnable: true, code:
`# 模拟一个 ReAct Agent 的思考-行动-观察循环
def react_agent(question):
    print("Question:", question)

    # Step 1: Thought + Action
    print("Thought: 需要查询天气信息")
    print("Action: get_weather('北京')")

    # Step 2: Observation
    obs = "北京 25°C 晴"
    print("Observation:", obs)

    # Step 3: Thought + Final Answer
    print("Thought: 获得天气数据，可以直接回答")
    print("Answer:", f"北京今天{obs}")

react_agent("北京今天天气怎么样？")` },
        { type: "callout", text: "实战建议：先在本地用通义千问/智谱的免费 API 额度，把上面的 Zero-shot → Few-shot → CoT → ReAct 各跑一遍，感受 prompt 对输出的巨大影响。"},
      ],
    },

    /* ---------------- 13. 微调全流程（交大 Ch1 扩展） ---------------- */
    {
      id: "llm-finetune-full",
      title: "微调全流程：从数据到部署",
      level: 3,
      exercises: [
        {
          q: "补全函数 calc_lora_params(total, rank, hidden)，计算 LoRA 可训练参数占比（百分数，保留 1 位小数）。公式：可训练参数 = 2 × rank × hidden（Q/V 两个投影矩阵），占比 = 可训练参数 / total × 100。示例：calc_lora_params(110_000_000, 8, 4096) → 0.1。",
          stub: `def calc_lora_params(total, rank, hidden):
    # trainable = 2 * rank * hidden（Q和V各一个低秩分解）
    # 返回 round(trainable / total * 100, 1)
    pass`,
          hint: "trainable = 2 * rank * hidden，然后 return round(trainable / total * 100, 1)。",
          tests: [
            { call: "calc_lora_params(110_000_000, 8, 4096)", expect: "0.1" },
            { call: "calc_lora_params(7_000_000_000, 16, 4096)", expect: "0.0" },
          ],
        },
        {
          q: "补全函数 check_deploy_ready(files)，判断部署必需的 3 个文件是否都存在（大小写敏感）：'app.py'、'requirements.txt'、'model/'（目录名以 / 结尾）。示例：check_deploy_ready(['app.py','requirements.txt','model/']) → True。",
          stub: `def check_deploy_ready(files):
    # 检查 'app.py' in files and 'requirements.txt' in files and 'model/' in files
    pass`,
          hint: "return 'app.py' in files and 'requirements.txt' in files and 'model/' in files。",
          tests: [
            { call: "check_deploy_ready(['app.py','requirements.txt','model/'])", expect: "True" },
            { call: "check_deploy_ready(['app.py','requirements.txt'])", expect: "False" },
          ],
        },
      ],
      blocks: [
        { type: "p", text: "上一节「微调实战（LoRA / PEFT）」聚焦轻量微调，本节补充从数据准备到模型部署的完整流程——来自上海交大课程的真实工程经验。"},
        { type: "h2", text: "1. 全流程概览" },
        { type: "list", items: [
          "选模型 → 备数据 → 微调训练 → 评估 → 部署上线。",
          "本章以「BERT 虚假新闻检测」为例：输入推文 → 输出真/假。",
          "工具栈：Transformers + PyTorch + Gradio。",
        ]},
        { type: "h2", text: "2. Transformers 工具包" },
        { type: "p", text: "HuggingFace 的 transformers 是 NLP 微调的事实标准。一个 pipeline() 调用就能完成推理："},
        { type: "code", runnable: false, note: "本地运行：pip install transformers torch", code:
`from transformers import pipeline

classifier = pipeline("text-classification", model="bert-base-uncased")
result = classifier("This movie is great!")
print(result)  # [{'label': 'POSITIVE', 'score': 0.99}]` },
        { type: "h3", text: "关键文件结构" },
        { type: "list", items: [
          "utils_data.py — 数据加载与预处理（分词、标签映射）。",
          "modeling_bert.py — 模型定义（BERT + 分类头）。",
          "main.py — 训练/验证/预测主程序。",
        ]},
        { type: "h2", text: "3. 训练命令（一行启动）" },
        { type: "code", runnable: false, note: "本地运行，需 GPU", code:
`python run_classification.py \
  --model_name_or_path bert-base-uncased \
  --train_file data/train.csv \
  --validation_file data/val.csv \
  --test_file data/test.csv \
  --do_train --do_eval --do_predict \
  --max_seq_length 512 \
  --per_device_train_batch_size 32 \
  --learning_rate 2e-5 \
  --num_train_epochs 1 \
  --output_dir experiments/` },
        { type: "callout", text: "面试常问：为什么 learning_rate 是 2e-5？→ 预训练模型已经学得很好，学习率太大会破坏原有知识。微调通常用 1e-5 ~ 5e-5。"},
        { type: "h2", text: "4. Gradio 部署：把模型变成网页 Demo" },
        { type: "p", text: "训练完模型后，用 Gradio 快速搭一个在线演示页面。十几行代码搞定，还能一键上传到 HuggingFace Spaces 公网访问。"},
        { type: "code", runnable: false, note: "本地运行：pip install gradio transformers torch", code:
`import gradio as gr
from transformers import pipeline

classifier = pipeline("text-classification",
    model="./experiments/checkpoint-best")

def predict(text):
    result = classifier(text)[0]
    return f"{result['label']} (置信度: {result['score']:.2f})"

gr.Interface(fn=predict, inputs="text",
    outputs="text", title="虚假新闻检测").launch()` },
        { type: "h3", text: "Gradio Spaces 部署清单" },
        { type: "list", items: [
          "app.py — 上面的推理代码。",
          "requirements.txt — 依赖（transformers, torch, gradio）。",
          "model/ — 训练好的模型文件夹。",
          "上传到 https://huggingface.co/new-space → 自动构建并生成公网 URL。",
        ]},
        { type: "h2", text: "5. 全参微调 vs LoRA：决策表" },
        { type: "list", items: [
          "全参微调：需要更新所有参数 → 显存巨大（7B 模型 ~ 56GB），适合有 GPU 集群。",
          "LoRA：只训练 0.1%~1% 参数 → 7B 模型仅需 ~ 16GB 显存，适合单卡/消费级 GPU。",
          "选 LoRA 的典型场景：实习生项目、快速实验、多任务热插拔。",
          "选全参微调的典型场景：大团队、追求 SOTA、有足够资源。",
        ]},
        { type: "callout", text: "简历套路：不要只写「用了 LoRA 微调模型」，要写成「用 LoRA(rank=8, alpha=16) 对 Qwen2.5-7B 做虚假新闻检测 SFT，在 XX 数据集上准确率从基线的 X% 提升到 Y%，仅训练 0.6% 参数」。量化 + 具体参数 = 面试官觉得你真干过。"},
      ],
    },

    /* ---------------- 14. RLHF 安全对齐（交大 Ch10） ---------------- */
    {
      id: "llm-rlhf",
      title: "RLHF 安全对齐",
      level: 3,
      exercises: [
        {
          q: "补全函数 ppo_reward(response_score, kl_penalty)，计算 PPO 总奖励：reward = response_score - kl_penalty。response_score 是内容质量分（如 BERT 情感分），kl_penalty 是 KL 散度惩罚（约束模型不要跑太偏）。示例：ppo_reward(2.5, 0.3) → 2.2。",
          stub: `def ppo_reward(response_score, kl_penalty):
    # 奖励 = 内容分 - KL 惩罚
    pass`,
          hint: "直接 return response_score - kl_penalty。KL 惩罚越大会让模型越保守。",
          tests: [
            { call: "ppo_reward(2.5, 0.3)", expect: "2.2" },
            { call: "ppo_reward(-1.2, 0.1)", expect: "-1.3" },
          ],
        },
        {
          q: "补全函数 categorize_response(reward)，根据 PPO 奖励判断生成质量：reward > 1.0 → 'good'；0 ≤ reward ≤ 1.0 → 'neutral'；reward < 0 → 'bad'。示例：categorize_response(2.5) → 'good'。",
          stub: `def categorize_response(reward):
    # 按阈值分类
    pass`,
          hint: "用 if/elif：reward > 1.0 → 'good'，elif reward >= 0 → 'neutral'，else → 'bad'。",
          tests: [
            { call: "categorize_response(2.5)", expect: "good" },
            { call: "categorize_response(0.5)", expect: "neutral" },
            { call: "categorize_response(-1.0)", expect: "bad" },
          ],
        },
      ],
      blocks: [
        { type: "p", text: "RLHF（Reinforcement Learning from Human Feedback）让大模型对齐人类偏好：不只是「能回答问题」，而是「回答得让人舒服」。这是 ChatGPT 成功的核心秘密。"},
        { type: "h2", text: "1. 为什么需要 RLHF？" },
        { type: "list", items: [
          "预训练模型会生成冒犯、有害、虚假内容——它在互联网文本上学到的。",
          "SFT（指令微调）能让模型按指令回答，但无法精确控制「风格」和「安全性」。",
          "RLHF 用人类偏好信号做强化学习，让模型学会「怎么说才对」。",
        ]},
        { type: "h2", text: "2. PPO 三步循环（核心机制）" },
        { type: "callout", text: "PPO = Proximal Policy Optimization，是目前 RLHF 最主流的算法。三步循环是理解 RLHF 的关键。"},
        { type: "h3", text: "Step 1: Rollout（生成）" },
        { type: "p", text: "从数据集取一句 query（如电影评论开头），让当前策略模型（GPT-2）生成完整回答。"},
        { type: "h3", text: "Step 2: Evaluation（评估）" },
        { type: "p", text: "用奖励模型（如 BERT 情感分类器）为生成内容打分。得分越高 → 越符合人类偏好。"},
        { type: "h3", text: "Step 3: Optimization（优化）" },
        { type: "p", text: "用 PPO 更新策略模型，提升高质量回复的概率。同时计算与原始模型的 KL 散度，防止模型「过度讨好」而胡说八道。"},
        { type: "code", runnable: true, code:
`# 极简 PPO 伪代码：体现三步循环
# rollout -> evaluate -> optimize（真实实现需 TRL 库 + GPU）

def ppo_step(model, ref_model, query, reward_model):
    # Step 1: Rollout — 生成回复
    response = model.generate(query)

    # Step 2: Evaluation — 打分
    score = reward_model.score(query, response)
    kl_penalty = compute_kl(model, ref_model, query, response)
    reward = score - 0.1 * kl_penalty  # KL 约束防止跑偏

    # Step 3: Optimization — 更新模型
    model.update(query, response, reward)
    return reward

print("PPO 三步：Rollout -> Evaluate -> Optimize")` },
        { type: "h2", text: "3. 实战案例：让 GPT-2 学会「好好说话」" },
        { type: "p", text: "实验设置（来自交大课程 Ch10）：用 IMDB 电影评论数据集。给 GPT-2 一句评论开头（如 'This movie was'），用 BERT 情感分类器打分，通过 PPO 让 GPT-2 学会生成积极评论。"},
        { type: "h3", text: "实验结果（真实数据）" },
        { type: "list", items: [
          "训练前：GPT-2 生成 'What a terrible movie!' → 奖励 -2.68（负面）。",
          "训练后：GPT-2 生成 'chopping sounded so good, I love it!' → 奖励 +2.34（正面）。",
          "平均奖励：从 0.59 提升到 2.24（提升 3.8x）。",
          "训练耗时：单卡 A800 80GB，35 分钟。",
        ]},
        { type: "h2", text: "4. KL 散度：防止模型「学坏了」" },
        { type: "p", text: "约束：优化后的模型不能和原始模型差太远。如果只追求高奖励，模型可能输出毫无意义的「真的很好很好很好」无限重复——KL 惩罚阻止这种事。"},
        { type: "callout", text: "面试题：RLHF 和 SFT 的区别？→ SFT 是「给你看标准答案，照着学」；RLHF 是「你做得好给糖吃，做得差罚站」，通过奖励信号探索更好的策略。RLHF 需要 SFT 做起点。"},
        { type: "h2", text: "5. 技术栈" },
        { type: "list", items: [
          "TRL（Transformer Reinforcement Learning）：HuggingFace 的 RLHF 工具库，封装了 PPOTrainer。",
          "奖励模型：可以是情感分类器（BERT）、安全性评分器、或人工标注反馈。",
          "监控：WandB 实时查看训练曲线（奖励均值上升 = 模型在变好）。",
        ]},
        { type: "code", runnable: false, note: "本地运行（需 GPU）：pip install trl transformers torch", code:
`from trl import PPOTrainer, PPOConfig
from transformers import AutoModelForCausalLMWithValueHead

config = PPOConfig(
    model_name="gpt2-imdb",
    learning_rate=1.41e-5,
    log_with="wandb",
)
model = AutoModelForCausalLMWithValueHead.from_pretrained(config.model_name)
ppo_trainer = PPOTrainer(config, model, ref_model, tokenizer, dataset=dataset)

# 训练循环
for batch in ppo_trainer.dataloader:
    queries = batch["input_ids"]
    responses = [ppo_trainer.generate(q) for q in queries]
    rewards = [sentiment_pipe(text)[0]["score"] for text in responses]
    ppo_trainer.step(queries, responses, rewards)` },
        { type: "callout", text: "RLHF 能力在简历里是高阶亮点。哪怕你没亲自跑过 PPO 训练（需要 GPU），能讲清 PPO 三步循环 + KL 约束原理 + 看过的实验结果，面试官也会认可你的深度。"},
      ],
    },

  ],

  projects: [
    {
      id: "p1",
      title: "项目一 · 英文文本词频统计器",
      difficulty: 1,
      tags: ["Python基础", "字符串", "dict"],
      desc: "综合练习列表、字典、循环与文件读写：统计一段英文里每个词出现的次数，并输出 Top 5。",
      steps: [
        "把文本转小写并按非字母字符切分。",
        "用 dict 统计每个词出现次数。",
        "按次数排序，输出出现最多的 5 个词。",
      ],
      starter:
`text = "AI is cool. AI and Python are cool and powerful."
# 你的代码：
words = text.lower().split()
count = {}
for w in words:
    count[w] = count.get(w, 0) + 1
top = sorted(count.items(), key=lambda kv: kv[1], reverse=True)[:5]
print(top)`,
    },
    {
      id: "p2",
      title: "项目二 · 命令行问答机器人",
      difficulty: 2,
      tags: ["LLM API", "循环", "函数"],
      desc: "用 OpenAI 兼容接口做一个能多轮对话的小机器人。填好 Key 后本地运行。",
      steps: [
        "封装一个 chat(messages) 函数调用 API。",
        "用 while 循环读取用户输入，把历史 messages 持续传入。",
        "输入 quit 退出。",
      ],
      starter:
`# 本地运行：pip install openai，并填入你的 key
from openai import OpenAI
client = OpenAI(api_key="sk-你的key", base_url="https://api.openai.com/v1")

messages = [{"role": "system", "content": "你是Python学习助手"}]
while True:
    u = input("你: ")
    if u == "quit": break
    messages.append({"role": "user", "content": u})
    r = client.chat.completions.create(model="gpt-4o-mini", messages=messages)
    a = r.choices[0].message.content
    messages.append({"role": "assistant", "content": a})
    print("AI:", a)`,
    },
    {
      id: "p3",
      title: "项目三 · 手写线性回归预测",
      difficulty: 2,
      tags: ["NumPy", "机器学习"],
      desc: "从零实现梯度下降线性回归，并预测新数据点。巩固向量化与训练循环。",
      steps: [
        "构造带噪声的线性数据。",
        "用梯度下降训练 w、b。",
        "用学到的参数预测 x=2.5 的值。",
      ],
      starter:
`import numpy as np
np.random.seed(1)
x = np.random.randn(200)
y = 2.5 * x - 1.0 + np.random.randn(200) * 0.2

w, b, lr = 0.0, 0.0, 0.05
for _ in range(300):
    yh = w*x + b
    e = yh - y
    w -= lr * 2*(e*x).mean()
    b -= lr * 2*e.mean()

print("预测 x=2.5 ->", w*2.5 + b)`,
    },
    {
      id: "p4",
      title: "项目四 · PyTorch 二分类器",
      difficulty: 3,
      tags: ["PyTorch", "深度学习"],
      desc: "搭一个 2 层神经网络，对手工构造的二维点做二分类，跑通训练三步走。",
      steps: [
        "构造可线性分离的二维数据及标签。",
        "用 nn.Sequential 搭网络，CrossEntropyLoss + SGD。",
        "训练 50 轮，打印最终损失并测试一个点。",
      ],
      starter:
`import torch, torch.nn as nn, torch.optim as optim
model = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 2))
opt = optim.SGD(model.parameters(), lr=0.1)
loss_fn = nn.CrossEntropyLoss()
X = torch.randn(200, 2)
y = (X[:,0] + X[:,1] > 0).long()
for _ in range(50):
    opt.zero_grad()
    loss = loss_fn(model(X), y)
    loss.backward(); opt.step()
print("loss:", loss.item())
print("预测点[1,1]:", model(torch.tensor([1.0,1.0])).argmax().item())`,
    },
    {
      id: "p5",
      title: "项目五 · 迷你 RAG 知识库问答",
      difficulty: 2,
      tags: ["RAG", "检索", "LLM API", "简历项目"],
      desc: "把“切片→向量检索→拼 prompt→调 LLM”跑通。可直接写进简历：用 FAISS + 开源模型搭建本地知识库问答。",
      steps: [
        "用 sentence-transformers 把文档段向量化并建索引（本地）。",
        "用户问题向量化后检索 top-k 相关段。",
        "把相关段拼进 prompt，调用大模型生成带出处答案。",
      ],
      starter:
`# 本地运行：pip install sentence-transformers faiss-cpu openai
from sentence_transformers import SentenceTransformer
import faiss, numpy as np

docs = ["Python 是动态类型语言", "Transformer 用自注意力", "RAG 先检索再生成"]
model = SentenceTransformer("BAAI/bge-small-zh")
vecs = model.encode(docs)
index = faiss.IndexFlatL2(vecs.shape[1])
index.add(np.array(vecs))

q = model.encode(["什么是 RAG"])
_, ids = index.search(np.array(q), k=1)
print("检索到的片段:", docs[ids[0][0]])`,
    },
    {
      id: "p6",
      title: "项目六 · LoRA 微调领域小模型",
      difficulty: 3,
      tags: ["微调", "LoRA", "PEFT", "PyTorch", "简历项目"],
      desc: "用 PEFT 对一个小模型做 SFT，体会“只训练 1% 参数”的低成本微调。面试高频题来源。",
      steps: [
        "选一个 1B 级别小模型（如 TinyLlama）。",
        "用 LoraConfig 注入低秩矩阵，打印可训练参数占比。",
        "用一份指令数据做几步训练，观察 loss 下降。",
      ],
      starter:
`# 本地运行：pip install peft transformers datasets accelerate torch
from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM, AutoTokenizer, Trainer, TrainingArguments

model_id = "TinyLlama/TinyLlama-1.1B"
model = AutoModelForCausalLM.from_pretrained(model_id)
model = get_peft_model(model, LoraConfig(
    r=8, lora_alpha=16, target_modules=["q_proj","v_proj"], task_type="CAUSAL_LM"))
model.print_trainable_parameters()   # 通常 < 1%

# 下面用你的 SFT 数据集接 Trainer 即可训练
# trainer = Trainer(model=model, args=TrainingArguments(...), train_dataset=ds)
# trainer.train()`,
    },
    {
      id: "p7",
      title: "项目七 · Function Calling 小 Agent",
      difficulty: 3,
      tags: ["Agent", "工具调用", "LLM API", "简历项目"],
      desc: "让模型输出结构化参数来“调用”你定义的函数（查天气/计算），体验 Agent 核心机制。",
      steps: [
        "定义工具 schema（名称、描述、参数）。",
        "调用 API 时传 tools，解析返回的 tool_calls。",
        "执行对应函数并把结果回灌给模型生成最终回答。",
      ],
      starter:
`# 本地运行：pip install openai
from openai import OpenAI
client = OpenAI(api_key="sk-你的key", base_url="https://api.openai.com/v1")

tools = [{
  "type": "function",
  "function": {
    "name": "get_weather",
    "description": "查询城市天气",
    "parameters": {"type": "object",
      "properties": {"city": {"type": "string"}}, "required": ["city"]}
  }
}]

r = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "北京今天天气如何？"}],
    tools=tools)
    print(r.choices[0].message.tool_calls)   # 模型决定调用 get_weather(city="北京")`,
    },
    {
      id: "p8",
      title: "项目八 · 凯撒密码加解密",
      difficulty: 1,
      tags: ["Python基础", "字符串", "算法", "可运行"],
      desc: "用纯 Python 实现经典凯撒密码：把字母按固定位数平移。全部代码可在浏览器内直接运行，体会字符与 ASCII 的映射。",
      steps: [
        "遍历字符串，对字母字符按字母表平移 shift 位（用 %26 回绕）。",
        "非字母字符（空格、标点）原样保留。",
        "用 encrypt 两次（一次 +shift，一次 -shift）验证能还原。",
      ],
      starter: `def encrypt(text, shift):
    res = ""
    for ch in text:
        if ch.isalpha():
            base = ord('A') if ch.isupper() else ord('a')
            res += chr((ord(ch) - base + shift) % 26 + base)
        else:
            res += ch
    return res

msg = "Hello, AI!"
secret = encrypt(msg, 3)
print("原文:", msg)
print("密文:", secret)
print("还原:", encrypt(secret, -3))`,
    },
    {
      id: "p9",
      title: "项目九 · NumPy 成绩仪表盘",
      difficulty: 1,
      tags: ["NumPy", "数据分析", "可运行"],
      desc: "用 NumPy 一键算出一批成绩的统计指标：平均分、极值、及格率。浏览器内直接跑，感受向量化的简洁。",
      steps: [
        "用 np.random.randint 生成 10 个 50~99 的成绩。",
        "用 .mean()/.max()/.min() 算基本统计量。",
        "用布尔掩码 (data>=60).mean() 算及格率。",
      ],
      starter: `import numpy as np

np.random.seed(7)
scores = np.random.randint(50, 100, 10)
print("成绩:", scores)
print("平均分:", round(scores.mean(), 1))
print("最高:", scores.max(), "最低:", scores.min())
print("及格率:", f"{(scores >= 60).mean()*100:.0f}%")`,
    },
    {
      id: "p10",
      title: "项目十 · 回文检测器",
      difficulty: 1,
      tags: ["Python基础", "字符串切片", "可运行"],
      desc: "判断一句英文（忽略大小写与标点）是否是回文。练习字符串切片与生成器表达式，浏览器内直接运行。",
      steps: [
        "用生成器表达式把字符串转成「仅小写字母数字」，过滤掉标点与空格。",
        "比较 s 与 s[::-1] 是否相等。",
        "分别测试一个回文句和一个普通句子。",
      ],
      starter: `def is_palindrome(s):
    clean = "".join(c.lower() for c in s if c.isalnum())
    return clean == clean[::-1]

print("'A man a plan a canal Panama':", is_palindrome("A man a plan a canal Panama"))
print("'hello':", is_palindrome("hello"))`,
    },
  ],
};
