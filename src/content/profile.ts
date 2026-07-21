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
    zh: "固体力学博士研究生（在读）",
    en: "Ph.D. Student in Solid Mechanics",
  },
  intro: {
    zh: "航空、模拟飞行爱好者",
    en: "Aviation and flight simulation enthusiast.",
  },
  location: { zh: "法国洛里昂", en: "Lorient, France" },
  email: "shuo_zhang@zju.edu.cn",
  githubUsername: "shuozhang-shz",
  interests: [
    { zh: "航空", en: "Aviation" },
    { zh: "模拟飞行", en: "Flight Simulation" },
    { zh: "固体力学", en: "Solid Mechanics" },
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
      degree: { zh: "本科", en: "Bachelor's Degree" },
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
      research: "研究",
      works: "代表作",
      contact: "联系",
    },
    skip: "跳到主要内容",
    eyebrow: "航空 · 模拟飞行 · 固体力学",
    heroLead: "保持好奇，探索结构与飞行的边界。",
    github: "访问 GitHub",
    email: "发送邮件",
    location: "现居",
    profileLive: "资料同步自 GitHub",
    profileLoading: "正在同步 GitHub 资料",
    profileCached: "正在使用缓存资料",
    profileFallback: "GitHub 资料暂不可用",
    educationTitle: "教育经历",
    educationKicker: "学习轨迹",
    researchTitle: "研究方向",
    researchKicker: "正在探索",
    worksTitle: "代表作",
    worksKicker: "精选工作",
    comingSoon: "内容持续更新中",
    comingSoonResearch: "研究主题确定后，将在这里记录问题、方法与进展。",
    comingSoonWorks: "代表性论文、项目与成果将在这里陆续整理。",
    repositoriesTitle: "GitHub 项目",
    repositoriesKicker: "公开代码",
    updated: "更新于",
    contactTitle: "保持联系",
    contactKicker: "下一段航程",
    contactBody: "如果你也对航空、模拟飞行或力学感兴趣，欢迎来信交流。",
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
      works: "Selected Work",
      contact: "Contact",
    },
    skip: "Skip to main content",
    eyebrow: "Aviation · Flight Simulation · Solid Mechanics",
    heroLead: "Stay curious. Explore the boundaries of structures and flight.",
    github: "Visit GitHub",
    email: "Send an email",
    location: "Based in",
    profileLive: "Profile synced from GitHub",
    profileLoading: "Syncing GitHub profile",
    profileCached: "Showing cached GitHub data",
    profileFallback: "GitHub profile is temporarily unavailable",
    educationTitle: "Education",
    educationKicker: "Academic journey",
    researchTitle: "Research",
    researchKicker: "In exploration",
    worksTitle: "Selected Work",
    worksKicker: "Highlights",
    comingSoon: "More to come",
    comingSoonResearch: "Research questions, methods, and progress will be documented here.",
    comingSoonWorks: "Selected papers, projects, and outcomes will be added here.",
    repositoriesTitle: "GitHub Projects",
    repositoriesKicker: "Open source",
    updated: "Updated",
    contactTitle: "Let's connect",
    contactKicker: "The next leg",
    contactBody: "If you share an interest in aviation, flight simulation, or mechanics, feel free to reach out.",
    copyEmail: "Copy email",
    copied: "Copied",
    footer: "Curiosity as the heading. Rigor as the coordinates.",
    languageLabel: "切换为中文",
    themeLabel: "Toggle light and dark mode",
  },
} as const;
