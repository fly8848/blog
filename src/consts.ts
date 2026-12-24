import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "fly8848",
  DESCRIPTION:
    "FDE 实践笔记：把工程实践、流程与复盘沉淀成可复用的数据资产。",
  NUM_POSTS_ON_HOMEPAGE: 5,
};

export const HOME: Metadata = {
  TITLE: "首页",
  DESCRIPTION:
    "fly8848 的 FDE 作品集与实践笔记：记录真实项目里的做法、踩坑与复盘。",
};

export const BLOG: Metadata = {
  TITLE: "文章",
  DESCRIPTION: "按主题整理的全部实践笔记。",
};

export const ABOUT: Metadata = {
  TITLE: "关于",
  DESCRIPTION: "关于这个博客、作者定位与写作方式。",
};

export const TAGS: Metadata = {
  TITLE: "标签",
  DESCRIPTION: "按主题标签浏览实践笔记。",
};

export const SOCIALS: Socials = [
  {
    NAME: "GitHub",
    HREF: "https://github.com/fly8848",
  },
];

/** Unified AI disclosure rendered under every post title. */
export const AI_DISCLOSURE =
  "实践说明：本文结论来自我的实际项目与踩坑；成稿使用语音输入 + AI 整理润色，其中的事实、代码与判断均由我复核。欢迎指出问题。";

export const AI_DISCLOSURE_SITE =
  "实践说明：这里的笔记来自我的实际项目与踩坑；成稿使用语音输入 + AI 整理润色，事实、代码与判断均由我复核。欢迎指出问题。";

export const SERIES = [
  {
    slug: "data-asset",
    title: "AI 时代的数据资产",
    summary: "测试、数据、交互、安全：哪些实践痕迹会复利，怎样留下来。",
  },
  {
    slug: "workflow-skill",
    title: "从流程图到可执行 skill",
    summary: "一张流程图怎样拆成可执行、可复用的 skill。",
  },
  {
    slug: "llm-boundary",
    title: "脚本与 LLM 的边界",
    summary: "机械的交给脚本，判断的交给 LLM：SOP、脚本防腐化与 hook 边界。",
  },
  {
    slug: "memory-asset",
    title: "记忆资产化",
    summary: "记忆不是聊天记录：Magpie + wiki 的资产化做法。",
  },
  {
    slug: "retro-loop",
    title: "复盘闭环",
    summary: "复盘要能改规则：retro-review 如何形成可执行的闭环。",
  },
] as const;
