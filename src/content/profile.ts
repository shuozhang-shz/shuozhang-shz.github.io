export type Locale = "zh" | "en";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface EducationItem {
  period: LocalizedText;
  institution: LocalizedText;
  school: LocalizedText;
  program: LocalizedText;
  degree: LocalizedText;
}

export interface ResearchItem {
  title: LocalizedText;
  summary: LocalizedText;
  tags: string[];
  link?: string;
}

export interface FeaturedWork {
  title: LocalizedText;
  summary: LocalizedText;
  period?: string;
  tags: string[];
  link?: string;
}

export interface ProfileContent {
  name: LocalizedText;
  role: LocalizedText;
  intro: LocalizedText;
  location: LocalizedText;
  birthDate: string;
  email: string;
  githubUsername: string;
  interests: LocalizedText[];
  education: EducationItem[];
  research: ResearchItem[];
  featuredWorks: FeaturedWork[];
}

export const profile: ProfileContent = {
  name: { zh: "张朔", en: "Shuo Zhang" },
  role: {
    zh: "博士研究生（在读）",
    en: "Ph.D. Student",
  },
  intro: {
    zh: "",
    en: "Aviation and flight simulation enthusiast.",
  },
  location: { zh: "浙江省杭州市", en: "Hangzhou, China" },
  birthDate: "2004.07.24",
  email: "shuo_zhang@zju.edu.cn",
  githubUsername: "shuozhang-shz",
  interests: [
    { zh: "软物质力学", en: "Soft Matter Mechanics" },
  ],
  education: [
    {
      period: { zh: "2026.09 — 至今", en: "Sep 2026 — Present" },
      institution: { zh: "浙江大学", en: "Zhejiang University" },
      school: {
        zh: "航空航天学院",
        en: "School of Aeronautics and Astronautics",
      },
      program: { zh: "固体力学", en: "Solid Mechanics" },
      degree: { zh: "博士研究生", en: "Ph.D. Student" },
    },
    {
      period: { zh: "2022.08 — 2026.05", en: "Aug 2022 — May 2026" },
      institution: {
        zh: "西南交通大学",
        en: "Southwest Jiaotong University",
      },
      school: {
        zh: "力学与航空航天学院",
        en: "School of Mechanics and Aerospace Engineering",
      },
      program: {
        zh: "飞行器设计与工程",
        en: "Aircraft Design and Engineering",
      },
      degree: { zh: "学士", en: "Bachelor" },
    },
  ],
  research: [],
  featuredWorks: [],
};

export const copy = {
  zh: {
    nav: {
      intro: "简介",
      education: "教育",
      research: "研究方向",
      works: "研究成果",
      contact: "联系方式",
    },
    skip: "跳到主要内容",
    eyebrow: "固体力学",
    heroLead: "保持好奇，探索结构与飞行的边界。",
    github: "访问 GitHub",
    email: "发送邮件",
    location: "现居",
    birthday: "生日",
    educationTitle: "教育经历",
    educationKicker: "学习轨迹",
    researchTitle: "研究方向",
    researchKicker: "正在探索",
    worksTitle: "研究成果",
    worksKicker: "学术产出",
    comingSoon: "内容持续更新中",
    comingSoonResearch: "研究主题确定后，将在这里记录问题、方法与进展。",
    papersTitle: "论文成果",
    papersBody: "相关学术论文正在整理中，后续将在此更新。",
    patentsTitle: "专利成果",
    patentsBody: "相关专利成果正在整理中，后续将在此更新。",
    repositoriesTitle: "GitHub 项目",
    repositoriesKicker: "公开代码",
    updated: "更新于",
    contactTitle: "学术交流与合作",
    contactKicker: "联系与合作",
    contactBody: "欢迎围绕软物质力学、航空航天工程及相关研究方向开展学术交流与合作探讨。",
    copyEmail: "复制邮箱",
    copied: "已复制",
    footer: "以好奇心为航向，以严谨为坐标。",
    languageLabel: "切换为英文",
    themeLabel: "切换明暗主题",
  },
  en: {
    nav: {
      intro: "About",
      education: "Education",
      research: "Research",
      works: "Research Outputs",
      contact: "Contact",
    },
    skip: "Skip to main content",
    eyebrow: "Solid Mechanics",
    heroLead: "Stay curious. Explore the boundaries of structures and flight.",
    github: "Visit GitHub",
    email: "Send an email",
    location: "Based in",
    birthday: "Born",
    educationTitle: "Education",
    educationKicker: "Academic journey",
    researchTitle: "Research",
    researchKicker: "In exploration",
    worksTitle: "Research Outputs",
    worksKicker: "Academic output",
    comingSoon: "More to come",
    comingSoonResearch: "Research questions, methods, and progress will be documented here.",
    papersTitle: "Publications",
    papersBody: "Peer-reviewed publications will be listed here as they become available.",
    patentsTitle: "Patents",
    patentsBody: "Patent applications and granted patents will be documented here.",
    repositoriesTitle: "GitHub Projects",
    repositoriesKicker: "Open source",
    updated: "Updated",
    contactTitle: "Academic Exchange & Collaboration",
    contactKicker: "Connect & collaborate",
    contactBody: "I welcome opportunities for academic exchange and potential collaboration in soft matter mechanics, aerospace engineering, and related research areas.",
    copyEmail: "Copy email",
    copied: "Copied",
    footer: "Curiosity as the heading. Rigor as the coordinates.",
    languageLabel: "切换为中文",
    themeLabel: "Toggle light and dark mode",
  },
} as const;
