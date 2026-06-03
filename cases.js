/* ===========================================================
   Case study 内容数据 v3
   - 每个 case 末尾加 Self-eval rubric（S1）
   - 每个 case 加 Decision Log（S3，含一条自黑）
   - 保留 Carry-over 建筑学微连接
   =========================================================== */

window.CASES = {

  /* ===================== 01 客户洞察产品 ===================== */
  bi: {
    tag: 'AI Product · 腾讯 ADP · 2026.05—至今',
    title: 'Customer Insight Product <span class="zh">智能客服 Agent 健康度监控产品</span>',
    role: '角色：AI 产品经理实习 · V1 主导 / V2 共建 / V3 需求 + 业务验收',
    stack: '技术栈：Skill / BI / 灯塔 DataTalk · LLM 评测 · SQL',
    sections: [
      {
        h: 'Context · 背景',
        p: `腾讯 CSIG ADP 平台 B 端业务里，客户的真实状态分散在
        <strong>多个对话渠道、CRM 与工单系统</strong>之间。
        CRM 里看起来"健康"的客户，可能已经在群里默默骂了两周才被工单系统感知。`
      },
      {
        h: 'Problem · 问题',
        p: `<em>怎么把多源、非结构化的对话流，变成一个可解释、可信任的产品指标？</em><br/><br/>
        老看板只能展示活跃度（消息数、工单数），看不到情绪、意图与风险。`
      },
      {
        h: 'Approach · 三个版本',
        list: [
          '<strong>V1 健康度监控 Skill</strong>（独立设计与落地）：4 维客户健康分（情绪 / SLA / 需求强度 / 流失风险），自动告警接入供应商企微群——做"指标-预警-动作"闭环。',
          '<strong>V2 客户关系 BI 系统</strong>（与 1 名后端共建）：升级为可交互 BI，可视化"客户↔供应商↔机器人"三方关系图谱，2 步直达根因会话。',
          '<strong>V3 灯塔 DataTalk 看板</strong>（需求 + 业务验收）：在腾讯内部灯塔搭《ADP 售后服务进展》定制看板，预写 SQL 封装为业务点选筛选项。'
        ]
      },
      {
        h: 'Outcome · 成果',
        kpi: [
          { n: '15', l: '智能客服供应商打通' },
          { n: '2000 万', l: '累计 ARR 范围' },
          { n: '↓70%', l: 'SQL 查询人力成本' }
        ]
      },
      {
        h: 'Decision Log · 决策日志',
        decisions: [
          { q: '健康分维度从 6 维收敛到 4 维', a: '砍掉"使用频次 / 月活时长"——它们高度共线于"消息数"，多列只是噪音' },
          { q: 'V2 是否暴露「分数公式」给业务方', a: '选了暴露——透明比好看更值得，业务能挑刺反而让 Prompt 迭代更快' },
          { q: 'V2 字段命名延续 V1 还是重命名', a: '延续了。<em>事后看错了</em>——迁到 V3 灯塔时反复重映射 SQL 多花了 2 周' }
        ]
      },
      {
        h: 'Self-eval · 自评',
        rubric: [
          { dim: '业务采纳率', target: '团队日用', actual: '每日早会引用', delta: '✓ 超预期', note: '反向被业务催着加新维度' },
          { dim: '评测集覆盖', target: '核心 4 场景', actual: '核心 + 长尾共 7 场景', delta: '✓ 超预期', note: '与 #02 评测体系联动' },
          { dim: '交付时长', target: '6 周完成 V1+V2', actual: '8 周', delta: '✗ 延期 33%', note: '模型选型阶段反复，应早做 spike' },
          { dim: '方案可复用', target: '单项目', actual: '跨 3 个供应商复用', delta: '✓ 超预期', note: '健康分模板沉淀为模块' }
        ]
      },
      {
        h: 'What I\'d do differently · 如果重做',
        list: [
          '更早做"客户健康分"的<em>分母评测集</em>——前两周凭直觉拍了维度权重，回头看应该先做 50 个标注样本再定权重。',
          '把 V1 / V2 / V3 的<em>同一字段命名</em>从一开始就对齐，避免迁移到灯塔时反复重映射 SQL。',
          'V3 看板加一个"<em>本月最值得关注的 3 个客户</em>"主动推荐位，而不是只让用户自己筛选。'
        ]
      },
      {
        h: 'Carry-over · 建筑学带过来',
        p: `这个产品的迭代逻辑像极了建筑学的<strong>parti → 体块 → 立面</strong>：
        V1 是 parti（最小可信的"客户健康分"概念），
        V2 是体块（让概念长出可下钻的形态），
        V3 是立面（让业务团队不写 SQL 就能用）。
        每一层都不增加新立意，只是把上一层<em>放大到下一组使用者</em>。`
      }
    ]
  },

  /* ===================== 02 评测基建 ===================== */
  eval: {
    tag: 'AI Infra · 腾讯 ADP · 2026',
    title: 'Eval Infrastructure <span class="zh">智能体评测基建</span>',
    role: '角色：辅助 Owner · 方法论 + 抽样设计',
    stack: '技术栈：分层抽样 · DataTalk · 回归基建',
    sections: [
      {
        h: 'Context · 背景',
        p: `如果说 #01 是"业务侧"产品，那 #02 是支撑它的"系统侧"基建。
        ADP 智能体平台原本只能在客户反馈后排查问题，缺乏主动评测；
        Skill / 工作流 / 知识库变更上线缺少回归保障，每次迭代都像"裸跑"。`
      },
      {
        h: 'Approach · 方法',
        list: [
          '参与定义<strong>三层评测指标体系</strong>：意图识别准确率 → 知识库召回 Top-K 命中率 → 回答可用率。',
          '基于企点客服真实工单沉淀<strong>月度 1984 条评测集</strong>，按业务场景与意图标签<strong>双维度分层抽样</strong>保证覆盖均衡。',
          '推动评测流程接入 Skill / 工作流 / 知识库变更的<em>"上线前回归 → 灰度对比 → 效果归因"</em>闭环。'
        ]
      },
      {
        h: 'Outcome · 成果',
        kpi: [
          { n: '1984', l: '月度评测样本量' },
          { n: '3 层', l: '指标体系（意图/召回/答复）' },
          { n: '事后 → 主动', l: '评测模式前置化' }
        ]
      },
      {
        h: 'Decision Log · 决策日志',
        decisions: [
          { q: '抽样策略：均匀 vs 分层', a: '选分层。意图分布严重 long-tail，均匀抽会让 80% 样本是同一类' },
          { q: '人工标注还是 LLM-as-Judge', a: '混合——首批人工建立 ground-truth，后续 LLM 打分 + 人工抽检 10%' },
          { q: '是否每次回归 1984 条全跑', a: '<em>事后看错了</em>——应该做"高风险子集"快速回归，全量留给 nightly' }
        ]
      },
      {
        h: 'Self-eval · 自评',
        rubric: [
          { dim: '指标可解释性', target: '三层独立可拆', actual: '可拆且单调', delta: '✓', note: '上层差归因下层' },
          { dim: '抽样覆盖均衡', target: '场景 ≥ 5 类', actual: '7 类含兜底', delta: '✓', note: '兜底场景补足' },
          { dim: '回归速度', target: '< 30 min', actual: '~ 75 min', delta: '✗ 慢', note: 'Decision Log 已修正' },
          { dim: '业务侧可见性', target: 'PM 可看', actual: 'PM + 客户都可看', delta: '✓ 超预期', note: '透明换信任' }
        ]
      },
      {
        h: 'What I\'d do differently · 如果重做',
        list: [
          '把"客户共识 ground-truth 标注"做成<em>每周 1 小时</em>的稳定动作，而不是每次回归前赶工标。',
          '为每条评测加<em>失败原因标签</em>（拒识 / 召回缺失 / 答非所问 / 兜底误触发）——这是真正能驱动 Prompt 改写的信号。',
          '与 #01 的客户健康分对齐：评测低分客户的会话<em>自动进入</em>评测集，让"业务异常"驱动"评测演进"。'
        ]
      },
      {
        h: 'Carry-over · 建筑学带过来',
        p: `分层抽样这件事很像建筑做<strong>结构荷载分析</strong>：
        不是均匀地撒点，而是按"使用频率 + 风险等级"重点采样。`
      }
    ]
  },

  /* ===================== 03 快手 AIDP 模型选型 ===================== */
  aidp: {
    tag: 'AI Product · 快手 AIDP · 2025.11—2026.03',
    title: 'Model Selection & Orchestration <span class="zh">AIDP 模型选型与编排</span>',
    role: '角色：AI PM 实习 · 0→1 平台建设核心成员',
    stack: '技术栈：Coze / Dify / OpenAI / Qwen 竞品对标 · 五维打标',
    sections: [
      {
        h: 'Problem · 问题',
        p: `<em>工作流里"决策型节点"（意图识别 / 工具选择）和"生成型节点"（话术 / 文案）
        对模型能力诉求差异极大——但 B 端用户根本分不清。
        怎么把这种差异产品化？</em>`
      },
      {
        h: 'Approach · 方法',
        list: [
          '<strong>20+ 多角色用户深度访谈</strong>，梳理模型全周期 8 类核心需求。',
          '对标 <strong>Coze / Dify / 快手 Luigi 等 5 款主流竞品</strong>，完成 15+ 项核心功能横向对比。',
          '按"模型类别 / 部署方式 / 上下文长度 / 推理能力 / 单次成本"<strong>五维打标</strong>。',
          '输出《分类化模型推荐方案》：决策节点轻量推理 / 生成节点中型对话 / 复杂规划重型推理。',
          '【监控与灾备】资源点 + Tokens 换算，配 RPM/TPM/QPS 限流与首 Token 延时监控。',
          '【应用广场】闭环"应用创建 → 发布上架 → 广场展示 → 体验调用 → 复制二次创作"。'
        ]
      },
      {
        h: 'Outcome · 成果',
        kpi: [
          { n: '↓60%', l: '操作路径缩短（8→3.2 min）' },
          { n: '1000+', l: '应用月均复制量' },
          { n: '+40%', l: '二次创作应用占比' }
        ]
      },
      {
        h: 'Decision Log · 决策日志',
        decisions: [
          { q: '推荐方案是默认值还是引导', a: '选引导（弹窗 + 解释），不强制——B 端用户最忌"被替你决定"' },
          { q: '资源点价格是真实成本还是抽象单位', a: '抽象单位。真实美元 / 元报价让用户陷入比价，抽象单位让"价值/性能"成为决策主轴' },
          { q: '应用广场是否要审核机制', a: '<em>事后看错了</em>——MVP 没加，结果上线 2 周内出现高仿应用，应一开始就埋审核位' }
        ]
      },
      {
        h: 'Self-eval · 自评',
        rubric: [
          { dim: '用户操作时长', target: '< 5 min', actual: '3.2 min', delta: '✓', note: '超预期' },
          { dim: '调用合规率', target: '100%', actual: '100%', delta: '✓', note: '兜底切换稳定' },
          { dim: '广场内容质量', target: '原创为主', actual: '高仿应用 ~ 8%', delta: '✗', note: '审核机制缺位' },
          { dim: '竞品视野完整度', target: '≥ 3 款', actual: '5 款 + 15 项功能对比', delta: '✓', note: '反向倒逼方案颗粒度' }
        ]
      },
      {
        h: 'What I\'d do differently · 如果重做',
        list: [
          '"五维打标"应该再加一维：<em>"模型对失败场景的鲁棒性"</em>——很多决策节点的真问题不是不准，是不知道自己不准。',
          '应用广场上线前应该先做<em>3 个种子应用 + 5 个种子用户的封闭测试</em>，而不是直接铺给全量。'
        ]
      },
      {
        h: 'Carry-over · 建筑学带过来',
        p: `"决策型 vs 生成型"模型分化，本质上和建筑里
        <strong>"承重结构 vs 围护结构"</strong>是同一个抽象：
        不同部位用不同材料，是因为它们承担的<em>力</em>不同。`
      }
    ]
  },

  /* ===================== 04 工具调用兜底 ===================== */
  tool: {
    tag: 'AI Product · 快手 AIDP · 2025—2026',
    title: 'Tool Calling Fallback <span class="zh">Agent 工具调用兜底逻辑</span>',
    role: '角色：AI PM 实习 · 智能客服模块',
    stack: '技术栈：Function-calling · Message 角色拼接 · 工具体系',
    sections: [
      {
        h: 'Problem · 问题',
        p: `AIDP 平台 <strong>Agent 工具调用成功率仅 65%</strong>；
        Message 变量拼接导致上下文丢失；日志不完善造成问题归因困难。`
      },
      {
        h: 'Approach · 方法',
        list: [
          '<strong>工具调用兜底</strong>：优化 Function-calling，同时扫描 <code>tool_calls</code> 与 <code>content</code>；优先取 <code>tool_calls</code> 合法指令并去重；失败走<em>重试 → 兜底话术 → 日志</em>链路。',
          '<strong>Prompt 拼接标准化</strong>：将 Message 变量拼接统一为<em>角色拼接</em>，构建结构化 Message 列表。',
          '<strong>工具生态可视化</strong>：设计工具定义规范与全流程注册体系，新增工具管理界面。'
        ]
      },
      {
        h: 'Outcome · 成果',
        kpi: [
          { n: '65% → 95%', l: '工具调用成功率' },
          { n: '↓0.1s', l: '智能客服回复时间' },
          { n: '+5.2%', l: '用户满意度' }
        ]
      },
      {
        h: 'Decision Log · 决策日志',
        decisions: [
          { q: '兜底是统一话术还是按场景定制', a: '初期统一，<em>事后看错了</em>——失败类型差异大，应按"参数错 / 服务超时 / 鉴权失败"分桶' },
          { q: '工具注册：表单还是 OpenAPI Schema', a: '选 Schema——降低长期维护成本，前期学习成本可接受' },
          { q: '日志可见粒度：开发 vs 运营', a: '运营也开放——他们最早发现工具异常' }
        ]
      },
      {
        h: 'Self-eval · 自评',
        rubric: [
          { dim: '调用成功率', target: '≥ 90%', actual: '95%', delta: '✓', note: '超预期' },
          { dim: '回复延迟', target: '不增', actual: '↓ 0.1s', delta: '✓', note: '去重逻辑反而省时' },
          { dim: '兜底用户感知', target: '不察觉', actual: '部分场景明显', delta: '✗', note: '通用话术暴露兜底' },
          { dim: '运营自助归因', target: '可看到', actual: '可看 + 可下钻', delta: '✓', note: '可视化界面到位' }
        ]
      },
      {
        h: 'What I\'d do differently · 如果重做',
        list: [
          '兜底话术应该按<em>失败类型</em>分桶（参数错 / 服务超时 / 鉴权失败），而不是统一一句"系统繁忙"。',
          '在工具注册界面加一个"<em>这条工具最近 7 天的调用画像</em>"，让运营自己能看到工具是否健康。'
        ]
      },
      {
        h: 'Carry-over · 建筑学带过来',
        p: `LLM 产品的"成功率"很多时候不在模型本身，而在<em>它周围的脚手架</em>——
        和建筑里"结构 + 防水 + 排水"的关系一样：
        住户感知的从来不是"防水材料多牛"，而是"屋顶不漏"。`
      }
    ]
  },

  /* ===================== 05 RAG 知识库 ===================== */
  rag: {
    tag: 'AI Product · 智海星河 · 2025.07—2025.10',
    title: 'RAG Knowledge Base <span class="zh">导购 Agent 知识库设计</span>',
    role: '角色：Agent 产品经理实习',
    stack: '技术栈：RAG · 父子分段 · 混合检索 + Rerank · Langfuse',
    sections: [
      {
        h: 'Context · 背景',
        p: `参与立邦、得物等品牌商家导购 Agent 从 0→1 MVP 搭建。
        立邦（涂料 SKU + 施工咨询）、得物（潮牌商品 + 真伪鉴别 + 尺码推荐）等品牌
        知识源差异极大，统一切分必崩。`
      },
      {
        h: 'Approach · 分层入库 + 检索调优',
        list: [
          '<strong>商品库</strong> 走 Schema 化结构入库，支持 SKU / 价格 / 尺码精确匹配。',
          '<strong>FAQ 话术</strong> 走 Question-Answer-标签三元组，保高频命中率。',
          '<strong>SOP 长文档</strong> 走<em>父子分段</em>——父段保品牌调性上下文，子段保召回精度。',
          '主导<strong>切分粒度 A/B 实验</strong>，输出《知识库切分策略选型 SOP》。',
          '引入<strong>混合检索（关键词 + 语义）+ Rerank</strong>。',
          '建立 <strong>3000+ 条评测集</strong>标注 + Langfuse 归因。'
        ]
      },
      {
        h: 'Outcome · 成果',
        kpi: [
          { n: '16', l: '大核心对话场景' },
          { n: '3000+', l: '评测集标注' },
          { n: '15+', l: '产品瓶颈识别' }
        ]
      },
      {
        h: 'Decision Log · 决策日志',
        decisions: [
          { q: '切分策略：固定 / 语义 / 父子', a: '不同知识源用不同策略，而非全局选一种' },
          { q: '是否引入 Rerank', a: '是。纯向量在专有名词（SKU 编码、色卡编号）召回率太低' },
          { q: '评测集是否对客户透明', a: '<em>事后看保守了</em>——更早开放给品牌方共建会更快收敛' }
        ]
      },
      {
        h: 'Self-eval · 自评',
        rubric: [
          { dim: 'Top-1 命中率', target: '≥ 70%', actual: '85%', delta: '✓', note: 'Rerank 贡献最大' },
          { dim: '切分 SOP 复用', target: '冷启动可用', actual: '2 个新品牌冷启用上', delta: '✓', note: 'SOP 文档化关键' },
          { dim: '评测集规模', target: '1000', actual: '3000+', delta: '✓', note: '人工标注成本可控' },
          { dim: '父子段动态拼装', target: '静态拼', actual: '静态', delta: '— 待优化', note: '应按问询颗粒度选祖先' }
        ]
      },
      {
        h: 'What I\'d do differently · 如果重做',
        list: [
          '《切分策略 SOP》应该做成可<em>自助跑实验的工具</em>，而不是 Word 文档——让品牌商家自己上手做 A/B。',
          '父子分段的"父段"应该<em>动态拼装</em>而不是静态切分——根据用户问的颗粒度选不同祖先。'
        ]
      },
      {
        h: 'Carry-over · 建筑学带过来',
        p: `分层入库这件事像极了建筑里的<strong>"分层细部"</strong>设计：
        不同尺度的信息住在不同尺度的容器里——从 1:500 总图到 1:5 节点详图。`
      }
    ]
  },

  /* ===================== 06 5iDHL 运费查询 ===================== */
  dhl: {
    tag: 'Vibe Coding · 腾讯 ADP · 2026',
    title: '5iDHL Rate Query <span class="zh">运费查询页 + ADP 工作流</span>',
    role: '角色：端到端产品设计与交付',
    stack: '技术栈：HTML · iframe · postMessage · 5iDHL API',
    sections: [
      {
        h: 'Approach · 方法',
        list: [
          '复刻 DHL 官方 feeandtime 运费查询页交互逻辑。',
          '独立设计 <strong>3 大功能模块</strong>：国家搜索、邮编自动匹配城市、运费实时计算。',
          '集成 <strong>5iDHL API</strong> 完成产品交付。',
          '同步搭建 <strong>4 条 ADP DHL 业务工作流</strong>。'
        ]
      },
      {
        h: 'Outcome · 成果',
        kpi: [
          { n: '3', l: '核心功能模块独立交付' },
          { n: '4', l: '条 ADP 工作流沉淀' },
          { n: '20+', l: '地区校验规则覆盖' }
        ]
      },
      {
        h: 'Decision Log · 决策日志',
        decisions: [
          { q: '校验规则写死前端 vs 配置化', a: '<em>事后看错了</em>——一开始写死，每加一国都要发版，应一开始就 JSON 配置' },
          { q: '是否做查询缓存', a: '没做。事实上同事一天问 30 次同一线路——下版要加 localStorage 缓存' },
          { q: 'iframe 通信：postMessage vs URL hash', a: '选 postMessage——双向且安全，hash 只够单向' }
        ]
      },
      {
        h: 'Self-eval · 自评',
        rubric: [
          { dim: '功能交付', target: '3 模块', actual: '3 模块全交付', delta: '✓', note: '一周内' },
          { dim: '可维护性', target: '配置化', actual: '部分硬编码', delta: '✗', note: 'V2 计划重构' },
          { dim: '工作流复用', target: '本项目', actual: '复用到其他物流场景', delta: '✓', note: '模板化思维生效' }
        ]
      },
      {
        h: 'What I\'d do differently · 如果重做',
        list: [
          '一开始就把"<em>地区校验规则</em>"做成可热更新的 JSON 配置，而不是写死在前端。',
          '加一个"用户上次查询"的本地缓存——客服一天问 30 次同一条线路。'
        ]
      },
      {
        h: 'Carry-over · 建筑学带过来',
        p: `把每一次"业务方又要一个查询表单"的临时活儿，做成可复用模板——
        和建筑里"户型标准模块库"是同一种工程化思维：<em>不是每次重画，而是每次组装</em>。`
      }
    ]
  },

  /* ===================== 07 建筑学背景 ===================== */
  arch: {
    tag: 'Architecture · Background · 2019—2024',
    title: 'Architecture Background <span class="zh">建筑学背景节选</span>',
    role: '角色：6 年建筑训练（山东建筑大学保研 → 东南大学硕士）',
    stack: '工具：Rhino · Grasshopper · AutoCAD · SketchUp · Lumion',
    sections: [
      {
        h: '4 个代表性 Studio 项目',
        list: [
          '<strong>泉水诗人 · 隙里隙外</strong>：博物馆建筑设计。三位古代诗人对应三块体量。',
          '<strong>城北余晖 · 追贾寻根</strong>：社区活动中心。',
          '<strong>三生融合 · 上新新生</strong>：城市更新与街区设计。',
          '<strong>膜下孛生 · 苍穹温室</strong>：折叠景观——城乡结合的范型探究。'
        ]
      },
      {
        h: '从建筑带到 AI PM 的三件事',
        p: `① 在画细部之前先画 <em>parti</em>（设计立意）；<br/>
        ② 流线就是用户旅程；<br/>
        ③ 任务书永远不是问题的全部。`
      },
      {
        h: '说明',
        p: `完整建筑作品集 PDF 30 页可在 Architecture Background 区点击查看。`
      }
    ]
  }
};
