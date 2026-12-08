import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { projects, moreProjects, localizeProject } from "../features/work/projects.js";
import BrandMark from "../app/UI/BrandMark.jsx";
import { ASSETS } from "../data/assets.js";
import { useDialogFocus, useMediaQuery } from "../app/UI/accessibility.js";

function Section({ children }) {
  return <section className="scroll-mt-24">{children}</section>;
}

/* =========================================================
   PROJECT DATA
========================================================= */

/* =========================================================
   COLORS
========================================================= */

function getAccent(accent) {
  switch (accent) {
    case "sage":
      return {
        hex: "#768f7a",
        text: "text-[#557462] dark:text-[#a7c5ad]",
        border: "border-[#768f7a]/50",
        bg: "bg-[#768f7a]/15",
        soft: "from-[#768f7a]/20",
        gradient: "from-[#182b22] via-[#315943] to-[#768f7a]",
      };

    case "red":
      return {
        hex: "#ef4444",
        text: "text-red-500",
        border: "border-red-500/40",
        bg: "bg-red-500/10",
        soft: "from-red-500/20",
        gradient:
          "from-[#210606] via-[#560b0b] to-[#991b1b]",
      };

    case "green":
      return {
        hex: "#22c55e",
        text: "text-green-500",
        border: "border-green-500/40",
        bg: "bg-green-500/10",
        soft: "from-green-500/20",
        gradient:
          "from-[#04160d] via-[#0b3a23] to-[#166534]",
      };

    case "forest":
      return {
        hex: "#008f4c",
        text: "text-[#008F4C]",
        border: "border-[#008F4C]/55",
        bg: "bg-[#008F4C]/12",
        soft: "from-[#008F4C]/28",
        gradient:
          "from-[#03150e] via-[#064e3b] to-[#008F4C]",
      };

    case "purple":
      return {
        hex: "#a855f7",
        text: "text-purple-500",
        border: "border-purple-500/40",
        bg: "bg-purple-500/10",
        soft: "from-purple-500/20",
        gradient:
          "from-[#0d0615] via-[#35105b] to-[#6b21a8]",
      };

    case "pink":
      return {
        hex: "#ec4899",
        text: "text-pink-500",
        border: "border-pink-500/40",
        bg: "bg-pink-500/10",
        soft: "from-pink-500/20",
        gradient:
          "from-[#210712] via-[#701a3f] to-[#db2777]",
      };

    case "yellow":
      return {
        hex: "#eab308",
        text: "text-yellow-500",
        border: "border-yellow-500/40",
        bg: "bg-yellow-500/10",
        soft: "from-yellow-500/20",
        gradient:
          "from-[#181102] via-[#713f12] to-[#ca8a04]",
      };

    case "orange":
      return {
        hex: "#f97316",
        text: "text-orange-500",
        border: "border-orange-500/40",
        bg: "bg-orange-500/10",
        soft: "from-orange-500/20",
        gradient:
          "from-[#180901] via-[#7c2d12] to-[#ea580c]",
      };

    case "android":
      return {
        hex: "#22c55e",
        text: "text-green-600",
        border: "border-green-600/40",
        bg: "bg-green-600/10",
        soft: "from-green-600/20",
        gradient:
          "from-[#03150b] via-[#14532d] to-[#16a34a]",
      };

    case "blue":
    default:
      return {
        hex: "#0171dc",
        text: "text-[#0171DC]",
        border: "border-[#0171DC]/40",
        bg: "bg-[#0171DC]/10",
        soft: "from-[#0171DC]/20",
        gradient:
          "from-[#03111f] via-[#0c4a6e] to-[#0171DC]",
      };
  }
}

/* =========================================================
   OUTSIDE PROJECT BADGES
========================================================= */

function getBadgeStyle(type) {
  switch (type) {
    case "game":
      return "border-orange-400/45 bg-orange-400/12 text-orange-500";

    case "web":
      return "border-sky-400/45 bg-sky-400/12 text-sky-500";

    case "mobile":
      return "border-pink-400/45 bg-pink-400/12 text-pink-500";

    case "iot":
      return "border-emerald-400/45 bg-emerald-400/12 text-emerald-500";

    case "backend":
      return "border-orange-400/45 bg-orange-400/12 text-orange-500";

    case "favorite":
      return "border-amber-400/50 bg-amber-400/15 text-amber-500";

    case "flagship":
      return "border-violet-400/45 bg-violet-400/12 text-violet-500";

    case "ecosystem":
      return "border-teal-400/45 bg-teal-400/12 text-teal-500";

    case "enterprise":
      return "border-emerald-400/45 bg-emerald-400/12 text-emerald-500";

    case "work":
      return "border-cyan-400/45 bg-cyan-400/12 text-cyan-500";

    case "personal":
      return "border-indigo-400/45 bg-indigo-400/12 text-indigo-500";

    default:
      return "border-base-300 bg-base-200/60 text-base-content/70";
  }
}

function ProjectBadges({
  badges = [],
  compact = false,
}) {
  if (!badges.length) {
    return null;
  }

  return (
    <div
      className={[
        "flex flex-wrap items-center",
        compact ? "gap-1.5" : "gap-2",
      ].join(" ")}
    >
      {badges.map((badge) => (
        <span
          key={`${badge.type}-${badge.label}`}
          className={[
            "inline-flex items-center",
            "rounded-full border",
            "font-black uppercase",
            "tracking-[0.12em]",
            "backdrop-blur-md",
            "shadow-sm",

            compact
              ? "px-2 py-1 text-[7px] sm:text-[8px]"
              : "px-3 py-1.5 text-[9px] md:text-[10px]",

            getBadgeStyle(
              badge.type
            ),
          ].join(" ")}
        >
          {badge.label}
        </span>
      ))}
    </div>
  );
}

/* =========================================================
   SHARED UI
========================================================= */

function ThemeAction({
  children,
  href,
  onClick,
}) {
  const className = [
    "btn btn-outline btn-sm",
    "border-base-content",
    "text-base-content",
    "bg-transparent",
    "hover:bg-base-content",
    "hover:border-base-content",
    "hover:text-base-100",
  ].join(" ");

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={className}
    >
      {children}
    </button>
  );
}

function Tag({
  tool,
  accent,
}) {
  const a =
    getAccent(accent);

  return (
    <span
      className={[
        "badge badge-sm border",
        "text-[10px] md:text-xs",
        "font-bold",
        a.border,
        a.text,
        a.bg,
      ].join(" ")}
    >
      {tool}
    </span>
  );
}

function ProjectLogo({
  project,
  size = "md",
}) {
  const a =
    getAccent(project.accent);

  const scale = project.id === "myspa2" ? 1.28 : (project.logoScale ?? 1);

  const sizeClass =
    size === "hero"
      ? "h-24 w-24 xl:h-28 xl:w-28 rounded-[1.8rem]"
      : size === "lg"
      ? "h-14 w-14 md:h-16 md:w-16 rounded-2xl"
      : "h-11 w-11 rounded-xl";

  if (project.themedLogo) {
    return <BrandMark className={`jp-portfolio-modal-mark jp-portfolio-modal-mark-${size}`} />;
  }

  return (
    <div
      className={[
        sizeClass,
        "shrink-0 overflow-hidden",
        "grid place-items-center",
        "border bg-base-100/95",
        "shadow-lg",
        a.border,
      ].join(" ")}
    >
      <img loading="lazy" decoding="async"
        src={
          project.logo ||
          project.img
        }
        alt={`${project.title} logo`}
        className="h-full w-full object-contain"
        style={{
          padding:
            scale > 1
              ? "3px"
              : "7px",

          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
}

function CarouselArrow({
  direction,
  onClick,
  accent,
  label,
}) {
  const a =
    getAccent(accent);

  const left =
    direction === "left";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={[
        "btn btn-circle btn-sm",
        "absolute top-1/2 z-30",
        "-translate-y-1/2",
        left
          ? "left-3"
          : "right-3",
        "shadow-lg backdrop-blur-md",
        "transition-all duration-200",
        "hover:scale-110",
      ].join(" ")}
      style={{
        color: a.hex,

        borderColor:
          `${a.hex}80`,

        backgroundColor:
          "rgba(15,15,18,.82)",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        {left ? (
          <path d="m15 18-6-6 6-6" />
        ) : (
          <path d="m9 18 6-6-6-6" />
        )}
      </svg>
    </button>
  );
}

/* =========================================================
   AUTO CAROUSEL
========================================================= */

function AutoCarousel({ images = [], title, accent = "blue", height = "h-[260px] md:h-[360px]", fit = "contain", arrows = true, dots = true, interval = 3300, padding = true, portraitGallery = false }) {
  const { language } = useLanguage();
  const spanish = language === "es";
  const cleanImages = images.filter(Boolean);
  const [index, setIndex] = useState(0);
  const [revision, setRevision] = useState(0);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === "undefined");
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const ref = useRef(null);
  const timer = useRef(null);
  const count = cleanImages.length;
  const current = count ? index % count : 0;
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.25), {threshold: [0, 0.25]});
    observer.observe(el);
    return () => observer.disconnect();
  }, [count]);
  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    if (!visible || !pageVisible || reduced || keyboardFocus || count < 2) return;
    timer.current = window.setTimeout(() => {
      if (!document.hidden) setIndex(i => (i + 1) % count);
    }, interval);
    return () => window.clearTimeout(timer.current);
  }, [current, revision, visible, pageVisible, reduced, keyboardFocus, count, interval]);
  if (!count) return null;
  // Cancel immediately, including clicks on the currently selected dot.
  const select = (next) => {
    window.clearTimeout(timer.current);
    setIndex(next);
    setRevision(v => v + 1);
  };
  const move = delta => select(i => (i + delta + count) % count);
  return <div ref={ref} role="group" aria-label={title}
    onFocusCapture={e => setKeyboardFocus(e.target.matches(":focus-visible"))}
    onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setKeyboardFocus(false); }}
    onPointerDown={() => setKeyboardFocus(false)}
    className={`relative overflow-hidden ${height}`}>
    <img key={cleanImages[current]} src={cleanImages[current]} loading="lazy" decoding="async" alt={`${title} · ${current + 1}/${count}`} className={`jp-carousel-image absolute inset-0 h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"} ${portraitGallery ? "jp-work-portrait" : padding && fit !== "cover" ? "p-3 sm:p-4" : ""}`} />
    {arrows && count > 1 && <><CarouselArrow direction="left" onClick={() => move(-1)} accent={accent} label={spanish ? "Imagen anterior" : "Previous image"}/><CarouselArrow direction="right" onClick={() => move(1)} accent={accent} label={spanish ? "Imagen siguiente" : "Next image"}/></>}
    {dots && count > 1 && <div className="absolute bottom-2 inset-x-0 z-20 flex flex-wrap justify-center items-center gap-1">
      {cleanImages.map((img,i) => <button key={`${img}-${i}`} type="button" onClick={() => select(i)} aria-label={`${spanish ? "Imagen" : "Image"} ${i+1}`} aria-pressed={i===current} className="grid place-items-center w-6 h-6 rounded-full bg-black/65"><span className={`h-2 rounded-full bg-white ${i===current ? "w-4" : "w-2 opacity-65"}`}/></button>)}
    </div>}
  </div>;
}

/* =========================================================
   FEATURED PROJECT
========================================================= */

function FeaturedProject({
  project,
  reverse = false,
  onOpen,
  mobile = false,
}) {
  const { language } = useLanguage();
  const spanish = language === "es";

  const a =
    getAccent(project.accent);

  const images = [
    project.img,
    ...(project.shots || []),
  ];

  /*
    DESKTOP BADGE POSITION:

    VOLTS + BOING!:
    content left / image right
    => badges left.

    MySpa2:
    image left / content right
    => badges right.
  */

  const badgesLeft = !reverse;

  return (
    <article
      id={`featured-project-${project.id}`}
      className={[
        "relative overflow-hidden scroll-mt-28",
        mobile
          ? "rounded-[1.8rem]"
          : "rounded-[2rem] md:rounded-[2.75rem]",
        "border bg-base-100/75",
        "backdrop-blur-xl shadow-sm",
        a.border,
      ].join(" ")}
    >
      <div
        className={[
          "absolute inset-0",
          "bg-gradient-to-br",
          a.soft,
          "via-transparent to-transparent",
          "pointer-events-none",
        ].join(" ")}
      />

      {/* ===================================================
          BADGES EXTERIORES
      =================================================== */}

      <div
        className={[
          "absolute z-30",

          /*
            Mobile:
            arriba izquierda siempre.
          */
          "left-4 top-4",

          /*
            Desktop:
            VOLTS / BOING! => izquierda.
            MySpa2 => derecha.
          */
          badgesLeft
            ? "md:left-6 md:right-auto md:top-6"
            : "md:left-auto md:right-6 md:top-6",
        ].join(" ")}
      >
        <ProjectBadges
          badges={
            project.badges
          }
          compact
        />
      </div>

      <div
        className={[
          "relative grid",
          mobile
            ? "gap-5 p-5 pt-[72px]"
            : "gap-8 lg:gap-10 p-5 pt-16 md:p-8 md:pt-16 lg:p-10",

          !mobile &&
            (project.id === "volts"
              ? "lg:grid-cols-[1.08fr_0.92fr] items-center"
              : "lg:grid-cols-2 items-center"),

          !mobile &&
          reverse
            ? "lg:[&>*:first-child]:order-2"
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div>
          <p
            className={[
              "uppercase font-bold",
              a.text,

              mobile
                ? "text-[9px] tracking-[0.24em] mb-2"
                : project.id === "volts"
                ? "text-[10px] lg:text-[11px] xl:text-xs tracking-[0.22em] lg:tracking-[0.28em] xl:tracking-[0.32em] mb-3 leading-relaxed max-w-full break-words"
                : "text-xs tracking-[0.35em] mb-3",
            ].join(" ")}
          >
            {project.eyebrow}
          </p>

          <div
            className={[
              "flex items-center",
              mobile
                ? "gap-3 mb-3"
                : "gap-4 mb-4",
            ].join(" ")}
          >
            <ProjectLogo
              project={project}
              size={
                mobile
                  ? "md"
                  : "lg"
              }
            />

            <h3
              className={
                mobile
                  ? "text-2xl font-black tracking-tight leading-none"
                  : "text-3xl md:text-5xl font-black tracking-tight leading-none"
              }
            >
              {project.title}
            </h3>
          </div>

          <p
            className={[
              "opacity-75 leading-relaxed",
              mobile
                ? "text-xs mb-3 line-clamp-3"
                : "text-sm md:text-base mb-5",
            ].join(" ")}
          >
            {project.desc}
          </p>

          <div
            className={[
              "flex flex-wrap",
              mobile
                ? "gap-1.5 mb-4"
                : "gap-2 mb-6",
            ].join(" ")}
          >
            {project.tools
              .slice(
                0,
                mobile
                  ? 5
                  : project.tools
                      .length
              )
              .map(
                (tool) => (
                  <Tag
                    key={tool}
                    tool={tool}
                    accent={
                      project.accent
                    }
                  />
                )
              )}
          </div>

          <div className="flex flex-wrap gap-2">
            <ThemeAction
              onClick={() =>
                onOpen(project)
              }
            >
              {spanish ? "Ver caso de estudio" : "View case study"}
            </ThemeAction>

            {!mobile &&
              project.repo && (
                <ThemeAction
                  href={
                    project.repo
                  }
                >
                  Repo
                </ThemeAction>
              )}
          </div>
        </div>

        <div
          className={[
            "rounded-[1.5rem]",
            "border border-base-300",
            "bg-base-200/40",
            "overflow-hidden",

            mobile
              ? "order-first"
              : "",
          ].join(" ")}
        >
          <AutoCarousel
            images={images}
            title={
              project.title
            }
            accent={
              project.accent
            }
            height={
              mobile
                ? "h-[210px]"
                : "h-[260px] md:h-[360px]"
            }
            arrows={false}
            dots={false}
            fit="contain"
          />
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   MOBILE FEATURED CAROUSEL
   VOLTS / MySpa2 / BOING!

   - Logo selectors choose the featured project
   - Each project has its own automatic image carousel
========================================================= */

function MobileFeaturedCarousel({ projects, onOpen, activeProject, onSelectProject }) {
  const { language } = useLanguage(); const spanish = language === "es";
  if (!projects.length) return null;
  const current = Math.max(0, projects.findIndex(project => project.id === activeProject));
  return <div className="md:hidden" role="group" aria-label={spanish ? "Proyectos destacados" : "Featured projects"}>
    <FeaturedProject key={projects[current].id} project={projects[current]} onOpen={onOpen} mobile />
    <div className="mt-4 flex items-center justify-center gap-3" role="group" aria-label={spanish ? "Elegir proyecto" : "Choose project"}>
      {projects.map((project,i)=><button key={project.id} type="button" className="jp-featured-selector" aria-label={project.title} aria-pressed={i===current} onClick={()=>onSelectProject(project.id)}><img src={project.logo || project.img} alt="" loading="lazy" decoding="async" /></button>)}
    </div>
  </div>;
}

function MoreProjects({
  projects,
  onOpen,
}) {
  const { language } = useLanguage();
  const spanish = language === "es";

  return (
    <div id="project-archive" className="scroll-mt-24 mt-14 md:mt-20">
      <div className="text-center mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-[#0171DC] font-bold mb-3">
          {spanish ? "Archivo de Proyectos" : "Project Archive"}
        </p>

        <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight">
          {spanish
            ? "Proyectos que marcaron mi progreso"
            : "Builds that shaped my progress"}
        </h3>

        <p className="max-w-2xl mx-auto text-sm md:text-base opacity-70 mt-3">
          {spanish
            ? "Una línea del tiempo de proyectos reales, experimentos, sistemas escolares, ideas personales y colaboraciones."
            : "A timeline of real projects, experiments, school systems, personal ideas and collaborations."}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5 items-stretch">
        {projects.map((project) => {
          const a = getAccent(project.accent);

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpen(project)}
              className={[
                "group text-left relative",
                "rounded-[1.4rem] md:rounded-[1.75rem]",
                "border bg-base-100/75 backdrop-blur-xl overflow-hidden",
                "shadow-sm transition-all duration-300 hover:-translate-y-1",
                "h-full flex flex-col",
                a.border,
              ].join(" ")}
            >
              {/* badges */}
              <div className="absolute left-3 top-3 z-30 max-w-[calc(100%-24px)]">
                <ProjectBadges
                  badges={project.badges}
                  compact
                />
              </div>

              {/* visual OG */}
              <div className={`relative w-full aspect-[4/3] overflow-hidden grid place-items-center shrink-0 bg-base-200/50 isolate ${project.themedLogo ? "jp-portfolio-card-visual" : ""}`}>
                {/* base rellena completa */}
                {!project.themedLogo && <div className="absolute inset-0 bg-base-200/50" />}

                {/* gradiente OG, pero ahora sí rellena todo */}
                {!project.themedLogo && <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `linear-gradient(
                      135deg,
                      ${a.hex}26 0%,
                      ${a.hex}12 38%,
                      rgba(15, 23, 42, 0.28) 68%,
                      rgba(15, 23, 42, 0.46) 100%
                    )`,
                  }}
                />}

                {project.themedLogo ? <span className="jp-archive-brand"><BrandMark /></span> : <img loading="lazy" decoding="async"
                  src={project.logo || project.img}
                  alt={project.title}
                  className={[
                    "absolute inset-0 z-10 h-full w-full object-contain",
                    "transition-transform duration-500 group-hover:scale-105",
                    project.id === "appmedik"
                      ? "p-3 scale-[1.15]"
                      : "p-6 md:p-8",
                  ].join(" ")}
                />}

                {!project.themedLogo && <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />}

                <span
                  className={[
                    "absolute z-20 bottom-3 left-3 rounded-full border bg-black/85 text-white px-2.5 py-1 text-[11px] font-bold",
                    a.border,
                  ].join(" ")}
                >
                  {project.year}
                </span>
              </div>

              {/* content */}
              <div className="p-3 md:p-5 flex flex-1 flex-col">
                <p
                  className={[
                    "text-[9px] md:text-[10px] uppercase tracking-[0.22em] font-bold mb-2",
                    a.text,
                  ].join(" ")}
                >
                  {project.eyebrow}
                </p>

                <h4 className="font-extrabold text-sm md:text-lg leading-tight">
                  {project.title}
                </h4>

                <p className="text-xs md:text-sm opacity-70 mt-2 leading-relaxed line-clamp-3">
                  {project.desc}
                </p>

                <div className="hidden md:flex flex-wrap gap-2 mt-auto pt-4">
                  {project.tools.slice(0, 3).map((tool) => (
                    <Tag
                      key={tool}
                      tool={tool}
                      accent={project.accent}
                    />
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   DESKTOP BRAND PANEL
========================================================= */

function DesktopBrandPanel({
  project,
}) {
  const { language } = useLanguage();
  const spanish = language === "es";

  const a =
    getAccent(project.accent);

  return (
    <div
      className={[
        "relative hidden lg:flex",
        "h-full flex-col",
        "items-center",
        "justify-center",
        "overflow-hidden",
        "text-center",
        "bg-gradient-to-br",
        a.gradient,
        project.themedLogo ? "jp-portfolio-brand-panel" : "",
      ].join(" ")}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)",
          backgroundSize:
            "42px 42px",
        }}
      />

      <span className="absolute right-6 top-6 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs font-bold text-white/70 backdrop-blur">
        {project.year}
      </span>

      <div className="relative z-10 flex flex-col items-center px-8">
        <ProjectLogo
          project={project}
          size="hero"
        />

        <p
          className={[
            "mt-7 max-w-[300px]",
            "text-[11px]",
            "xl:text-xs",
            "font-black uppercase",
            "tracking-[0.28em]",
            a.text,
          ].join(" ")}
        >
          {project.eyebrow}
        </p>

        <h3 className="mt-3 text-4xl xl:text-[46px] font-black text-white tracking-tight leading-none">
          {project.title}
        </h3>

        {project.archive && (
          <span className="mt-5 badge badge-outline border-white/30 text-white/70">
            {spanish ? "Proyecto archivado" : "Archived Build"}
          </span>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   DESKTOP PROJECT CAROUSEL
========================================================= */

function DesktopProjectCarousel({
  project,
}) {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-base-300 bg-base-200/35">
      <AutoCarousel
        images={project.shots?.length ? project.shots : [project.img]}
        title={`${project.title} ${project.illustratedCover ? "project cover" : "screenshots"}`}
        accent={
          project.accent
        }
        height="h-full"
        fit="contain"
        arrows
        dots
        interval={3400}
        portraitGallery={project.themedLogo}
        padding
      />
    </div>
  );
}

/* =========================================================
   DESKTOP PROJECT CONTENT
========================================================= */

function BoingVideo({ project }) {
  const { language } = useLanguage();
  if (project.id !== "boing" || !import.meta.env.VITE_BOING_VIDEO_AVAILABLE) return null;
  return <div className="mt-3 shrink-0"><details className="rounded-xl border border-base-300 p-2"><summary className="cursor-pointer font-bold text-sm">{language === "es" ? "Ver gameplay de la beta" : "Watch beta gameplay"}</summary><VisibleAutoplayVideo className="mt-2 w-full max-h-[34vh] bg-black rounded-lg" poster={project.img} src="/img/work/boing/boing-gameplay.mp4" /></details></div>;
}

function PortfolioIdentity({ project }) {
  const { language } = useLanguage();
  if (project.id !== "portfolio") return null;
  const logos = [["VOLTS", ASSETS.volts], ["MySpa2", ASSETS.myspa2], ["BOING", ASSETS.boing], ["EcoReco", ASSETS.ecoReco]];
  return <section className="mt-4 shrink-0" aria-label={language === "es" ? "Identidades creativas" : "Creative identities"}>
    <h4 className="text-xs font-black uppercase tracking-wider opacity-75">{language === "es" ? "Mis proyectos & música" : "My projects & music"}</h4>
    <div className="jp-identity-grid mt-2">
      {logos.map(([name, logo]) => <div className="jp-identity-tile" key={name}><img src={logo} alt="" loading="lazy" decoding="async"/><span>{name}</span></div>)}
      <div className="jp-identity-tile"><BrandMark music label="Jeypeeh Music"/><span>Music</span></div>
      <div className="jp-identity-tile"><img src={ASSETS.musicCover} alt="" loading="lazy" decoding="async"/><span>febdiss</span></div>
    </div>
  </section>;
}

function DesktopProjectContent({
  project,
}) {
  const { language } = useLanguage();
  const spanish = language === "es";

  const a =
    getAccent(project.accent);

  return (
    <div className="hidden lg:flex h-full min-h-0 flex-col p-6 xl:p-7 overflow-y-auto overscroll-contain">
      <div className="shrink-0 pr-8">
        <p
          className={[
            "text-[10px]",
            "uppercase",
            "tracking-[0.22em]",
            "font-black",
            a.text,
          ].join(" ")}
        >
          {spanish ? "Resumen del proyecto" : "Project overview"}
        </p>

        <p className="mt-2 text-[12px] xl:text-[13px] leading-relaxed opacity-80">
          {project.story}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tools.map(
            (tool) => (
              <Tag
                key={tool}
                tool={tool}
                accent={
                  project.accent
                }
              />
            )
          )}
        </div>

        {project.highlights
          ?.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.highlights.map(
              (item) => (
                <span
                  key={item}
                  className={[
                    "badge badge-sm",
                    "border",
                    "text-[10px]",
                    "font-bold",
                    a.border,
                    a.bg,
                    a.text,
                  ].join(" ")}
                >
                  {item}
                </span>
              )
            )}
          </div>
        )}
      </div>

      {project.illustratedCover && <p className="mt-3 text-xs opacity-70">{spanish ? "Portada ilustrada del proyecto. Capturas reales pendientes." : "Illustrated project cover. Actual screenshots pending."}</p>}
      <BoingVideo project={project} />
      <PortfolioIdentity project={project} />
      {!project.archive && (project.shots?.length > 0 || project.img) && (
        <div className={`mt-4 flex-1 ${project.themedLogo ? "min-h-[340px]" : "min-h-[220px]"}`}>
          <DesktopProjectCarousel
            project={
              project
            }
          />
        </div>
      )}

      {project.archive && (
        <div className="mt-4 min-h-0 flex-1 flex items-center">
          <div className="w-full rounded-2xl border border-base-300 bg-base-200/35 p-5">
            <p
              className={[
                "text-[10px]",
                "font-black uppercase",
                "tracking-[0.2em]",
                a.text,
              ].join(" ")}
            >
              {spanish ? "Archivo del proyecto" : "Project archive"}
            </p>

            <p className="mt-2 text-xs opacity-65 leading-relaxed">
              {spanish
                ? "Las capturas originales y los archivos del repositorio ya no están disponibles. Este proyecto sigue formando parte de mi trayectoria de desarrollo y representa las bases que después evolucionaron hacia sistemas más completos."
                : "Original screenshots and repository files are no longer available. This build remains part of my development timeline and represents the foundations that later evolved into more complete systems."}
            </p>
          </div>
        </div>
      )}

      <div className="mt-3 shrink-0 flex gap-2">
        {project.repo && (
          <ThemeAction
            href={
              project.repo
            }
          >
            Repo
          </ThemeAction>
        )}

        {project.live && (
          <ThemeAction
            href={
              project.live
            }
          >
            Live
          </ThemeAction>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   MOBILE VISUAL
========================================================= */

function MobileVisual({
  project,
}) {
  const a =
    getAccent(project.accent);

  if (project.archive) {
    return (
      <div
        className={[
          "relative h-[205px]",
          "overflow-hidden",
          "bg-gradient-to-br",
          a.gradient,
        ].join(" ")}
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)",
            backgroundSize:
              "34px 34px",
          }}
        />

        <span className="absolute bottom-3 right-4 z-20 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-[10px] font-bold text-white/75">
          {project.year}
        </span>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <ProjectLogo
            project={project}
            size="lg"
          />

          <p className="mt-3 text-[8px] font-black uppercase tracking-[0.2em] text-white/65">
            {project.eyebrow}
          </p>

          <h3 className="mt-1 text-xl font-black text-white">
            {project.title}
          </h3>
        </div>
      </div>
    );
  }

  const visualImages = [
    project.img,
    ...(project.shots || []),
  ];

  return (
    <div
      className={[
        project.themedLogo ? "relative h-[360px] sm:h-[420px]" : "relative h-[235px]",
        "overflow-hidden",
        "bg-gradient-to-br",
        a.gradient,
        project.themedLogo ? "jp-portfolio-brand-panel" : "",
      ].join(" ")}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)",
          backgroundSize:
            "34px 34px",
        }}
      />

      <div className="absolute left-4 top-4 z-30 flex items-center gap-2.5">
        <ProjectLogo
          project={project}
          size="md"
        />

        <div>
          <p className="text-[7px] font-black uppercase tracking-[0.17em] text-white/70">
            {project.eyebrow}
          </p>

          <h3 className="mt-0.5 text-base font-black text-white">
            {project.title}
          </h3>
        </div>
      </div>

      <span className="absolute bottom-3 right-3 z-40 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[9px] font-bold text-white/80">
        {project.year}
      </span>

      <div className="absolute inset-x-3 bottom-7 top-[67px] overflow-hidden rounded-[1.25rem] border border-white/15 bg-black/20">
        <AutoCarousel
          images={
            visualImages
          }
          title={
            project.title
          }
          accent={
            project.accent
          }
          height="h-full"
          fit="contain"
          arrows
          dots
          portraitGallery={project.themedLogo}
          padding
        />
      </div>
    </div>
  );
}

/* =========================================================
   MOBILE CONTENT
========================================================= */

function MobileProjectContent({
  project,
}) {
  const { language } = useLanguage();
  const spanish = language === "es";

  const a =
    getAccent(project.accent);

  return (
    <div className="lg:hidden p-4">
      <p
        className={[
          "text-[9px]",
          "font-black uppercase",
          "tracking-[0.2em]",
          a.text,
        ].join(" ")}
      >
        {spanish ? "Resumen del proyecto" : "Project overview"}
      </p>

      <p className="mt-2 text-[11px] sm:text-xs opacity-75 leading-relaxed">
        {project.story}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.tools.map(
          (tool) => (
            <Tag
              key={tool}
              tool={tool}
              accent={
                project.accent
              }
            />
          )
        )}
      </div>

      {project.highlights
        ?.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.highlights.map(
            (item) => (
              <span
                key={item}
                className={[
                  "badge badge-sm",
                  "border",
                  "text-[9px]",
                  "font-bold",
                  a.border,
                  a.bg,
                  a.text,
                ].join(" ")}
              >
                {item}
              </span>
            )
          )}
        </div>
      )}

      {project.illustratedCover && <p className="mt-3 text-xs opacity-70">{spanish ? "Portada ilustrada del proyecto. Capturas reales pendientes." : "Illustrated project cover. Actual screenshots pending."}</p>}
      <BoingVideo project={project} />
      <PortfolioIdentity project={project} />
      {(project.repo ||
        project.live) && (
        <div className="mt-3 flex gap-2">
          {project.repo && (
            <ThemeAction
              href={
                project.repo
              }
            >
              Repo
            </ThemeAction>
          )}

          {project.live && (
            <ThemeAction
              href={
                project.live
              }
            >
              Live
            </ThemeAction>
          )}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   VOLTS VIDEO CAROUSEL
========================================================= */

function VisibleAutoplayVideo({ src, className, onEnded, poster }) {
  const ref = useRef(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = !window.IntersectionObserver;
    let manuallyPaused = false;
    let requestedPause = false;
    const sync = () => {
      if (!visible || document.hidden || reduced) {
        if (!video.paused) { requestedPause = true; video.pause(); }
      } else if (!manuallyPaused && video.paused && !video.ended) {
        video.muted = true;
        video.play().catch(() => {});
      }
    };
    const pause = () => { if (requestedPause) requestedPause = false; else if (!video.ended) manuallyPaused = true; };
    const play = () => { manuallyPaused = false; };
    const observer = window.IntersectionObserver ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio >= 0.25; sync(); }, { threshold: [0, 0.25] }) : null;
    observer?.observe(video);
    video.addEventListener("pause", pause);
    video.addEventListener("play", play);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => { observer?.disconnect(); document.removeEventListener("visibilitychange", sync); video.removeEventListener("pause", pause); video.removeEventListener("play", play); video.pause(); };
  }, [src, reduced]);
  return <video ref={ref} src={src} poster={poster} controls muted playsInline preload="metadata" className={className} onEnded={onEnded}/>;
}

function VoltsVideoCarousel({
  videos,
}) {
  const [index, setIndex] =
    useState(0);

  const current =
    videos[index];

  const previous = () => {
    setIndex(
      (currentIndex) =>
        currentIndex === 0
          ? videos.length - 1
          : currentIndex - 1
    );
  };

  const next = () => {
    setIndex(
      (currentIndex) =>
        (currentIndex + 1) %
        videos.length
    );
  };

  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-green-500/30 bg-black">
      <VisibleAutoplayVideo key={current.src} src={current.src} onEnded={next} className="h-full w-full object-contain" />

      <span className="absolute left-3 top-3 badge badge-neutral badge-sm">
        {current.title}
      </span>

      <CarouselArrow
        direction="left"
        onClick={previous}
        accent="green"
        label="Previous video"
      />

      <CarouselArrow
        direction="right"
        onClick={next}
        accent="green"
        label="Next video"
      />

      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
        {videos.map(
          (
            video,
            dotIndex
          ) => (
            <button
              key={video.src}
              type="button"
              aria-label={video.title}
              aria-pressed={dotIndex === index}
              onClick={() =>
                setIndex(
                  dotIndex
                )
              }
              className={[
                "h-1.5",
                "rounded-full",
                "bg-white",

                dotIndex ===
                index
                  ? "w-6"
                  : "w-1.5 opacity-40",
              ].join(" ")}
            />
          )
        )}
      </div>
    </div>
  );
}

/* =========================================================
   VOLTS MOBILE
========================================================= */

function VoltsMobile({
  project,
}) {
  const { language } = useLanguage();
  const spanish = language === "es";

  const robot = project.videos?.[0];
  const app = project.videos?.[1];
  const web = project.videos?.[2];

  const media = [
    app && {
      type: "video",
      ...app,
    },

    robot && {
      type: "video",
      ...robot,
    },

    {
      type: "image",
      title: spanish ? "Póster VOLTS" : "VOLTS Poster",
      src:
        project.modalHero,
    },

    web && {
      type: "video",
      ...web,
    },

    {
      type: "image",
      title: spanish ? "Robot VOLTS" : "VOLTS Robot",
      src: project.img,
    },

    ...(project.shots || []).map(
      (
        src,
        index
      ) => ({
        type: "image",
        title: `${spanish ? "Robot VOLTS" : "VOLTS Robot"} ${
          index + 2
        }`,
        src,
      })
    ),
  ].filter(Boolean);

  const [index, setIndex] =
    useState(0);

  const current =
    media[index];

  const previous = () => {
    setIndex(
      (currentIndex) =>
        currentIndex === 0
          ? media.length - 1
          : currentIndex - 1
    );
  };

  const mediaCount = media.length;
  const next = useCallback(() => {
    setIndex((currentIndex) => (currentIndex + 1) % mediaCount);
  }, [mediaCount]);

  useEffect(() => {
    if (
      current.type !== "image"
    ) {
      return undefined;
    }

    const timer =
      window.setTimeout(
        next,
        3500
      );

    return () =>
      window.clearTimeout(
        timer
      );
  }, [index, current.type, next]);

  return (
    <div className="lg:hidden">
      <div className="relative overflow-hidden bg-[#08291d] px-4 pb-4 pt-4 text-white">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)",
            backgroundSize:
              "34px 34px",
          }}
        />

        <div className="relative z-10 pr-9">
          <div className="flex items-center gap-3">
            <ProjectLogo
              project={project}
              size="lg"
            />

            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.18em] text-green-400">
                {
                  project.eyebrow
                }
              </p>

              <h3 className="mt-1 text-2xl font-black">
                {project.title}
              </h3>
            </div>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-white/75 line-clamp-4">
            {project.story}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tools
              .slice(0, 7)
              .map(
                (tool) => (
                  <span
                    key={tool}
                    className="badge badge-sm border-green-400/30 bg-green-400/10 text-[9px] font-bold text-green-300"
                  >
                    {tool}
                  </span>
                )
              )}
          </div>
        </div>
      </div>

      <div className="bg-base-200 p-3">
        <div className="relative h-[275px] overflow-hidden rounded-[1.5rem] border border-base-300 bg-base-100">
          {current.type ===
          "video" ? (
            <VisibleAutoplayVideo key={current.src} src={current.src} onEnded={next} className="h-full w-full object-contain bg-black" />
          ) : (
            <img loading="lazy" decoding="async"
              key={
                current.src
              }
              src={
                current.src
              }
              alt={
                current.title
              }
              className="h-full w-full object-contain p-2"
            />
          )}

          <span className="absolute left-3 top-3 badge badge-neutral badge-sm">
            {current.title}
          </span>

          <CarouselArrow
            direction="left"
            onClick={
              previous
            }
            accent="green"
            label={spanish ? "Media anterior" : "Previous media"}
          />

          <CarouselArrow
            direction="right"
            onClick={next}
            accent="green"
            label={spanish ? "Media siguiente" : "Next media"}
          />

          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {media.map(
              (
                item,
                mediaIndex
              ) => (
                <button
                  key={`${item.src}-${mediaIndex}`}
                  type="button"
                  aria-label={item.title}
                  aria-pressed={mediaIndex === index}
                  onClick={() =>
                    setIndex(
                      mediaIndex
                    )
                  }
                  className={[
                    "h-1.5",
                    "rounded-full",
                    "bg-white",

                    mediaIndex ===
                    index
                      ? "w-6"
                      : "w-1.5 opacity-40",
                  ].join(" ")}
                />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   VOLTS DESKTOP
========================================================= */

function VoltsDesktop({
  project,
}) {
  const { language } = useLanguage();
  const spanish = language === "es";

  const a =
    getAccent(project.accent);

  return (
    <div className="hidden lg:grid h-full grid-cols-[42%_58%]">
      <div className="relative overflow-hidden bg-[#08291d]">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)",

            backgroundSize:
              "38px 38px",
          }}
        />

        <div className="absolute left-6 top-6 z-20 flex items-center gap-3">
          <ProjectLogo
            project={project}
            size="lg"
          />

          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-green-400">
              {project.eyebrow}
            </p>

            <h3 className="mt-1 text-2xl font-black text-white">
              {project.title}
            </h3>
          </div>
        </div>

        <span className="absolute right-6 top-6 z-20 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-xs font-bold text-white/70">
          {project.year}
        </span>

        <img loading="lazy" decoding="async"
          src={
            project.modalHero
          }
          alt="VOLTS poster"
          className="h-full w-full object-contain px-3 pb-4 pt-24"
        />
      </div>

      <div className="h-full min-h-0 flex flex-col p-6 xl:p-7 overflow-y-auto">
        <div className="shrink-0">
          <p
            className={[
              "text-[10px]",
              "font-black uppercase",
              "tracking-[0.2em]",
              a.text,
            ].join(" ")}
          >
            {spanish ? "Resumen del proyecto" : "Project overview"}
          </p>

          <p className="mt-2 text-[12px] xl:text-[13px] opacity-75 leading-relaxed">
            {project.story}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tools.map(
              (tool) => (
                <Tag
                  key={tool}
                  tool={tool}
                  accent={
                    project.accent
                  }
                />
              )
            )}
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.highlights.map(
              (item) => (
                <span
                  key={item}
                  className={[
                    "badge badge-sm",
                    "border",
                    "text-[10px]",
                    "font-bold",
                    a.border,
                    a.bg,
                    a.text,
                  ].join(" ")}
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-4 min-h-[240px] flex-1">
          <VoltsVideoCarousel
            videos={
              project.videos
            }
          />
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   PROJECT MODAL
========================================================= */

function ProjectModal({
  project,
  onClose,
}) {
  const { language } = useLanguage();
  const spanish = language === "es";

  const desktop = useMediaQuery("(min-width: 1024px)");
  const dialogRef = useDialogFocus(Boolean(project), onClose);

  if (!project) {
    return null;
  }

  const isVolts =
    project.id === "volts";

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-2 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      ref={dialogRef}
    >
      <div
        className={[
          "relative w-full",
          "max-w-5xl",
          "overflow-hidden",
          "rounded-[1.75rem]",
          "lg:rounded-[2rem]",
          "border",
          "border-base-300",
          "bg-base-100",
          "shadow-2xl",
          "animate-modal-pop",
          "max-h-[94dvh]",
          "lg:h-[90dvh]",
        ].join(" ")}
        onClick={(
          event
        ) =>
          event.stopPropagation()
        }
      >
        <button
          type="button"
          onClick={onClose}
          className={[
            "btn btn-sm",
            "btn-circle",
            "btn-outline",
            "btn-error",
            "absolute",
            "right-3 top-3",
            "lg:right-4",
            "lg:top-4",
            "z-50",
            "bg-base-100/90",
            "backdrop-blur",
          ].join(" ")}
          aria-label={spanish ? "Cerrar modal" : "Close modal"}
        >
          ✕
        </button>

        <div className="max-h-[94dvh] overflow-y-auto overscroll-contain lg:h-full lg:max-h-none lg:overflow-hidden">
        {isVolts ? (
          desktop ? <VoltsDesktop project={project}/> : <VoltsMobile project={project}/>
        ) : (
          !desktop ? <div className="lg:hidden">
              <MobileVisual
                project={project}
              />

              <MobileProjectContent
                project={project}
              />
            </div> : <div className="hidden lg:grid h-full grid-cols-[38%_62%] overflow-hidden">
              <DesktopBrandPanel
                project={project}
              />

              <DesktopProjectContent
                project={project}
              />
            </div>
        )}
        </div>
      </div>
    </div>,
    document.body
  );
}

/* =========================================================
   MUSIC
========================================================= */

function MusicPage() {
  const { language } = useLanguage();
  const spanish = language === "es";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-red-500 font-bold mb-3">
          {spanish ? "Música" : "Music"}
        </p>

        <div className="mx-auto mb-4 h-16 w-16 rounded-2xl border border-base-300 bg-base-200/60 p-2"><BrandMark music label="Jeypeeh Music" /></div>
        <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight">
          {spanish ? "Lado creativo" : "Creative side"}
        </h3>

        <p className="max-w-2xl mx-auto text-sm md:text-base opacity-70 mt-3">
          {spanish
            ? "Un espacio minimalista para beats e ideas fuera del código."
            : "A minimal space for beats and ideas outside code."}
        </p>
      </div>

      <div className="rounded-[2rem] md:rounded-[2.75rem] border border-base-300 bg-base-100/75 backdrop-blur-xl overflow-hidden shadow-sm">
        <div className="grid md:grid-cols-[42%_1fr]">
          <div className="relative min-h-[280px] bg-base-200 overflow-hidden">
            <img loading="lazy" decoding="async"
              src="/img/music/febdiss-cover.webp"
              alt="febdiss cover"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            <div className="absolute bottom-5 left-5">
              <span className="badge badge-outline border-[#0171DC] text-[#0171DC] bg-black/30">
                febdiss
              </span>
            </div>
          </div>

          <div className="p-6 md:p-8 flex flex-col justify-center">
            <div className="text-xs opacity-60 mb-2">
              2026
            </div>

            <h4 className="text-3xl md:text-5xl font-black tracking-tight">
              febdiss
            </h4>

            <div className="mt-7 rounded-2xl border border-base-300 bg-base-200/40 p-4">
              <audio
                controls
                preload="metadata"
                className="w-full"
              >
                <source
                  src="/music/febdiss.mp3"
                  type="audio/mpeg"
                />

                {spanish
                  ? "Tu navegador no soporta audio."
                  : "Your browser does not support audio."}
              </audio>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN
========================================================= */

export default function WorkSection({ requestedProject, onRequestHandled } = {}) {
  const desktop = useMediaQuery("(min-width: 768px)");
  const { language } = useLanguage();
  const spanish = language === "es";

  const localizedProjects = useMemo(
    () => projects.map((project) => localizeProject(project, spanish)),
    [spanish]
  );

  const localizedMoreProjects = useMemo(
    () => moreProjects.map((project) => localizeProject(project, spanish)),
    [spanish]
  );

  const [
    activeTab,
    setActiveTab,
  ] = useState("dev");

  const [
    selectedProject,
    setSelectedProject,
  ] = useState(null);

  const [activeFeaturedProject, setActiveFeaturedProject] = useState("volts");
  const [scrollTarget, setScrollTarget] = useState(null);

  const closeProject = useCallback(() => setSelectedProject(null), []);
  const [searchParams] =
    useSearchParams();

  useEffect(() => {
    const tab =
      searchParams.get("tab");

    if (
      tab === "music"
    ) {
      setActiveTab(
        "music"
      );
    }

    if (
      tab === "dev"
    ) {
      setActiveTab(
        "dev"
      );
    }
  }, [searchParams]);

  const featuredProjects =
    useMemo(
      () =>
        localizedProjects.filter(
          (project) =>
            project.featured
        ),
      [localizedProjects]
    );

  useEffect(() => {
    if (!requestedProject) return;
    const target = featuredProjects.find(project => project.id === requestedProject);
    if (target) {
      setActiveTab("dev");
      setActiveFeaturedProject(target.id);
      setScrollTarget(`featured-project-${target.id}`);
    } else if (requestedProject === "__archive__") {
      setActiveTab("dev");
      setScrollTarget("project-archive");
    } else {
      onRequestHandled?.();
    }
  }, [requestedProject, featuredProjects, onRequestHandled]);

  useEffect(() => {
    if (!scrollTarget || activeTab !== "dev") return;
    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        const target = document.getElementById(scrollTarget);
        if (!target) return;
        target.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        setScrollTarget(null);
        onRequestHandled?.();
      });
    });
    return () => { cancelAnimationFrame(firstFrame); cancelAnimationFrame(secondFrame); };
  }, [scrollTarget, activeTab, activeFeaturedProject, desktop, onRequestHandled]);

  return (
    <Section>
      <div className="max-w-6xl mx-auto px-1 md:px-4">
        <div className="text-center mb-10 md:mb-14">
          <p className="text-xs uppercase tracking-[0.35em] text-[#0171DC] font-bold mb-3">
            {spanish ? "Proyectos" : "Work"}
          </p>

          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            {spanish
              ? "Mis proyectos más recientes con identidad de producto."
              : "Most recent builds with product identity."}
          </h2>

          <p className="max-w-3xl mx-auto text-sm md:text-base opacity-70 mt-4 leading-relaxed">
            {spanish
              ? "Una selección de mis proyectos más nuevos y sólidos, seguida por los proyectos que marcaron mi progreso como desarrollador."
              : "A curated view of my newest and strongest builds first, followed by the projects that shaped my progress as a developer."}
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-full border border-base-300 bg-base-100/75 backdrop-blur-xl p-1 shadow-sm">
            <button
              type="button"
              onClick={() =>
                setActiveTab(
                  "dev"
                )
              }
              className={[
                "px-5 md:px-7 py-3",
                "rounded-full",
                "text-sm font-bold",
                "transition-all",
                "border",

                activeTab ===
                "dev"
                  ? "bg-[#0171DC] border-[#0171DC] text-white"
                  : "border-transparent text-[#0171DC] bg-[#0171DC]/10",
              ].join(" ")}
            >
              {spanish ? "Desarrollo" : "Dev Work"}
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveTab(
                  "music"
                )
              }
              className={[
                "px-5 md:px-7 py-3",
                "rounded-full",
                "text-sm font-bold",
                "transition-all",
                "border",

                activeTab ===
                "music"
                  ? "bg-red-500 border-red-500 text-white"
                  : "border-transparent text-red-500 bg-red-500/10",
              ].join(" ")}
            >
              {spanish ? "Música" : "Music"}
            </button>
          </div>
        </div>

        {activeTab ===
        "dev" ? (
          <>
            {/* ===============================================
                MOBILE:
                FEATURED PROJECTS = ONE CAROUSEL
            =============================================== */}

            {!desktop && <MobileFeaturedCarousel
              activeProject={activeFeaturedProject}
              onSelectProject={setActiveFeaturedProject}
              projects={
                featuredProjects
              }
              onOpen={
                setSelectedProject
              }
            />}

            {/* ===============================================
                TABLET + DESKTOP:
                FEATURED CARDS
            =============================================== */}

            {desktop && <div className="hidden md:block space-y-6 md:space-y-8">
              {featuredProjects.map(
                (
                  project,
                  index
                ) => (
                  <FeaturedProject
                    key={
                      project.id
                    }
                    project={
                      project
                    }
                    reverse={
                      index %
                        2 !==
                      0
                    }
                    onOpen={
                      setSelectedProject
                    }
                  />
                )
              )}
            </div>}

            <MoreProjects
              projects={localizedMoreProjects}
              onOpen={
                setSelectedProject
              }
            />
          </>
        ) : (
          <MusicPage />
        )}
      </div>

      <ProjectModal
        project={
          selectedProject
        }
        onClose={closeProject}
      />
    </Section>
  );
}
