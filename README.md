https://yuzelong722.github.io/portfolio-of-yuzelong/
# 于泽龙作品集网站 · 操作手册 & 维护清单

> 这不是一份"功能列表"，是给你自己 6 个月、12 个月后回来看仍然能用的<br/>
> **维护工具书**。  
> 写于 2026.06.02 · v8.0

---

## 目录

- [一、立即可用 · 在线链接](#一立即可用--在线链接)
- [二、网站内的隐藏功能（一定要会用）](#二网站内的隐藏功能一定要会用)
- [三、面试官来了怎么办 · 不同场景的导览路径](#三面试官来了怎么办--不同场景的导览路径)
- [四、URL 参数玩法 · Recruiter Mode](#四url-参数玩法--recruiter-mode)
- [五、维护清单 · 你需要做的 4 件事](#五维护清单--你需要做的-4-件事)
- [六、推荐阅读清单 · 必读 + 选读](#六推荐阅读清单--必读--选读)
- [七、文件结构与改动指南](#七文件结构与改动指南)
- [八、面试模拟题 · 这个网站会被问到的](#八面试模拟题--这个网站会被问到的)

---

## 一、立即可用 · 在线链接

| 用途 | 链接 |
|---|---|
| 当前部署（CloudStudio 沙箱，临时） | https://b50ca8352ee9409f88be079a082a9b95.tc-nanjing.share.codebuddy.woa.com |
| 本地源码 | `/Users/yuzelong/WorkBuddy/2026-06-02-12-43-19/portfolio/` |
| 简历 PDF（用真实简历替换） | `/portfolio/resume.pdf` |
| 完整建筑作品集 | `/portfolio/arch/architecture-portfolio.pdf` |

> ⚠️ **CloudStudio 沙箱链接是临时的**，沙箱回收后会失效。  
> 长期托管建议：放到你 GitHub `yuzelong722` 下，开 GitHub Pages → 拿到 `yuzelong722.github.io/portfolio` 这种永久链接。  
> 我可以下次帮你配 GitHub Action 一键部署，告诉我即可。

---

## 二、网站内的隐藏功能（一定要会用）

### 1. 键盘快捷键

| 按键 | 作用 |
|---|---|
| <kbd>?</kbd> | 弹出快捷键面板 |
| <kbd>G</kbd> | 切换 12 列网格 overlay（建筑学背景的小骄傲） |
| <kbd>T</kbd> | 切换深色 / 浅色主题 |
| <kbd>Esc</kbd> | 关闭当前抽屉 / 弹层 |
| <kbd>↑↑↓↓←→←→BA</kbd> | **Konami Code 彩蛋** — 屏幕中央弹出橙色卡片 |

> 💡 面试当场可以"无意中"按 `?` 让面试官看到这个面板，是个不显山露水的小炫技。

### 2. 控制台留言

在网站打开 F12 → Console 选项卡，会看到一段橙色徽章 + 留言：

```
Hi 👋
If you're inspecting the console, you're probably hiring.
I built this site in ~6h via vibe coding with Claude.
... 联系方式 ...
Try ↑↑↓↓←→←→BA on the page.
```

> 💡 招聘方里有技术背景的人会下意识打开 Console。这条留言专门给他们。

### 3. Live Ticker

向下滚动超过 240px，页面顶部中间会出现一个细长的状态条：
```
🔴 Live · 现在 16:58 · 正在 Coze 调试一条工具调用工作流 · 距 27 届秋招开启 N 天 · 本月新增 3 篇笔记
```

**这一条是手动维护的**——见下方"维护清单"。

### 4. Resume 下载短问卷

点击顶部 **简历 Resume** 按钮，会弹出问卷：
- 招聘方向（AI PM / AI 应用开发 / 数据 / 其他）
- 你从哪里看到我（内推 / 牛客 / 朋友推荐 / 其他）

**数据存在访问者本地浏览器**（localStorage），你看不到。这是个**伦理友好的产品决策**——在简历介绍页讲述时可以提到："我做了埋点收集，但只存在客户端，因为我不想做一个把面试官当数据源的产品。"

> ⚠️ Contact 区里那个简历链接是直接下载（不弹问卷）——给会反感问卷的面试官留出口。

### 5. Anti-resume · 这个网站没告诉你的事

Footer 上方有一个折叠面板，写了 **5 条诚实的局限**。**这是整个网站最容易让你拿到 offer 的部分**——很少有候选人敢这么写。

> 💡 面试时可以主动指："这一段是我专门留给您的——欢迎追问。"

### 6. 可点击复制的联系方式

| 行 | 行为 |
|---|---|
| Email · 邮箱 | 点击复制 + toast |
| Phone · 电话 | 点击复制 + toast |
| WeChat · 微信 | 点击展示 + 复制 |
| Resume · 简历 | 直接下载 |
| GitHub | 新窗口打开 |
| 小红书 | 新窗口打开 |

### 7. Architecture Background 完整 PDF 抽屉

在 Architecture Background 区点 **「查看完整作品集 · 30 页」** 橙色按钮 → 右侧滑出抽屉，上下滚动浏览 30 页，顶部页码实时跟踪当前位置。

---

## 三、面试官来了怎么办 · 不同场景的导览路径

> 把这部分**收藏到你手机**，面试现场的微信/工作群里发链接时直接复制对应路径。

### 场景 A · 普通投递，HR 第一次看
**给一句话**：  
"这是我的作品集，**3 分钟**就能看完——欢迎按 `?` 看快捷键。"  
**他们的浏览路径**：Hero → 30 秒读懂我（折叠区）→ Work 列表 → Resume 下载

### 场景 B · 已进面试，技术 PM 准备深聊
**给一句话**：  
"作品集每个项目都有 Case Study 抽屉，里面有 **Decision Log + Self-eval + What I'd do differently**——欢迎挑一个深问。"

### 场景 C · 主管/总监级，30 分钟内决定要不要你
**给一句话**：  
"想直接看我的'最坏面'：网站底部有个 **What this site doesn't show** 折叠区，列了我 5 条局限。"

### 场景 D · 技术背景，可能会扒你 GitHub
**告诉他**："这个站是我用 Claude 6 小时 vibe-coded 出来的，源码在 GitHub 上随便看。打开 Console 有彩蛋。"

---

## 四、URL 参数玩法 · Recruiter Mode

把链接发给不同公司的 HR/内推人时，**在末尾加 `?from=xxx`**，左下角会弹出针对该公司的个性化欢迎语：

| 链接 | 欢迎语 |
|---|---|
| `?from=tencent` | 👋 Hey 腾讯 — 我现在就在 CSIG · ADP 实习，离 21.6.226.63 只有 30 米 |
| `?from=bytedance` | 👋 Hey 字节 — 我已经把 Coze v2 的产品文档读了 3 遍 |
| `?from=kuaishou` | 👋 Hey 快手 — 还记得 AIDP 模型选型那个五维打标方案吗？ |
| `?from=alibaba` | 👋 Hey 阿里 — 通义千问 / 百炼 / 钉钉 AI 我都用过 |
| `?from=baidu` | 👋 Hey 百度 — 文心 + 百度智能云的 ToB 路径，对比腾讯 ADP 的差异是我最近在追的 |
| `?from=meituan` | 👋 Hey 美团 — B 端经销商运营 + 工单 + 评测 |
| `?from=xiaohongshu` | 👋 Hey 小红书 — 我还有一个 1.4k 粉的小红书账号 |
| `?from=other` | 👋 Hey there — 简历可以直接下载 |

**用法举例**（投腾讯时）：
```
https://b50ca8352ee9409f88be079a082a9b95.tc-nanjing.share.codebuddy.woa.com/?from=tencent
```

**怎么扩展**：编辑 `script.js` 的 `recruiterMap` 对象，加新的公司 key 即可。

---

## 五、维护清单 · 你需要做的 4 件事

> 这是网站**真正"活"的部分**。不维护，它会从加分项变成减分项。

### ⏰ 每周 1 小时

#### 1. 更新 Live Ticker 的"正在做"
**文件**：`script.js`，搜索 `liveActivity`  
现在写的是：
```javascript
正在 Coze 调试一条工具调用工作流
```
每周更新一次，让它真的反映你这周在做什么。

> 💡 Live Ticker 是面试官判断你"是不是面试前才包装"的最强信号。

### 📅 每月 1 次

#### 2. 更新「One thing I'm thinking about right now」
**文件**：`index.html`，搜索 `now-thinking`  
现在写的是"为什么 LLM 产品的失败模式比成功模式更值得设计"——一个月后换一个新问题。

**怎么挑**：
- ❌ 太大："为什么 ToB 比 ToC 更难"——junior 级
- ❌ 太炫："为什么 Agent 平台需要自动化营销"——mid 级
- ✅ 真问题："为什么 LLM 产品的失败模式比成功模式更值得设计"——staff 级

**写新一条的标准**：你能讲 5 分钟，并且最后一句话能让面试官想反问。

#### 3. 加一条 Build in Public 时间轴
**文件**：`index.html`，搜索 `class="buildlog"`  
每次有重大改动（不是小调整），加一条：
```html
<li><time>2026.07.15</time><span class="buildlog-tag">v9</span><span>... 描述 ...</span></li>
```

### 🎯 每个秋招节点（关键）

#### 4. 替换简历 PDF
**文件**：`portfolio/resume.pdf`  
直接覆盖即可，文件名保持 `resume.pdf`（download 属性会自动改成 `于泽龙_AI产品经理_27届_2026.pdf`）。

---

## 六、推荐阅读清单 · 必读 + 选读

> 这是给你自己看的——AI PM 的内功修炼。  
> 不需要全部读完，但**必读 4 本一定要在面试前消化**。

### 🌟 必读 · 入职前必须读完（4 本）

| # | 书名 | 为什么 | 链接 |
|---|---|---|---|
| 1 | 《Inspired · 启示录：打造用户喜爱的产品》Marty Cagan | 现代 PM 的圣经，不读会被资深 PM 当场识破 | [豆瓣](https://book.douban.com/subject/27621131/) · [Amazon](https://www.amazon.com/INSPIRED-Create-Tech-Products-Customers/dp/1119387507) |
| 2 | 《Empowered · 赋能》Marty Cagan | Inspired 续作，讲 PM 如何在组织里推动 | [豆瓣](https://book.douban.com/subject/35492700/) |
| 3 | 《对赌：信息不足时如何做出高明决策》Annie Duke | 决策论 + 反结果导向，AI 产品评估的方法论 | [豆瓣](https://book.douban.com/subject/30437145/) |
| 4 | 《思考，快与慢》Daniel Kahneman | 行为经济学奠基作，做用户研究必懂 | [豆瓣](https://book.douban.com/subject/10785583/) |

### 📚 进阶 · AI PM 专属

| # | 资源 | 内容 | 链接 |
|---|---|---|---|
| 5 | Anthropic 官方博客 | Claude 团队的产品哲学（特别是 Skills、Computer Use） | https://www.anthropic.com/news |
| 6 | OpenAI Cookbook | 最权威的 LLM 工程实践案例集 | https://cookbook.openai.com/ |
| 7 | Lenny's Newsletter（订阅！） | 全球最受关注的 PM 社区 | https://www.lennysnewsletter.com |
| 8 | Lenny's Podcast | OpenAI / Notion / Linear 等公司 PM 一线访谈 | https://www.lennysnewsletter.com/podcast |
| 9 | Coze 官方文档 | 国内 Agent 平台的实际抽象 | https://www.coze.cn/docs |
| 10 | Dify 官方博客 | 开源 LLM 应用框架的设计决策 | https://docs.dify.ai/ |
| 11 | a16z 的 AI canon | 美元基金对 AI 行业的系统性认知 | https://a16z.com/ai-canon/ |

### 🎙 播客（通勤路上听，效率最高）

- **Lenny's Podcast** — 必听
- **20VC by Harry Stebbings** — 看 VC 怎么看 AI
- **Acquired** — 经典商业案例（Anthropic、OpenAI 都有专辑）
- **晚点聊** — 国内 AI 创业访谈
- **What's Next 科技早知道** — 中文 AI 周报

### 📖 公司专属

#### 投腾讯前必读
- 张小龙《微信背后的产品观》— 国内 PM 必读
- 微信派（公众号）— 微信团队官方思考
- 腾讯 CSIG 公开技术博客 — 你要面的部门

#### 投字节前必读
- 字节范《字节跳动十年》— 字节文化
- Coze v2 全部官方文档（你下次面试肯定会被问）
- 火山引擎 AI 文档

#### 投快手前必读
- 快手《社交即未来》—— 快手产品逻辑
- 你之前在快手 AIDP 做的项目相关复盘（私房文档）

#### 投小红书前必读
- 小红书内部产品手册（如果能搞到）
- 你自己的小红书账号 — 复盘下"建筑视觉笔记"为什么能涨到 1.4k

### 🔥 紧急 · 这周必读（如果一周内有面试）

1. **OpenAI · Building Effective Prompts** — 任何 AI PM 面试都会问  
   https://platform.openai.com/docs/guides/prompt-engineering
2. **Anthropic · Claude Skills** — Agent 设计的最新范式  
   https://www.anthropic.com/news/skills
3. **Lenny on AI PM** — 他写过 5 篇 AI PM 专题  
   https://www.lennysnewsletter.com/p/the-ai-product-managers-guide-to

### 📺 视频 · 必看

- **Andrej Karpathy · State of GPT (Microsoft Build 2023)** — LLM 工程视角的最佳入门  
  https://www.youtube.com/watch?v=bZQun8Y4L2A
- **Sam Altman · How to Build the Future** — Y Combinator 演讲  
  https://www.youtube.com/c/ycombinator
- **Sequoia AI Ascent** 年度大会回放  
  https://www.sequoiacap.com/

---

## 七、文件结构与改动指南

```
portfolio/
├── index.html          # 主页面：所有 section 的 HTML
├── style.css           # 所有样式
├── script.js           # 所有交互逻辑
├── cases.js            # 7 个 Case Study 的内容数据（最常改）
├── resume.pdf          # 你的简历（直接覆盖）
└── arch/
    ├── architecture-portfolio.pdf   # 完整建筑作品集
    ├── p1_main_new.jpg              # Architecture 区主图（轴测）
    ├── p2_main.jpg / p3 / p4        # 3 张辅图
    └── pages/
        └── page_01.jpg ~ page_30.jpg  # PDF 30 页缩略
```

### 改动场景速查

| 改什么 | 改哪个文件 | 关键字搜索 |
|---|---|---|
| 案例的具体数据 / KPI / Decision Log / Rubric | `cases.js` | `bi:` / `eval:` / etc. |
| 工作经历时间线 | `index.html` | `class="timeline"` |
| Now Thinking 主题 | `index.html` | `now-thinking` |
| Build in Public 加一行 | `index.html` | `class="buildlog"` |
| Anti-resume 5 条 | `index.html` | `anti-resume-list` |
| Recruiter 个性化欢迎 | `script.js` | `recruiterMap` |
| Live Ticker 文案 | `index.html` + `script.js` | `liveActivity` |
| 主题色 | `style.css` | `--accent` |
| 字号、间距 | `style.css` | `:root` |

### 部署到 GitHub Pages（长期托管）

```bash
cd /Users/yuzelong/WorkBuddy/2026-06-02-12-43-19/portfolio
git init
git add .
git commit -m "v8.0 portfolio"
gh repo create yuzelong722/portfolio --public --source=. --remote=origin --push
gh repo edit --homepage "https://yuzelong722.github.io/portfolio"
# 然后在 GitHub repo 的 Settings → Pages → Source 选 main / root
```

最终链接会是：`https://yuzelong722.github.io/portfolio/`

---

## 八、面试模拟题 · 这个网站会被问到的

> 我列出的，都是面试官**真的会问**的——你需要提前准备答案。

### 🟦 大概率会被问

#### Q1: "你说挽回 ARR 300 万，能展开讲讲吗？"
**关键准备**：你已经把这条数字从公开页面删掉了。如果面试官从你简历看到了这条，回答时**主动澄清**：
> "实习期短，ARR 是公司层面的累计指标，不是我个人独立挽回。我在其中做的具体动作是 ___（V1 Skill 的告警阈值设定 / 健康分维度定义 / ___）。"

#### Q2: "网站是怎么做的？真的是你 vibe coded 的？"
**回答主轴**：
> "用 Claude，6 小时迭代了 8 个版本（指给他看 Build in Public 时间轴）。  
> 重点不是'写代码'本身——是我在 prompt 时的产品判断：信息架构、视觉密度、动效节制。  
> 比如 Live Ticker 这个组件，我和 Claude 试了 3 版才停在'滚动 240px 后才出现'这个时机。"

#### Q3: "你的 Anti-resume 是真心写的还是策略？"
**回答主轴**：
> "都是真的。我列出来的 5 条局限就是我现在的真实状态。但我承认这是**有意暴露**——我相信不写的人面试官会自己猜，不如我先告诉你。"

#### Q4: "为什么是 AI PM 而不是技术 PM？"
**回答主轴**：
> "AI 产品的核心是 ___ 而不是 ___（你需要自己想清楚答案）。  
> 我的 unfair advantage 是建筑学训练（结构化思考）+ 三段实习（评测/工作流/RAG）+ 独立交付能力（这个网站就是证据）。"

#### Q5: "腾讯 ADP 的 V1→V2→V3 你具体做了什么？"
**关键准备**：每个版本你的"角色边界"——见 Case Study 里的角色描述：
- V1：独立设计与落地
- V2：与 1 名后端共建（你做需求、信息架构、产品验收；后端做实现）
- V3：需求 + 业务验收（你做指标定义、SQL 预设；灯塔团队做实现）

### 🟨 中概率会被问

#### Q6: "你列了 30+ 模型五维打标，第六维是什么？"
**回答**（你自己已经在 What I'd do differently 里写过）：
> "鲁棒性——'模型对失败场景的态度'。很多决策节点真问题不是不准，是不知道自己不准。我会让模型在不确定时主动说'我不知道'，而不是硬猜。"

#### Q7: "为什么 LLM 产品的失败模式比成功模式更值得设计？"
**回答**：你 About 区 Now Thinking 段已经写过——直接背诵那段。

### 🟩 小概率但能加分的

#### Q8: "你建筑学背景具体怎么帮你做 AI 产品？"
**回答**：每个 Case Study 的 "Carry-over · 建筑学带过来" 段——选一个最具体的讲。我推荐讲 **#01 BI 项目的「parti → 体块 → 立面」** 类比 V1→V2→V3，这个最具体。

#### Q9: "如果给你一个新的 AI 产品场景，你怎么开始？"
**回答骨架**：
1. 先问"评测集长什么样"（Eval-first）
2. 再画"使用者动线"（流线 = 用户旅程）
3. 最后才决定模型 / 工具 / 工作流（先 parti 再细部）

---

## 最后

这份手册**不需要一次读完**。  
建议：今晚读一遍 Section 5（维护清单）和 Section 8（面试题），其他随面试推进慢慢来。

如果未来网站需要新功能（比如 GitHub 自动部署、对接 Notion 数据库、加访问统计...）——回到我这里说一声就行。

—— 6 小时一起做的 vibe-coded portfolio
