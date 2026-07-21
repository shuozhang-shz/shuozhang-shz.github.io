import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  CakeSlice,
  Check,
  ChevronRight,
  Code2,
  Copy,
  FileText,
  GraduationCap,
  Lightbulb,
  MapPin,
  Mail,
  Moon,
  Plane,
  Sparkles,
  Star,
  Sun,
  Telescope,
} from "lucide-react";
import { copy, profile, type Locale, type LocalizedText } from "./content/profile";
import { useGitHubData } from "./hooks/useGitHubData";

type Theme = "light" | "dark";

const spring = { type: "spring" as const, bounce: 0, duration: 0.4 };
const logoUrl = `${import.meta.env.BASE_URL}logo.png`;

function localized(value: LocalizedText, locale: Locale): string {
  return value[locale];
}

function initialTheme(): Theme {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function initialLocale(): Locale {
  return localStorage.getItem("locale") === "en" ? "en" : "zh";
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ ...spring, delay: reducedMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({
  kicker,
  title,
  icon,
}: {
  kicker: string;
  title: string;
  icon: ReactNode;
}) {
  return (
    <div className="section-heading">
      <span className="section-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
    </div>
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [copied, setCopied] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const { data: github } = useGitHubData(profile.githubUsername);
  const reducedMotion = useReducedMotion();
  const c = copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    localStorage.setItem("locale", locale);
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#08101f" : "#f4f8ff");
  }, [theme]);

  const githubUrl = github?.user.html_url ?? `https://github.com/${profile.githubUsername}`;
  const avatarUrl = github?.user.avatar_url;
  const repos = github?.repos.slice(0, 6) ?? [];

  const toggleLocale = () => setLocale((current) => (current === "zh" ? "en" : "zh"));
  const toggleTheme = () => setTheme((current) => (current === "light" ? "dark" : "light"));
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        {c.skip}
      </a>

      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="flight-line" aria-hidden="true">
        <span />
        <Plane size={18} strokeWidth={1.8} />
      </div>

      <motion.header
        className="topbar"
        initial={{ opacity: 0, y: reducedMotion ? 0 : -16, scale: reducedMotion ? 1 : 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={spring}
      >
        <a className="brand" href="#about" aria-label={localized(profile.name, locale)}>
          <span className="brand-mark">
            <img src={logoUrl} alt="" />
          </span>
          <span className="brand-name">{localized(profile.name, locale)}</span>
        </a>

        <nav className="nav-links" aria-label={locale === "zh" ? "主要导航" : "Primary navigation"}>
          <a href="#about">{c.nav.intro}</a>
          <a href="#education">{c.nav.education}</a>
          <a href="#research">{c.nav.research}</a>
          <a href="#works">{c.nav.works}</a>
          <a href="#contact">{c.nav.contact}</a>
        </nav>

        <div className="toolbar-actions">
          <motion.button
            className="icon-button language-button"
            type="button"
            aria-label={c.languageLabel}
            onClick={toggleLocale}
            whileTap={{ scale: 0.94 }}
            transition={spring}
          >
            {locale === "zh" ? "EN" : "中"}
          </motion.button>
          <motion.button
            className="icon-button"
            type="button"
            aria-label={c.themeLabel}
            onClick={toggleTheme}
            whileTap={{ scale: 0.94 }}
            transition={spring}
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </motion.button>
        </div>
      </motion.header>

      <main id="main">
        <section className="hero" id="about" aria-labelledby="hero-title">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: reducedMotion ? 0 : 0.08 }}
          >
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {c.eyebrow}
            </div>
            <h1 id="hero-title" className={`hero-name hero-name-${locale}`}>
              <span>{localized(profile.name, locale)}</span>
              <span className="name-secondary">{locale === "zh" ? "Shuo Zhang" : "张朔"}</span>
            </h1>
            <p className="role">{localized(profile.role, locale)}</p>
            <p className="intro">{localized(profile.intro, locale)}</p>
            <p className="hero-lead">{c.heroLead}</p>

            <div className="interest-list" aria-label={locale === "zh" ? "兴趣方向" : "Interests"}>
              {profile.interests.map((interest) => (
                <span className="interest-pill" key={interest.en}>
                  {localized(interest, locale)}
                </span>
              ))}
            </div>

            <div className="hero-actions">
              <motion.a
                className="button button-primary"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={spring}
              >
                <Code2 size={18} />
                {c.github}
                <ArrowUpRight size={16} />
              </motion.a>
              <motion.a
                className="button button-secondary"
                href={`mailto:${profile.email}`}
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={spring}
              >
                <Mail size={18} />
                {c.email}
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            className="portrait-wrap"
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.92, y: reducedMotion ? 0 : 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ ...spring, delay: reducedMotion ? 0 : 0.16 }}
          >
            <div className="portrait-halo" aria-hidden="true" />
            <div className="portrait-card">
              <div className="portrait-media">
                {avatarUrl && !avatarFailed ? (
                  <img
                    src={avatarUrl}
                    alt={locale === "zh" ? "张朔的 GitHub 头像" : "Shuo Zhang's GitHub avatar"}
                    onError={() => setAvatarFailed(true)}
                  />
                ) : (
                  <span className="portrait-fallback" aria-label={localized(profile.name, locale)}>
                    ZS
                  </span>
                )}
              </div>
              <div className="portrait-meta">
                <div>
                  <MapPin size={15} aria-hidden="true" />
                  <span>{c.location} {localized(profile.location, locale)}</span>
                </div>
                <div>
                  <CakeSlice size={15} aria-hidden="true" />
                  <span>{c.birthday} {profile.birthDate}</span>
                </div>
              </div>
            </div>
            <span className="orbit-label orbit-label-one">01</span>
            <span className="orbit-label orbit-label-two">N 30.27°</span>
          </motion.div>

          <a className="scroll-cue" href="#education" aria-label={c.educationTitle}>
            <span>{locale === "zh" ? "向下探索" : "Explore"}</span>
            <ArrowDown size={16} />
          </a>
        </section>

        <section className="section" id="education" aria-labelledby="education-title">
          <Reveal>
            <SectionHeader
              kicker={c.educationKicker}
              title={c.educationTitle}
              icon={<GraduationCap size={21} />}
            />
          </Reveal>
          <div className="timeline">
            {profile.education.map((item, index) => (
              <Reveal className="timeline-row" delay={index * 0.06} key={item.institution.en}>
                <div className="timeline-rail" aria-hidden="true">
                  <span className="timeline-point" />
                  {index < profile.education.length - 1 && <span className="timeline-stem" />}
                </div>
                <article className="timeline-card">
                  <p className="timeline-period">{localized(item.period, locale)}</p>
                  <div className="timeline-main">
                    <div>
                      <h3>{localized(item.institution, locale)}</h3>
                      <p>{localized(item.school, locale)}</p>
                    </div>
                    <div className="degree-block">
                      <strong>{localized(item.program, locale)}</strong>
                      <span>{localized(item.degree, locale)}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="section-pair">
          <section className="section compact-section" id="research" aria-labelledby="research-title">
            <Reveal>
              <SectionHeader
                kicker={c.researchKicker}
                title={c.researchTitle}
                icon={<Telescope size={20} />}
              />
              <article className="placeholder-card">
                <div className="placeholder-orbit" aria-hidden="true">
                  <span />
                  <Sparkles size={20} />
                </div>
                <h3>{c.comingSoon}</h3>
                <p>{c.comingSoonResearch}</p>
              </article>
            </Reveal>
          </section>

          <section className="section compact-section" id="works" aria-labelledby="works-title">
            <Reveal delay={0.06}>
              <SectionHeader
                kicker={c.worksKicker}
                title={c.worksTitle}
                icon={<BookOpen size={20} />}
              />
              <article className="results-card">
                <div className="result-item">
                  <span className="result-icon" aria-hidden="true">
                    <FileText size={20} />
                  </span>
                  <div>
                    <span className="result-index">01</span>
                    <h3>{c.papersTitle}</h3>
                    <p>{c.papersBody}</p>
                  </div>
                </div>
                <div className="result-item">
                  <span className="result-icon" aria-hidden="true">
                    <Lightbulb size={20} />
                  </span>
                  <div>
                    <span className="result-index">02</span>
                    <h3>{c.patentsTitle}</h3>
                    <p>{c.patentsBody}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          </section>
        </div>

        {repos.length > 0 && (
          <section className="section" id="repositories" aria-labelledby="repositories-title">
            <Reveal>
              <SectionHeader
                kicker={c.repositoriesKicker}
                title={c.repositoriesTitle}
                icon={<Code2 size={20} />}
              />
            </Reveal>
            <div className="repo-grid">
              {repos.map((repo, index) => (
                <Reveal delay={index * 0.04} key={repo.id}>
                  <motion.a
                    className="repo-card"
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    transition={spring}
                  >
                    <div className="repo-title">
                      <h3>{repo.name}</h3>
                      <ArrowUpRight size={17} />
                    </div>
                    <p>{repo.description || (locale === "zh" ? "暂无项目简介" : "No description yet")}</p>
                    <div className="repo-meta">
                      {repo.language && <span>{repo.language}</span>}
                      <span><Star size={14} /> {repo.stargazers_count}</span>
                      <span>{c.updated} {new Intl.DateTimeFormat(locale, { year: "numeric", month: "short" }).format(new Date(repo.updated_at))}</span>
                    </div>
                  </motion.a>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <Reveal>
            <div className="contact-card">
              <div className="contact-copy">
                <p className="section-kicker">{c.contactKicker}</p>
                <h2 id="contact-title">{c.contactTitle}</h2>
                <p>{c.contactBody}</p>
              </div>
              <div className="contact-actions">
                <motion.a
                  className="contact-email"
                  href={`mailto:${profile.email}`}
                  whileTap={{ scale: 0.98 }}
                  transition={spring}
                >
                  <Mail size={18} />
                  <span>{profile.email}</span>
                  <ChevronRight size={18} />
                </motion.a>
                <motion.button
                  className="copy-button"
                  type="button"
                  onClick={copyEmail}
                  whileTap={{ scale: 0.95 }}
                  transition={spring}
                  aria-live="polite"
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? c.copied : c.copyEmail}
                </motion.button>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer>
        <div>
          <span className="brand-mark brand-mark-small">
            <img src={logoUrl} alt="" />
          </span>
          <p>{c.footer}</p>
        </div>
        <a href={githubUrl} target="_blank" rel="noreferrer">
          @{profile.githubUsername}
          <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  );
}
