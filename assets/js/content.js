window.SITE_CONTENT = (function () {
  const valueTerms = {
    revenue: {
      label: "增收", sign: "+", color: "orange",
      title: "帮公司拿到原本接不住、或要拖很久的订单",
      lead: "不是“方案写得更漂亮”，而是让销售敢报、客户敢批、项目能落地。",
      cards: [
        { h: "拿下复杂非标场景", p: "别人只做标准场景；你能拆解非标现场，给出风险可控、边界清楚的适配方案。", action: "动作：看现场前先出《复杂场景评估报告》——能不能接、边界在哪、额外投入多少人日。", proof: "证据：销售是否用这份报告报价；客户是否因此进入 POC；赢单/输单复盘。" },
        { h: "缩短成交周期", p: "把重复出现的场景沉淀成标准包、对比方案、风险预判清单，销售不用每次等评审。", action: "动作：把“客户常问的 20 个问题”变成可引用的一页纸答复，而不是每次重写。", proof: "证据：方案响应时长、评审往返轮次、销售自助引用次数。" },
        { h: "打开二期与复购", p: "交付完不等于结束。提前识别客户扩张、扩容、改造需求，主动给下一期建议。", action: "动作：验收后 30 天内交一份《扩容/迭代机会清单》，标出触发条件与预算窗口。", proof: "证据：二期线索数、扩容金额、客户续约率。" }
      ]
    },
    cost: {
      label: "降本", sign: "+", color: "green",
      title: "减少整条链路的浪费，方案岗最容易出彩",
      lead: "你挡在研发前面的一次判断，可能比后面十次加班更省钱。",
      cards: [
        { h: "拦截无效需求", p: "把伪需求、一次性高成本定制挡在研发之前，给出替代路径。", action: "动作：需求准入表固定三栏：业务目标、替代方案、不做的后果。没有替代方案的需求不提交评审。", proof: "证据：被拦截需求数、节省的研发人日、替代路径是否被客户接受。" },
        { h: "单点定制变标准能力", p: "同类场景反复出现时，不再每次单独适配；提炼共性，推动做成产品内置能力。", action: "动作：同一类需求出现第 3 次，强制写《产品化建议》：复用项目数、改造成本、维护成本。", proof: "证据：复用项目数、单个项目 NRE 下降、产品版本里的来源需求。" },
        { h: "减少现场返工", p: "提前预判环境、安全、操作卡点，把假设写进方案并安排验证，而不是到现场再补。", action: "动作：方案必须附《现场假设清单》，每条写验证方式、责任人和不成立的替代方案。", proof: "证据：现场变更单、返工工时、SAT 一次通过率。" },
        { h: "降低学习成本", p: "场景库、风险库、标准方案、常见答疑，让新人、售前、交付可以直接引用。", action: "动作：资产只收“被引用过”的内容，每季度删掉 30% 没人用的。", proof: "证据：引用次数、新人独立出方案的时间、重复提问数。" }
      ]
    },
    risk: {
      label: "止损", sign: "+", color: "blue",
      title: "帮公司避开大额损失，这一块溢价最高",
      lead: "风险价值平时看不见，一旦出事代价极大。能稳定预判的人，薪资会明显拉开。",
      cards: [
        { h: "安全与合规风险", p: "人机混行、急停回路、防护距离、地面与通道、当地法规——提前标出，不藏在技术假设里。", action: "动作：用现行 ISO 12100 / ISO 10218-2 与现场 EHS 要求做初筛；没有持证评估人时，明确写“需第三方评估”。", proof: "证据：风险项是否进合同/验收附件；谁负责关闭；关闭证据是什么。" },
        { h: "现场环境与集成风险", p: "网络盲区、地面不平、油渍、粉尘、温度、门禁、上游设备节拍、MES 接口，都是验收杀手。", action: "动作：每一类风险写“触发信号 + 预案 + 对工期/报价的影响”。", proof: "证据：POC 中实际触发的风险数、预案是否生效、变更金额。" },
        { h: "客户预期错配", p: "客户说“100% 替代人工”“一个月上线”，你要把目标拆成可验收的阶段，并让相关方书面确认。", action: "动作：验收标准写到起止点、样本量、时长、异常处理；拒绝没有测量方法的承诺。", proof: "证据：验收一次通过率、客诉/索赔、项目是否烂尾。" }
      ]
    },
    mgmt: {
      label: "管理成本", sign: "−", color: "red",
      title: "团队为你承担的成本，要从价值里扣掉",
      lead: "如果你制造了更多审批、返工和协调，产出再辛苦，净收益也可能为负。",
      cards: [
        { h: "评审与等待成本", p: "方案每次都要拉三个人开会才能拍板，就是在消耗团队。", action: "动作：能写成检查表的决定，不开会；需要拍板的，提前发“建议 + 两个选项 + 代价”。", proof: "证据：审批等待时长、会议数、返工轮次。" },
        { h: "文档维护成本", p: "写了没人看、看完还要问、版本到处都是，文档本身就是负债。", action: "动作：一人维护、一个入口、一个当前版本；过期内容立刻归档。", proof: "证据：页面访问、引用次数、过期页面比例。" },
        { h: "协调与返工成本", p: "销售、研发、客户之间来回传话，最后问题还是回到你这里。", action: "动作：每次对齐输出一页纸纪要：结论、边界、未决项、负责人、日期。", proof: "证据：未决项关闭时长、跨部门升级次数。" }
      ]
    }
  };

  const models = [
    { n: 1, name: "第一性原理", use: "01 的价值公式从“公司为什么付钱”推导，不引用“大家都这样”的经验；06 用它重问需求是否成立。", where: "01 · 06", status: "已落地" },
    { n: 2, name: "系统思维", use: "03 把 AI 放进“目标 → 生成 → 验证 → 复盘”的回路；05 把一次任务放进状态、存储和恢复系统里看。", where: "03 · 05", status: "已落地" },
    { n: 3, name: "概率思维", use: "04 用加权评分而不是 Star 数判断项目；05 风险写概率 × 影响；08 每套验证都预设通过线与失败信号。", where: "04 · 05 · 08", status: "已落地" },
    { n: 4, name: "复利思维", use: "01 把一次性项目经验变成场景库、风险库、评分集；08-C 专门验证“资产是否真的被复用”。", where: "01 · 08", status: "已落地" },
    { n: 5, name: "逆向思维", use: "03 的红队评审先找“怎么搞砸”；06 七问先列失败条件；07 避坑从“什么努力不涨价值”倒推。", where: "03 · 06 · 07", status: "已落地" },
    { n: 6, name: "二阶思维", use: "01 说明“接下一个定制”的后续维护成本；06 区分行业惯例与历史习惯，追问第二层后果。", where: "01 · 06", status: "已落地" },
    { n: 7, name: "机会成本", use: "06 砍掉 30% 冗余；08 明确先跑哪套验证、不先做什么；07 的 FOMO 与并行项目条目都在算这笔账。", where: "06 · 07 · 08", status: "已落地" },
    { n: 8, name: "边际思维", use: "01 判断“再做一次定制”的边际维护成本；06 判断“什么时候才值得上工具”；08-C 看每多一次复用的增量收益。", where: "01 · 06 · 08", status: "已落地" },
    { n: 9, name: "均值回归", use: "08 提醒单次演示、单个项目、一次面试的极端好坏都会回归，验证至少看 5–8 个样本和基线。", where: "08", status: "部分落地" },
    { n: 10, name: "帕累托法则", use: "05 只练 3 条最关键路径；06 先砍最没用的 30%；08 推荐先跑最便宜的两套验证。", where: "05 · 06 · 08", status: "已落地" },
    { n: 11, name: "奥卡姆剃刀", use: "整套站点先做单页 HTML + 可复制模板，不先上多服务架构；08-D 直接拿“一页纸”当替代方案做杀站测试。", where: "全站 · 08", status: "已落地" },
    { n: 12, name: "证实偏差", use: "06 要求写出“不愿面对的坏消息”；07 第 8 条强制记录反面数据；08 每套方案都写失败信号。", where: "06 · 07 · 08", status: "已落地" },
    { n: 13, name: "认知偏误清单", use: "07 的 20 条对应锚定、沉没成本、全有或全无、比较对象错位；06 检查预算锚定与沉没成本。", where: "06 · 07", status: "已落地" },
    { n: 14, name: "峰终定律", use: "首屏先给一句硬结论；最后一页不停在口号，给 5 套可执行验证和明确推荐顺序，制造“可行动”的结尾。", where: "首屏 · 08", status: "已落地" },
    { n: 15, name: "福格行为模型", use: "把“变得优秀”拆成能力、动机、触发都具备的小动作：复制模板、5 分钟数据抽检、本周投 3 个岗位。", where: "02 · 07 · 08", status: "已落地" },
    { n: 16, name: "地图不等于疆域", use: "05 所有结论要求回指原始材料；03 禁止模型编造现场事实；08-B 必须用真实项目验证，不用页面感觉代替。", where: "03 · 05 · 08", status: "已落地" },
    { n: 17, name: "能力圈", use: "01 把“不能做/需第三方”的边界写进方案；06 从零重做时只做高信心部分；08-E 不把意愿当付费。", where: "01 · 06 · 08", status: "已落地" },
    { n: 18, name: "囚徒困境", use: "06 指出销售（先承诺）、方案（保交付）、研发（控复杂度）的激励不一致，用评审红线与验收边界对齐。", where: "02 · 06", status: "部分落地" },
    { n: 19, name: "代理问题", use: "01 把管理成本算进付费价值；06 追问“需求是谁的”；AI 工作流里明确谁承担审批与结果。", where: "01 · 03 · 06", status: "已落地" },
    { n: 20, name: "反脆弱", use: "05 超时、退回都不丢产物，反而留下补证清单；01 用资产复用和风险预案让波动变成迭代材料。", where: "01 · 05", status: "已落地" }
  ];

  const supplements = [
    { n: "S1", name: "约束理论 TOC", use: "系统产出由瓶颈决定。现场先找节拍、通行、验收里最慢的一环，再谈局部优化。", where: "02 · 05" },
    { n: "S2", name: "安全边际", use: "节拍、预算、验收都要留余量；方案里写清“超出什么条件需要重评”。", where: "01 · 05" },
    { n: "S3", name: "瑞士奶酪模型", use: "规范、方案、验收、培训是多层防御，每层都会漏；不要用一层“应该没问题”替代验证。", where: "01 · 06" },
    { n: "S4", name: "OODA 循环", use: "现场变更时快速观察、判断、决策、行动；工作流要能在不完全信息下暂停、补证、继续。", where: "05" }
  ];

  const pitfalls = [
    { n: 1, g: "A", title: "信息过载型分析瘫痪", fix: "取消每日情报任务，只保留“主动搜索”：有具体岗位或公司要验证时再搜。把每天固定 2 小时改成改作品集或投递。" },
    { n: 2, g: "B", title: "完美主义作品集陷阱", fix: "给作品集设硬截止：本周五前必须发出 3 个可投递案例，不管完不完美。先做“够用版”，再靠面试反馈迭代。" },
    { n: 3, g: "A", title: "城市选择的过度优化", fix: "本周同时投成都和重庆各 5–8 个岗位，用真实回复率决定重心，不再继续分析“哪个城市更优”。" },
    { n: 4, g: "A", title: "薪酬锚定过高", fix: "拆成两层：第一层“能进体系的岗位”，先保证有投递和面试；第二层“理想薪资岗位”并行作为加分项。" },
    { n: 5, g: "C", title: "沉没成本绑定游戏经验", fix: "简历和作品集开头先写“我能解决目标岗位的什么问题”，不写“我从游戏转过来”。游戏经验只放在能直接迁移的部分。" },
    { n: 6, g: "B", title: "全有或全无的转型思维", fix: "接受中间态：供应商、车载相关外包、游戏公司里的车载项目都算有效过渡。目标改成“先进入相关交互领域”。" },
    { n: 7, g: "B", title: "工具跳跃症", fix: "本月只选一个工具深挖到能做出完整可展示案例。其他工具放进“以后再看”清单，不主动研究。" },
    { n: 8, g: "D", title: "确认偏误", fix: "每次看招聘信息，强制记录一条“对我不利的信息”。每周复盘一次反面数据，避免只收集支持自己的证据。" },
    { n: 9, g: "B", title: "并行项目精力分散", fix: "当前只保留一个主线：目标岗位的作品集案例。AI Agent、品牌、时尚目录、个人网站全部暂停或降级到周末。" },
    { n: 10, g: "B", title: "外部验证依赖", fix: "用“投递数量 + 面试反馈”替代“准备程度感觉”。每周设固定投递数量，而不是用作品集完成度衡量进度。" },
    { n: 11, g: "C", title: "年龄时间焦虑放大", fix: "把“30 岁窗口”改写成“还有 2–3 年系统转型”。用 90 天为单位看投递、面试、作品集进展。" },
    { n: 12, g: "D", title: "低估量产流程与组织经验", fix: "作品集主动写约束条件（硬件限制、跨部门协作、版本迭代）。面试时主动问对方流程，不只讲自己会什么工具。" },
    { n: 13, g: "A", title: "机会成本恐惧（FOMO）", fix: "新工具/新方向出现时先问：“它比当前主线更优先吗？”答案不是“是”就记下来，下周再看，不立刻启动。" },
    { n: 14, g: "C", title: "短期可量化 vs 长期积累错位", fix: "每天必须做一个“不可见进度”的动作：写一段交互说明、整理一次面试复盘，而不是只做立刻有反馈的事。" },
    { n: 15, g: "C", title: "自我叙事固化", fix: "自我介绍和作品集标题改成问题导向：“如何在目标场景里做状态切换与反馈”，而不是“游戏交互设计师的转型尝试”。" },
    { n: 16, g: "A", title: "风险规避伪装成准备", fix: "设“准备完成”硬指标：作品集 3 个案例 + 简历更新完毕 = 立刻开始投递。达到后不再继续优化。" },
    { n: 17, g: "C", title: "比较对象错位", fix: "对标“同样从游戏/互联网转过去的人”，看他们的路径和作品集结构，而不是已经在目标行业做了几年的人。" },
    { n: 18, g: "D", title: "AI 能力高估", fix: "AI 生成的部分标注“AI 辅助 + 人工决策过程”。面试准备讲“为什么这样处理约束”，而不是“为什么生成得快”。" },
    { n: 19, g: "D", title: "目标漂移", fix: "把当前唯一优先级写成一句话贴在显眼处：“本月目标是完成并投递 3 个案例”。其他想法先记下，不改变当前优先级。" },
    { n: 20, g: "D", title: "负面自我对话闭环", fix: "出现“还没准备好”时，立刻做一个最小行动：发一个岗位、改一页案例、联系一个人。用行动打断循环。" }
  ];

  const groups = { A: "信息与选择", B: "作品集与行动", C: "叙事与定位", D: "心理与执行" };

  const validations = [
    {
      id: "A", name: "45 分钟任务对照", type: "有效性", time: "2 天", cost: "0 元", strength: "中",
      question: "有这个站，目标用户能不能更快做出更好的方案判断？",
      sample: "6–8 名目标用户（方案工程师 / 售前 / 转岗者），随机分 2 组。",
      steps: ["准备同一份脱敏 brief 和统一评分表。", "A 组可用本站，B 组用自己平时的方法（搜索、旧模板、问同事）。", "45 分钟内产出：接/不接、3 条风险、2 条可测验收指标。", "两名不知道分组的评审按同一张表打分。"],
      metrics: ["完成率", "关键风险漏项数", "验收指标可测率", "结论可辩护程度（1–5）", "耗时与信心"],
      pass: "完成率高 ≥20 个百分点，或关键风险漏项少 ≥1 项；5 人里至少 4 人愿意下次再用。",
      fail: "两组差异 <10%，或用户只浏览不产出；说明内容没进入动作。",
      limit: "样本小；短期表现不代表长期留存。",
      first: "先只测 4 人也能看出方向；把任务和评分表固定下来。"
    },
    {
      id: "B", name: "真实项目影子测试", type: "价值", time: "2 周", cost: "0 元", strength: "强",
      question: "在真实项目里，它能不能提前发现风险、减少返工？",
      sample: "1 个在途非标项目 + 1 名方案负责人 + 1 名独立评审人。",
      steps: ["选一个还没开评审会的真实项目。", "方案负责人用本站的检查表和评审包模板准备材料。", "独立评审人按原流程评审，记录问题数、类型、发现时点。", "对比使用前后：评审会时长、补材料轮次、返工小时、风险发现时点。"],
      metrics: ["评审前发现的关键风险数", "评审会时长", "补材料轮次", "方案返工小时", "评审人盲评 1–5 分"],
      pass: "至少提前发现 2 个原评审未发现的风险，或节省 ≥4 小时/项目，且没有引入新的错误或遗漏。",
      fail: "新增风险发现为 0，或模板增加填写负担超过节省时间。",
      limit: "单项目、人的水平会影响结果；至少再做第二个项目才下结论。",
      first: "先拿最近一次已经评审完的项目做“事后对照”，10 分钟看模板能不能指出当时漏掉的风险。"
    },
    {
      id: "C", name: "30 天资产复用审计", type: "复利 / 必要性", time: "4 周", cost: "低", strength: "中",
      question: "沉淀的模板和清单，真的被别人复用了吗？",
      sample: "1 个 3–8 人小组，记录 4 周；与前 4 周基线对比。",
      steps: ["给站内每个模板/清单一个短编号。", "每次被引用、复制、发到群里都记一笔（谁、用于哪个项目）。", "统计重复提问、方案初稿中位时长、返工项、维护投入。", "4 周后和基线对比，删掉没人用的资产。"],
      metrics: ["被复用的资产数", "他人引用次数", "重复提问数", "初稿中位时长", "每周维护小时"],
      pass: "≥3 个资产被他人复用，≥10 次引用，重复提问下降 ≥25%，维护 ≤2 小时/周。",
      fail: "只有作者自己用，或维护超过 4 小时/周；说明是个人笔记，不是团队资产。",
      limit: "团队配合度影响大；同期项目变化会混淆归因。",
      first: "先记录 1 周，看看有没有任何一次自然引用；没有就先改内容，不扩站。"
    },
    {
      id: "D", name: "简化替代对照（杀站测试）", type: "必要性", time: "1 天", cost: "0 元", strength: "中",
      question: "为什么需要这个站？一页纸检查表不够吗？",
      sample: "同一批 6–8 人，交叉设计：两次任务，顺序轮换。",
      steps: ["把本站最核心的内容压成一页 A4：7 问 + 评审包字段 + 5 条红线。", "同一批人先后用“本站”和“A4”完成两个难度相近的任务（顺序轮换）。", "比较风险覆盖、验收可测性、完成时间、是否实际使用（滚动/点击/复制）与偏好。", "如果 A4 不差，保留 A4，站点只留案例库和更新。"],
      metrics: ["风险覆盖数", "验收指标可测率", "完成时间", "实际使用深度", "偏好与理由"],
      pass: "本站至少在“风险覆盖”或“验收可测性”一项明显更好（≥1 项），且有 ≥3 人说出具体帮助。",
      fail: "A4 打平或更好；立刻砍掉站点一半内容，只保留 A4 放不下的案例与证据。",
      limit: "短期偏好不等于长期价值；但它是防止过度建设的最便宜测试。",
      first: "今天就能做：找 2 个同事，用同一 brief 分别看本站和 A4，对照产出。"
    },
    {
      id: "E", name: "需求与付费信号测试", type: "需求 / 商业化", time: "1 周", cost: "0–小额", strength: "中偏弱",
      question: "有人真的需要它，并且愿意付出点什么吗？",
      sample: "20 名目标用户（方案工程师、售前、转岗者、小团队负责人）。",
      steps: ["做一页落地页或一篇长文，只放核心结论、2 个样例和 5 套验证表。", "提供 3 档选择：49 元模板包 / 199 元小团队版 / 999 元内训工作坊（或留邮箱领取）。", "记录点击、留资、预约、预付；访谈 5 人：“没有它，你现在怎么做？”", "不先做产品，只验证是否存在“愿意付费的麻烦”。"],
      metrics: ["留资率", "预约率", "预付人数", "价格选择分布", "现有替代方案麻烦程度"],
      pass: "20 人里 ≥5 人留资，≥2 人愿意预付或预约 30 分钟，≥3 人说现成方法明显更麻烦。",
      fail: "只有口头称赞，没人留资或预约；停止扩功能，先回到具体岗位场景。",
      limit: "意愿不等于付费；样本偏熟人会虚高。",
      first: "先找 5 个非熟人聊，问“上一次做方案评审，最费时间的是哪一步”，不先介绍网站。"
    }
  ];

  const demo = {
    normal: {
      label: "正常执行", tone: "ok", runId: "patrol-7f3a", status: "已交付 · v1",
      summary: "5 个节点全部完成。每一步后落 checkpoint；人工改了两处并批准；导出前查幂等键，重复提交返回同一版本。",
      steps: [
        { label: "分配任务", where: "本地", state: "done", time: "0.0s", detail: "收到评审包任务。生成 run_id=patrol-7f3a；用输入内容算 idempotency_key=sha256(…)；创建 artifact 目录。", log: ["run.created  run_id=patrol-7f3a", "idempotency.key=9c2e…a41", "input=site-brief.md (脱敏, 8.4 KB)"], files: ["input/brief.sha256"] },
        { label: "本地约束抽取", where: "Ollama · 本机", state: "done", time: "42.6s", detail: "qwen3:4b 从访谈、平面图和告警记录中抽取 11 条约束、3 类需求；schema 校验通过，每条约束保留出处。", log: ["model=qwen3:4b  device=local", "constraints=11  needs=3  citations=9/11", "schema.check=pass", "checkpoint.write  node=extract"], files: ["constraints.v1.json", "checkpoint/extract.json"] },
        { label: "远端红队评审", where: "review-remote", state: "done", time: "18.4s", detail: "评审模型指出 2 条无出处结论和 1 条不可验收指标；不重写方案，只生成修改清单。", log: ["route=review-remote  provider=remote", "findings=3  blockers=1", "checkpoint.write  node=review"], files: ["review.v1.md", "checkpoint/review.json"] },
        { label: "人工审批", where: "人 · 本地界面", state: "done", time: "6m 12s", detail: "审批人补充“叉车混行时段 22:00–05:00”，把“减少 3 人”改成“待工时测量确认”；批准 v1。", log: ["human.edit=2  fields=constraint,claim", "decision=approve  approver=SE-lead", "checkpoint.write  node=human_gate"], files: ["proposal.v1.md", "approval.json", "diff.v0-v1.patch"] },
        { label: "归档交付", where: "产物库", state: "done", time: "0.3s", detail: "导出 Markdown + JSON；写入最终版本。重复提交同一幂等键时直接返回 v1，不生成第二份终版。", log: ["export=md+json  version=v1", "idempotency.hit=false → store", "run.completed  total=7m 29s"], files: ["final/proposal.v1.md", "final/proposal.v1.json", "run.log"] }
      ],
      ledger: ["input/brief.sha256", "constraints.v1.json", "review.v1.md", "approval.json", "final/proposal.v1.md", "final/proposal.v1.json"],
      guarantee: "重复审批不会生成第二份终版：幂等键命中直接返回已存在的 v1。"
    },
    timeout: {
      label: "模型超时", tone: "warn", runId: "patrol-7f3a", status: "已交付 · fallback",
      summary: "远端评审 45 秒超时。前两步 checkpoint 保留；只重试当前节点一次，再回退到 review-backup；全程不重跑已完成的抽取，也不重复导出。",
      steps: [
        { label: "分配任务", where: "本地", state: "done", time: "0.0s", detail: "同一输入、同一 run_id、同一幂等键。若已有已完成结果，直接复用。", log: ["run.resume  run_id=patrol-7f3a", "idempotency.key=9c2e…a41"], files: ["input/brief.sha256"] },
        { label: "本地约束抽取", where: "Ollama · 本机", state: "done", time: "42.6s", detail: "抽取成功并落盘。后面超时不会回滚这一步，也不会再次调用本地模型。", log: ["checkpoint.load  node=extract (valid)", "constraints.v1.json reused"], files: ["constraints.v1.json", "checkpoint/extract.json"] },
        { label: "远端评审超时", where: "review-remote → backup", state: "warn", time: "45.0s + 1.2s", detail: "主模型 45s 未返回：重试相同请求 1 次；仍失败，LiteLLM 按 fallback 链切到 review-backup；日志标记实际使用的模型。", log: ["attempt1 provider=remote timeout=45s", "retry=1  same request id", "fallback=review-backup  reason=timeout", "result=ok  model=backup-v2"], files: ["review.v1.md", "route.json"] },
        { label: "人工审批", where: "人 · 本地界面", state: "done", time: "5m 40s", detail: "界面提示“本次评审由备用模型完成”；审批人看到 3 条发现，补充 1 条并批准。", log: ["fallback.visible=true", "decision=approve  approver=SE-lead", "checkpoint.write  node=human_gate"], files: ["approval.json", "proposal.v1.md"] },
        { label: "归档交付", where: "产物库", state: "done", time: "0.3s", detail: "导出 v1，产物记录 route=fallback 和主/备模型耗时，便于复盘。", log: ["export  version=v1  route=fallback", "idempotency.hit=false → store", "run.completed  total=6m 58s"], files: ["final/proposal.v1.md", "final/proposal.v1.json", "route.json"] }
      ],
      ledger: ["input/brief.sha256", "constraints.v1.json", "review.v1.md", "route.json", "approval.json", "final/proposal.v1.md"],
      guarantee: "不重跑：extract checkpoint 直接加载；不重复导出：终版写完才置 completed，幂等键由输入内容决定。"
    },
    reject: {
      label: "人工退回", tone: "bad", runId: "patrol-7f3a", status: "已退回 · v1 保留",
      summary: "审批人拒绝“100% 替代保安”的结论，要求补夜班工时与成本依据。v1 原样保留；流程回到补证节点，只重跑受影响的段落，不从头生成。",
      steps: [
        { label: "分配任务", where: "本地", state: "done", time: "0.0s", detail: "同一 run_id 与幂等键；产物目录新增 attempt 记录，不覆盖旧版本。", log: ["run.resume  run_id=patrol-7f3a", "attempt=2  base=v1"], files: ["input/brief.sha256"] },
        { label: "本地约束抽取", where: "Ollama · 本机", state: "done", time: "42.6s", detail: "产出 constraints.v1.json 与 proposal.draft.v1，先落盘再进入评审。", log: ["constraints=11  needs=3", "checkpoint.write  node=extract"], files: ["constraints.v1.json", "proposal.draft.v1.md"] },
        { label: "远端红队评审", where: "review-remote", state: "done", time: "18.4s", detail: "评审给出 3 条发现，但方案仍保留了一句“可 100% 替代夜班保安”。", log: ["findings=3  missed=1  claim=100%", "checkpoint.write  node=review"], files: ["review.v1.md"] },
        { label: "人工退回", where: "人 · 本地界面", state: "bad", time: "6m 12s", detail: "审批人拒绝，理由：无工时测量与成本依据。系统保留 v1 和 patch，不产生终版；生成补证清单并路由回 extract_repair 节点。", log: ["decision=reject  reason=无依据的100%承诺", "keep=proposal.draft.v1.md + diff", "route.to=extract_repair  scope=claim,constraint", "final.export=blocked"], files: ["approval.json (rejected)", "repair.tasks.md", "proposal.draft.v1.md"] },
        { label: "补证后重审", where: "补证 + 人工", state: "pending", time: "—", detail: "只重跑受影响字段，生成 v2 draft；回到人工审批。v1 仍可对比；批准前不导出终版。", log: ["extract_repair  scope=2 fields", "proposal.draft.v2.md created", "awaiting human_gate"], files: ["repair.tasks.md", "proposal.draft.v2.md (待审)"] }
      ],
      ledger: ["input/brief.sha256", "constraints.v1.json", "proposal.draft.v1.md", "review.v1.md", "approval.json (rejected)", "repair.tasks.md", "proposal.draft.v2.md (待审)"],
      guarantee: "退回不是删除：v1、评审意见、修改 diff 和退回理由全部保留；只重跑受影响节点；未批准不生成终版。"
    }
  };

  return { valueTerms, models, supplements, pitfalls, groups, validations, demo };
})();
