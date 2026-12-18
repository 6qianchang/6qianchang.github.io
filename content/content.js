/* ============================================================
   站点内容 · 只改这个文件，首页会自动更新
   ------------------------------------------------------------
   1) 改名字 / 文案 / 链接        → 看 SITE
   2) 加一篇文章                  → 往 POSTS 里复制一段，改字段
   3) 加一个 Demo                 → 往 DEMOS 里复制一段，改字段
   4) 想写正文                     → 复制 articles/_模板.html
   5) 想做 Demo 页面               → 复制 demos/_模板.html

   注意：这个文件用普通 script 引入（不是 ESM），
   双击 index.html 就能看，不需要起服务器。
   ============================================================ */

window.SITE_CONTENT = {

  /* ---------- 品牌 / 导航 ---------- */
  brand: {
    name: "袁良文",      // ← 改成你的名字或昵称（会显示在左上角）
    initial: "Y",           // ← 圆形 Logo 里的字母，一般取名字首字母
  },

  /* ---------- 首屏文案 ---------- */
  hero: {
    // 顶部小胶囊里的文字，会显示一个呼吸的小圆点
    badge: "最近更新 · 2026 年 12 月",

    // 大标题：数组里的每一项是一行；想强调的字用 <span class="em"> 包起来
    title: [
      "把想清楚的",
      '<span class="em">写下来</span>'
    ],

    // 标题下面的一句话
    sub: "一个人的记录场：长文、短记，以及那些能直接点开玩的 Demo。",

    ctaPrimary: { text: "开始读", href: "#journal" },
    ctaGhost: { text: "关于我", href: "#about" },
  },

  /* ---------- 首屏数据条 ----------
     key 为 "posts" / "demos" 的数字会自动按内容数量计算，
     其余写死的直接显示。 */
  stats: [
    /* href 可选：填了就能点，跳到对应区块；不填就是纯数字 */
    { key: "posts", label: "篇文章", href: "#journal" },
    { key: "demos", label: "个 Demo", href: "#lab" },
    { value: "5", label: "年写作" },
    { value: "∞", label: "待做想法" },
  ],

  /* ---------- 文章列表 ----------
     字段说明：
       date    显示在左边，写成 2026.12 这种
       title   标题
       excerpt 一行摘要（不想显示就删掉这行）
       tags    标签数组
       href    正文地址；留空 "" 表示还没写完（会显示成"写作中"，不可点）
  */
  posts: [
    {
      date: "2026.10",
      title: "为什么公司都在招 AI 产品经理，却未必真的想做 AI？",
      excerpt: "岗位挂出去了，人招进来了，业务却不知道该提什么需求。最后他成了 AI 工具试用员、内部培训师，到处救火。",
      tags: ["组织", "AI 产品"],
      href: "articles/hiring-ai-pm-without-ai.html",
    },
    {
      date: "2026.10",
      title: "为什么做了用户调研，产品还是做错了？",
      excerpt: "用户提出了需求，不代表这个需求真实存在；用户表达了喜欢，不代表他真的会使用。",
      tags: ["产品", "用户研究"],
      href: "articles/user-research.html",
    },
    {
      date: "2026.09",
      title: "AI 要开口提醒前，得先承认自己不知道你吃没吃",
      excerpt: "没记录和没吃饭不是一回事。要开口提醒，得先承认自己不知道。",
      tags: ["AI 产品", "边界"],
      href: "articles/when-ai-should-stay-quiet.html",
    },
    {
      date: "2026.09",
      title: "读完 Anthropic 的商业 Agent 指南，餐参 AI 我重新搭了一遍",
      excerpt: "按 Anthropic 那份指南把餐参 AI 重搭了一遍：单 Agent 加 Skills，工具只接已经在跑的系统。",
      tags: ["AI 产品", "架构"],
      href: "articles/commerce-agent-guide-rebuild.html",
    },
    {
      date: "2026.09",
      title: "界面能被实时生成以后，原型里最不能交出去的是异常情况",
      excerpt: "界面能被实时生成，原型里最不能交出去的，是出来的图都不能用时怎么办。",
      tags: ["AI 产品", "原型"],
      href: "articles/live-generated-ui-exceptions.html",
    },
    {
      date: "2026.09",
      title: "训练数据的版权账开始算了，我们的商品图算谁的",
      excerpt: "训练 LoRA 用的是公司图库里的商品图。基座的训练数据算谁的，我不太敢往下想。",
      tags: ["AI 产品", "版权"],
      href: "articles/copyright-and-product-images.html",
    },
    {
      date: "2026.09",
      title: "Astra 发布混乱，奥尔特曼道歉，我想的是三轮灰度",
      excerpt: "9 月 3 日上线，9 月 4 日道歉。我第一次觉得灰度不是流程问题，是敢不敢承认自己没准备好。",
      tags: ["AI 产品", "灰度"],
      href: "articles/astra-rollout-three-rounds.html",
    },
    {
      date: "2026.08",
      title: "模型越来越便宜，AI 产品经理为什么反而更难了",
      excerpt: "省下六成的调用费，可能只是把成本挪到了用户的返工时间里。一套五题三档的最小质量基线。",
      tags: ["AI 产品", "成本与质量"],
      href: "articles/cheaper-models-harder-pm.html",
    },
    {
      date: "2026.08",
      title: "做一遍就成 Skill，我想拿审校试试它学到了什么",
      excerpt: "做一遍就记成 Skill，听着省事。可审校里那些判断，录下来的是动作还是规则？",
      tags: ["AI 产品", "组织"],
      href: "articles/skill-recording-review.html",
    },
    {
      date: "2026.08",
      title: "降价不再是新闻以后，我每个月还在 AI 上花两千多",
      excerpt: "降价八成是新闻，我每月两千多的订阅没动过。付的钱大部分不是为模型能力。",
      tags: ["AI 产品", "成本"],
      href: "articles/still-paying-2000-a-month.html",
    },
    {
      date: "2026.08",
      title: "给 Agent 共享凭证这件事，我的几个工具用的是同一把钥匙",
      excerpt: "几个工具用的是同一把个人密钥，费用也是我自己出。新闻看完，我什么都没改。",
      tags: ["AI 产品", "安全"],
      href: "articles/shared-credentials-key.html",
    },
    {
      date: "2026.07",
      title: "Kimi K3 2.8 万亿、Qwen3.8 2.4 万亿，开源对我意味着什么",
      excerpt: "2.8 万亿参数开源了，我第一看许可证。当年用 SD 1.5，许可证其实没人专门确认过。",
      tags: ["AI 产品", "开源"],
      href: "articles/open-weights-two-trillion.html",
    },
    {
      date: "2026.07",
      title: "工信部提示 Claude Code 后门风险，我没怎么当回事",
      excerpt: "工信部发了风险提示，公司没通知，我也没停用。因为我从没把公司代码放进个人电脑。",
      tags: ["AI 产品", "安全"],
      href: "articles/miit-notice-line.html",
    },
    {
      date: "2026.07",
      title: "DeepSeek V4 开源以后，我想把内部知识问答搬回内网",
      excerpt: "百万上下文、开源、能放机房。可我真搬回来，维护的人是我，最担心的一步是领导不批。",
      tags: ["AI 产品", "部署"],
      href: "articles/deepseek-v4-back-inside.html",
    },
    {
      date: "2026.06",
      title: "Nano Banana 2 单张比我们好，一组就不行",
      excerpt: "单看一张，光影明显更好；一组放在一起，纹理对不上。要不要接，大家最在意的却是成本。",
      tags: ["AI 产品", "图像"],
      href: "articles/nano-banana-batch-problem.html",
    },
    {
      date: "2026.06",
      title: "电商素材全流程 Agent，省掉的是哪一段",
      excerpt: "演示里商品图都是现成的。真正拦住我们的是前面那三五个人在做的清洗。",
      tags: ["AI 产品", "交付"],
      href: "articles/ecommerce-asset-agent-gap.html",
    },
    {
      date: "2026.05",
      title: "一句话到设计稿，我最担心的是它看起来太完整",
      excerpt: "生成的稿看着太完整，评审就跳过了思考。真正被退回的，还是流程和商家实际不符。",
      tags: ["AI 产品", "设计"],
      href: "articles/one-sentence-to-design-file.html",
    },
    {
      date: "2026.05",
      title: "每个任务一个 Agent，我最担心的是出错难查",
      excerpt: "写和审早就分开了。多个 Agent 各做一块，出事最难的是查不到它哪一步走偏。",
      tags: ["AI 产品", "交付"],
      href: "articles/one-agent-per-task-traceability.html",
    },
    {
      date: "2026.05",
      title: "系统让用户选模型，产品经理还要不要替用户选",
      excerpt: "运营问过背后是什么模型，知道以后没人要换。要不要露出来，看用户知不知道差别。",
      tags: ["AI 产品", "选型"],
      href: "articles/who-picks-the-model.html",
    },
    {
      date: "2026.04",
      title: "成本降了三十五倍，文案模块的难处本来就不在钱上",
      excerpt: "一条文案生成两三版，运营还要全部看一遍。成本从来不在模型上，便宜下来该省的是审校。",
      tags: ["AI 产品", "成本"],
      href: "articles/cost-down-35x-not-the-point.html",
    },
    {
      date: "2026.03",
      title: "用 Dify 盯竞品更新，我要的不是又一份摘要",
      excerpt: "把页面重写一遍，和告诉我这次改了什么，不是同一件事。存下旧版本对比，也只是让变化看得见。",
      tags: ["AI 产品", "Agent"],
      href: "articles/dify-competitor-monitor.html",
    },
    {
      date: "2026.03",
      title: "国产模型调用量反超那周，我想起了当时选 GPT-4o mini 的理由",
      excerpt: "调用量反超不意外。当年选 GPT-4o mini 是为英文 Listing，现在最没把握的是东南亚语言。",
      tags: ["AI 产品", "选型"],
      href: "articles/chinese-models-usage-overtake.html",
    },
    {
      date: "2026.02",
      title: "Team Agent 是未来，但不是明天",
      excerpt: "五个 AI 拉进同一个工作群，不会自动变成一支团队，只是把一个人的混乱复制成五个人的混乱。",
      tags: ["AI 产品", "组织"],
      href: "articles/team-agent-not-tomorrow.html",
    },
    {
      date: "2026.02",
      title: "Agent 工业化的四个词，我觉得说早了",
      excerpt: "原生电脑控制、工具调用、任务拆解、长链路执行。拿自己做过的工具对一遍，最缺的是稳定。",
      tags: ["AI 产品", "判断"],
      href: "articles/agent-industrialization-too-early.html",
    },
    {
      date: "2026.01",
      title: "比完几家商拍工具，那张表没告诉我们要不要自己做",
      excerpt: "功能一栏栏勾完，最关键的问题还在：它为什么这样做，我们要不要跟。",
      tags: ["产品", "竞品分析"],
      href: "articles/competitor-table-not-enough.html",
    },
    {
      date: "2026.01",
      title: "MAI-UI 要是能替我报销，先得过这三关",
      excerpt: "替人操作手机听起来很美，点错了呢。报销这条链上，卡住人的从来不是点不动。",
      tags: ["AI 产品", "Agent"],
      href: "articles/mai-ui-three-gates.html",
    },
    {
      date: "2025.12",
      title: "基座还是 SD 1.5，换模型这笔账我算过",
      excerpt: "可用率八成，两百多人天天用。新模型的提升如果只有几个点，却要重训两年 LoRA、重调一百多个模板——这笔账还是不划算。",
      tags: ["AI 产品", "成本"],
      href: "articles/sd15-base-model.html",
    },
    {
      date: "2025.12",
      title: "写下“支持智能生成”之前，我得先答三个问题",
      excerpt: "「支持智能生成」六个字背后，要填的是输入、不可接受的输出、转人工条件和结果怎么查。",
      tags: ["AI 产品", "需求定义"],
      href: "articles/three-questions-before-ai-generate.html",
    },
    {
      date: "2025.11",
      title: "Smart Photo 一个对话框都没放",
      excerpt: "上传、选场景、生成、筛图，四步，一个对话框都没放。模型和应用该分开讲。",
      tags: ["AI 产品", "交互"],
      href: "articles/no-chat-box-in-smart-photo.html",
    },
    {
      date: "2025.11",
      title: "Claude Code 改成月度额度以后，我开始算着用",
      excerpt: "改成月度额度以后，一天从十几个会话降到五六个。最先改的不是习惯，是 CLAUDE.md。",
      tags: ["工具", "成本"],
      href: "articles/claude-code-quota.html",
    },
    {
      date: "2025.10",
      title: "入门级的活被接走以后，新人产品经理少了一个听的位置",
      excerpt: "新人最容易被 AI 拿走的学习机会，是整理会议。可学到最多的，本来是在评审会上。",
      tags: ["组织", "人才"],
      href: "articles/junior-pm-lost-seat.html",
    },
    {
      date: "2025.09",
      title: "AI 时代下，万物皆可 SOP",
      excerpt: "工具越来越多，工作却不一定更轻松。因为太多本可以重复利用的经验，被当成了一次性用品。",
      tags: ["方法", "效率"],
      href: "articles/everything-is-sop.html",
    },
    {
      date: "2025.08",
      title: "让 Claude 扮演小红书读者之后，我更想见真人了",
      excerpt: "它写得很像，像到需要提醒自己这不是真的有人看过。AI 能帮我把假设展开，替不了去见一个真人。",
      tags: ["用户研究", "AI 产品"],
      href: "articles/claude-as-a-reader.html",
    },
    {
      date: "2025.08",
      title: "访谈录音自己整理过一遍，再让 AI 帮忙就知道该防什么",
      excerpt: "五个人的录音，回来一句句自己整理。现在最想省的是这段时间，最怕的是它把那些不好归类的话一起省掉。",
      tags: ["用户研究", "方法"],
      href: "articles/user-interview-5-steps.html",
    },
    {
      date: "2025.07",
      title: "Dify 纪要助手接上飞书日历以后，我先停了一步",
      excerpt: "「下周看看」写进摘要可以成立，直接变成有日期的任务，就添了原话没有的确定性。所以我在写进日历之前停了一下。",
      tags: ["AI 产品", "交付"],
      href: "articles/meeting-notes-confirm-step.html",
    },
    {
      date: "2025.07",
      title: "你不是不会做事，你只是还没把问题问到底",
      excerpt: "方案写得完整，不代表具备开工条件。四个问题：交付什么、明天第一步做什么、谁验收、最早在哪一步能发现做错了。",
      tags: ["方法", "执行"],
      href: "articles/ask-to-the-bottom.html",
    },
    {
      date: "2025.06",
      title: "说 AI 会取代产品经理的那篇文章，漏了一个问题",
      excerpt: "它说的那部分我认：写初稿确实交给它了。它漏掉的是后半句——做错了，谁去担。",
      tags: ["AI 产品", "责任"],
      href: "articles/who-takes-the-blame.html",
    },
    {
      date: "2025.06",
      title: "我们都想成为孙悟空，最后却发现唐僧更难当",
      excerpt: "解决问题的能力，和长期推动一件事的能力，不是同一回事。会打妖怪的人很多，能在没进展时继续走的人很少。",
      tags: ["组织", "执行"],
      href: "articles/tangseng-harder-than-wukong.html",
    },
    {
      date: "2025.05",
      title: "PRD 放进 Dify 了，答的还是不对",
      excerpt: "整篇放进去答不对，答错最多的是模板规则。拆成三五百字、按文档类型打标签，花了几天才好一些。",
      tags: ["AI 产品", "知识库"],
      href: "articles/prd-in-dify-still-wrong.html",
    },
  ],

  /* ---------- Demo 列表 ----------
     字段说明：
       title 名称 / desc 一句话说明 / tags 技术标签
       href  预览地址（留空 = 还在做）
       cover 预览图（可选，16:10 截图；填了就装进浏览器小窗里，不填用渐变色块）
       code  源码地址（没有就删掉）
       tone  预览块的两个渐变色，随便换
  */
  demos: [
    {
      title: "危好运 · 运输预审工作台",
      desc: "危化品运输单据的智能预审原型：AI 识别材料、按规则逐项核验，把冲突项挑出来交给人工确认。",
      tags: ["产品原型", "AI 预审"],
      href: "demos/weihao-yun-preaudit.html",
      cover: "demos/covers/weihao-yun-preaudit.webp",
      code: "",
      tone: ["#D7E7EF", "#A9CFD7"],
    },
    {
      title: "新冻网 · 智能销售工作台",
      desc: "冻品批发经销商的一线销售工作台：每天先把该联系谁排好，再把补货理由、参考货值和开场白递到业务员手上。",
      tags: ["产品原型", "智能销售"],
      href: "demos/xindongwang-sales.html",
      cover: "demos/covers/xindongwang-sales.webp?v=3",
      code: "",
      tone: ["#D3EFDF", "#9AD4BC"],
    },
  ],

  /* ---------- 关于 ---------- */
  about: {
    // 右边那段的大标题（不要写"关于"两个字，区块标题已经有了）
    title: "一个喜欢把想法做成页面的人",
    paragraphs: [
      "白天工作，晚上写点不挣钱的东西。这里放着两类内容：想得比较久的文字，和做得比较快的 Demo。",
      "我不太喜欢「个人主页」这个词，太像一张贴在墙上的简历。更希望它像一个工作台：东西摊开着，随时能拿起来看，也随时能往上加。",
    ],
    // 左边小资料，想加一条就复制一行
    facts: [
      { k: "现在", v: "做产品，偶尔设计" },
      { k: "状态", v: "开放合作" },
    ],
    // 相关链接（留空则不显示）
    links: [],
  },

  /* ---------- 联系 ---------- */
  reach: {
    title: "有想法，或者只是想聊聊？",
    email: "evan@yuanliangwen.com",
    note: "我基本都会回，慢一点，但一定会回。",
  },

  /* ---------- 页脚 ---------- */
  footer: {
    note: "",   // 页脚附注，留空则不显示
  },
};
