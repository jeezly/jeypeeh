import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

const softSkillColors = [["#946000", "#f5c66b"], ["#075985", "#7dd3fc"], ["#166534", "#86efac"], ["#6d28a8", "#c4b5fd"], ["#0f766e", "#5eead4"], ["#a21caf", "#f0abfc"], ["#9a3412", "#fdba74"], ["#334155", "#cbd5e1"], ["#3f6212", "#bef264"], ["#4338ca", "#a5b4fc"], ["#047857", "#6ee7b7"], ["#92400e", "#fcd34d"], ["#b91c1c", "#fca5a5"], ["#be185d", "#f9a8d4"], ["#0369a1", "#7dd3fc"], ["#0e7490", "#67e8f9"], ["#9f1239", "#fda4af"], ["#1d4ed8", "#93c5fd"], ["#7e22ce", "#d8b4fe"], ["#c2410c", "#fdba74"]];

function SkillGrid({ items, compact = false }) {
  return (
    <div
      className={[
        "grid gap-3",
        compact
          ? "grid-cols-3"
          : "grid-cols-3 sm:grid-cols-4 xl:grid-cols-5",
      ].join(" ")}
    >
      {items.map((it) => (
        <div
          key={`${it.name}-${it.img}`}
          className="group rounded-2xl border border-base-300 bg-base-200/35 p-3 md:p-4 flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-1 hover:bg-base-200"
        >
          <img loading="lazy" decoding="async"
            src={`/img/${it.img}`}
            alt=""
            className="w-9 h-9 md:w-11 md:h-11 object-contain mb-3 transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          <h4 className="text-[11px] md:text-xs font-bold leading-tight">
            {it.name}
          </h4>
        </div>
      ))}
    </div>
  );
}

function CategoryBlock({ group, compact = false }) {
  return (
    <div className="mb-8 last:mb-0">
      <div className="mb-4">
        <div className={`text-sm font-bold ${group.accent}`}>
          {group.title}
        </div>

        <p className="text-xs opacity-65 mt-1">{group.description}</p>
      </div>

      <SkillGrid items={group.items} compact={compact} />
    </div>
  );
}

export default function SkillsSection() {
  const { language } = useLanguage();
  const spanish = language === "es";

  const ref = useRef(null);

  const [visible, setVisible] = useState(false);
  const [activeGroup, setActiveGroup] = useState("languages");
  const [mobileDetail, setMobileDetail] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setVisible(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const baseGroups = useMemo(
    () => [
      {
        id: "languages",
        title: spanish ? "Lenguajes" : "Languages",
        description: spanish
          ? "Lenguajes principales que utilizo o que actualmente estoy aprendiendo para proyectos web, móviles, escolares y backend."
          : "Core languages I use or I’m currently learning for web, mobile, school, and backend projects.",
        accent: "text-yellow-500",
        border: "border-yellow-400",
        items: [
          { name: "Java", img: "java.png" },
          { name: "Python", img: "python.png" },
          { name: "HTML5", img: "html5.png" },
          { name: "CSS3", img: "css3.png" },
          { name: "JavaScript", img: "javascript.png" },
          { name: "Ruby", img: "ruby.png" },
          { name: "C#", img: "csharp.png" },
          { name: "Kotlin", img: "kotlin.png" },
          { name: "Dart", img: "skills/dart.svg" },
          { name: "GDScript", img: "skills/gdscript.svg" },
        ],
      },
      {
        id: "web",
        title: "Web & Frontend",
        description: spanish
          ? "Frameworks de interfaz, librerías de componentes y herramientas de estilos para interfaces responsivas modernas."
          : "UI frameworks, component libraries, and styling tools for modern responsive interfaces.",
        accent: "text-cyan-500",
        border: "border-cyan-400",
        items: [
          { name: "React", img: "React.png" },
          { name: "Angular", img: "skills/angular.svg" },
          { name: "PWA", img: "skills/pwa.svg" },
          { name: "Responsive UI", img: "skills/responsive.svg" },
          { name: "Tailwind CSS", img: "tailwind.png" },
          { name: "DaisyUI", img: "daisyui.png" },
          { name: "Flowbite", img: "flowbite.png" },
          { name: "Bootstrap", img: "bootstrap.png" },
          { name: "Font Awesome", img: "fontawesome.png" },
          { name: "JavaFX", img: "javafx.png" },
        ],
      },
      {
        id: "backend",
        title: "Backend",
        description: spanish
          ? "Herramientas backend que he utilizado para APIs, lógica del servidor y sistemas conectados a bases de datos."
          : "Backend tools I have used for APIs, server-side logic, and database-connected systems.",
        accent: "text-green-500",
        border: "border-green-400",
        items: [
          { name: "Node.js", img: "nodejs.png" },
          { name: "Express", img: "skills/express.svg" },
          { name: "ASP.NET Core", img: "dotnet.png" },
          { name: "Zod", img: "skills/zod.svg" },
          { name: "JWT / RBAC", img: "skills/auth.svg" },
          { name: "Flask", img: "flask.png" },
          { name: "SQLAlchemy", img: "sqlalchemy.png" },
          { name: "Jakarta EE", img: "jakartaee.png" },
          { name: "JDBC", img: "jdbc.png" },
        ],
      },
      {
        id: "data",
        title: spanish ? "Datos & Almacenamiento" : "Data & Storage",
        description: spanish
          ? "Bases de datos, formatos de datos, exportaciones y prácticas de recuperación con las que he trabajado."
          : "Databases, data formats, exports, and recovery practices I’ve worked with.",
        accent: "text-emerald-500",
        border: "border-emerald-400",
        items: [
          { name: "MySQL", img: "mysql.png" },
          { name: "MongoDB", img: "mongodb.png" },
          { name: "MongoDB Compass", img: "mongodb.png" },
          { name: "ETL", img: "skills/etl.svg" },
          { name: "PyMongo", img: "mongodb.png" },
          { name: "PyMySQL", img: "pymysql.png" },
          { name: "JSON", img: "json.png" },
          { name: "REST APIs", img: "restapis.png" },
          { name: "DB Export", img: "dbexport.png" },
          { name: "DB Recovery", img: "dbrecovery.png" },
        ],
      },
      {
        id: "mobile",
        title: spanish ? "Móvil" : "Mobile",
        description: spanish
          ? "Herramientas de desarrollo móvil que utilizo para Android y prototipos de aplicaciones."
          : "Mobile development tools I use for Android and mobile app prototypes.",
        accent: "text-lime-500",
        border: "border-lime-400",
        items: [
          { name: "Android Studio", img: "androidstudio.png" },
          { name: "Kotlin", img: "kotlin.png" },
          { name: "Metro", img: "metro.png" },
          { name: "Flutter", img: "skills/flutter.svg" },
          { name: "Dart", img: "skills/dart.svg" },
        ],
      },
      {
        id: "game",
        title: spanish ? "Videojuegos" : "Game Development",
        description: spanish
          ? "Tecnologías y fundamentos que estoy desarrollando con mi primera beta jugable, BOING: escenas 3D, señales, físicas, interfaces y exportación."
          : "Technologies and fundamentals I am building through my first playable beta, BOING: 3D scenes, signals, physics, UI and export.",
        accent: "text-amber-500",
        border: "border-amber-400",
        items: [
          { name: "Godot", img: "skills/godot.svg" },
          { name: "GDScript", img: "skills/gdscript.svg" },
          { name: "3D Scenes", img: "skills/3d.svg" },
          { name: "Jolt Physics", img: "skills/physics.svg" },
          { name: "Game UI / HUD", img: "skills/hud.svg" },
          { name: "Signals", img: "skills/signals.svg" },
          { name: "Windows Export", img: "windows.png" },
        ],
      },
      {
        id: "dotnet",
        title: ".NET & Razor",
        description: spanish
          ? "Herramientas de .NET y entornos de desarrollo con los que he trabajado o sigo aprendiendo."
          : "Tools and development environments I have used or continue to learn for .NET workflows.",
        accent: "text-purple-500",
        border: "border-purple-400",
        items: [
          { name: "Visual Studio", img: "visualstudio.png" },
          { name: ".NET", img: "dotnet.png" },
          { name: "Razor Pages", img: "razor.png" },
          { name: "VS Code", img: "vscode.png" },
          { name: "IntelliJ IDEA", img: "intellij.png" },
          { name: "NetBeans", img: "netbeans.png" },
        ],
      },
      {
        id: "tools",
        title: spanish ? "Herramientas" : "Tools",
        description: spanish
          ? "Entornos de desarrollo, herramientas de pruebas, plataformas de despliegue y aplicaciones de flujo de trabajo."
          : "Development environments, testing tools, deployment platforms, and workflow apps.",
        accent: "text-blue-500",
        border: "border-blue-400",
        items: [
          { name: "Git", img: "git.png" },
          { name: "GitHub", img: "github.png" },
          { name: "Postman", img: "postman.png" },
          { name: "Cisco Packet Tracer", img: "cisco.png" },
          { name: "SceneBuilder", img: "scenebuilder.png" },
          { name: "Apache Tomcat", img: "tomcat.png" },
          { name: "Maven", img: "maven.png" },
          { name: "Vercel", img: "vercel.png" },
          { name: "Railway", img: "railway.png" },
        ],
      },
      {
        id: "cloud",
        title: spanish ? "Cloud & Servicios" : "Cloud & Services",
        description: spanish
          ? "Plataformas externas y servicios conectados a la nube que he integrado o utilizado en distintos proyectos."
          : "External platforms and cloud-connected services I’ve integrated or used in projects.",
        accent: "text-orange-500",
        border: "border-orange-400",
        items: [
          { name: "MongoDB Atlas", img: "mongodb.png" },
          { name: "Firebase", img: "skills/firebase.svg" },
          { name: "Google Cloud", img: "googlecloud.png" },
          { name: "Cloudinary", img: "cloudinary.png" },
          { name: "Twilio", img: "twilio.png" },
          { name: "Requests", img: "python.png" },
          { name: "dotenv", img: "python.png" },
        ],
      },
      {
        id: "iot",
        title: "Arduino & IoT",
        description: spanish
          ? "Hardware básico, sensores e ideas conectadas a la nube para proyectos escolares y prototipos."
          : "Basic hardware, sensors, and cloud-connected ideas for school and prototype projects.",
        accent: "text-red-500",
        border: "border-red-400",
        items: [
          { name: "Arduino", img: "arduino.png" },
          { name: "ESP32", img: "skills/esp32.svg" },
          { name: "Bluetooth", img: "skills/bluetooth.svg" },
          { name: "IoT Basics", img: "iot.png" },
          { name: "Sensors", img: "iot.png" },
        ],
      },
      {
        id: "creative",
        title: spanish ? "Creativo" : "Creative",
        description: spanish
          ? "Software de diseño, música y creatividad que complementa la parte visual de mi trabajo."
          : "Design, music, and creative software that supports the visual side of my work.",
        accent: "text-pink-500",
        border: "border-pink-400",
        items: [
          { name: "Figma", img: "figma.png" },
          { name: "Photoshop", img: "photoshop.png" },
          { name: "Canva", img: "canva.png" },
          { name: "Ableton Live", img: "ableton.png" },
          { name: "Ableton Note", img: "abletonote.jpg" },
          { name: "FL Studio", img: "flstudio.png" },
          { name: "Sonic Pi", img: "sonicpi.png" },
        ],
      },
      {
        id: "systems",
        title: spanish ? "Sistemas" : "Systems",
        description: spanish
          ? "Sistemas operativos y herramientas de soporte que utilizo al desarrollar o probar proyectos."
          : "Operating systems and support tools I use when building or testing projects.",
        accent: "text-zinc-400",
        border: "border-zinc-400",
        items: [
          { name: "Windows", img: "windows.png" },
          { name: "Linux", img: "linux.webp" },
          { name: "Weka", img: "weka.png" },
        ],
      },
    ],
    [spanish]
  );

  const groups = useMemo(
    () => [
      ...baseGroups,
      {
        id: "all",
        title: spanish ? "Todo" : "All",
        description: spanish
          ? "Vista completa de mi toolkit técnico actual, agrupado por categorías."
          : "A complete view of my current technical toolkit grouped by category.",
        accent: "text-[#0171DC]",
        border: "border-[#0171DC]",
        items: [],
      },
    ],
    [baseGroups, spanish]
  );

  const softSkills = spanish
    ? [
        "Liderazgo",
        "Comunicación",
        "Trabajo en equipo",
        "Resolución de problemas",
        "Adaptabilidad",
        "Creatividad",
        "Gestión del tiempo",
        "Responsabilidad",
        "Mentalidad de crecimiento",
        "Pensamiento crítico",
        "Colaboración",
        "Toma de decisiones",
        "Resolución de conflictos",
        "Inteligencia emocional",
        "Atención al detalle",
        "Agilidad de aprendizaje",
        "Resiliencia",
        "Networking",
        "Mentoría",
        "Iniciativa",
      ]
    : [
        "Leadership",
        "Communication",
        "Teamwork",
        "Problem solving",
        "Adaptability",
        "Creativity",
        "Time management",
        "Ownership",
        "Growth mindset",
        "Critical thinking",
        "Collaboration",
        "Decision making",
        "Conflict resolution",
        "Emotional intelligence",
        "Attention to detail",
        "Learning agility",
        "Resilience",
        "Networking",
        "Mentorship",
        "Initiative",
      ];

  const current = useMemo(
    () =>
      groups.find((group) => group.id === activeGroup) ||
      groups[0],
    [groups, activeGroup]
  );

  const openMobileGroup = (id) => {
    setActiveGroup(id);
    setMobileDetail(true);
  };

  const isAll = activeGroup === "all";

  return (
    <section
      ref={ref}
      className={[
        "transition-all duration-700 ease-out",
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4",
      ].join(" ")}
    >
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.35em] text-[#0171DC] font-bold mb-3">
          {spanish ? "Habilidades" : "Skills"}
        </p>

        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
          {spanish
            ? "Mi toolkit técnico"
            : "My technical toolkit"}
        </h2>

        <p className="max-w-2xl mx-auto text-sm md:text-base opacity-70">
          {spanish
            ? "Una vista más clara de las tecnologías, herramientas y software creativo que utilizo."
            : "A cleaner view of the technologies, tools, and creative software I use."}
        </p>
      </div>

      {/* Desktop */}
      <div className="hidden md:grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)] items-stretch">
        <aside className="rounded-[2rem] border border-base-300 bg-base-100/75 backdrop-blur-xl p-4 shadow-sm">
          <div className="grid grid-cols-2 gap-3">
            {groups.map((group) => {
              const isActive = activeGroup === group.id;

              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  aria-pressed={isActive}
                  className={[
                    "min-h-[66px] text-left rounded-2xl px-3 py-2 transition-all duration-300 border",
                    "flex flex-col justify-center",
                    isActive
                      ? `bg-base-200 border-base-300 ${group.accent} scale-[1.02]`
                      : "border-transparent opacity-65 hover:opacity-100 hover:bg-base-200/60",
                  ].join(" ")}
                >
                  <div className="text-sm font-extrabold leading-tight">
                    {group.title}
                  </div>

                  <div className="text-[11px] opacity-60 mt-1">
                    {group.id === "all"
                      ? spanish
                        ? `${baseGroups.length} categorías`
                        : `${baseGroups.length} categories`
                      : spanish
                        ? `${group.items.length} elementos`
                        : `${group.items.length} items`}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="rounded-[2rem] border border-base-300 bg-base-100/75 backdrop-blur-xl p-5 md:p-7 shadow-sm h-[620px] flex flex-col overflow-hidden">
          <div className="flex items-end justify-between gap-4 mb-6 shrink-0">
            <div>
              <div className={`text-sm font-bold ${current.accent}`}>
                {spanish ? "Categoría seleccionada" : "Selected category"}
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold">
                {current.title}
              </h3>

              <p className="text-sm opacity-70 mt-2 max-w-2xl">
                {current.description}
              </p>
            </div>

            <span
              className={[
                "inline-flex px-3 py-1 rounded-full border text-xs font-bold shrink-0",
                current.border,
                current.accent,
              ].join(" ")}
            >
              {isAll
                ? spanish
                  ? `${baseGroups.length} categorías`
                  : `${baseGroups.length} categories`
                : spanish
                  ? `${current.items.length} herramientas`
                  : `${current.items.length} tools`}
            </span>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto pr-2 scrollbar-hide">
            {isAll ? (
              baseGroups.map((group) => (
                <CategoryBlock key={group.id} group={group} />
              ))
            ) : (
              <SkillGrid items={current.items} />
            )}
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden rounded-[2rem] border border-base-300 bg-base-100/75 backdrop-blur-xl p-4 shadow-sm overflow-hidden">
        {!mobileDetail ? (
          <div className="grid grid-cols-2 gap-2">
            {groups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => openMobileGroup(group.id)}
                className="min-h-[76px] rounded-2xl border border-base-300 bg-base-200/35 px-3 py-3 text-left transition active:scale-[0.98]"
              >
                <div className={`text-sm font-extrabold ${group.accent}`}>
                  {group.title}
                </div>

                <div className="text-[11px] opacity-60 mt-1">
                  {group.id === "all"
                    ? spanish
                      ? `${baseGroups.length} categorías`
                      : `${baseGroups.length} categories`
                    : spanish
                      ? `${group.items.length} elementos`
                      : `${group.items.length} items`}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div>
            <div className="flex items-start justify-between gap-3 mb-5">
              <div className="min-w-0">
                <div className={`text-sm font-bold ${current.accent}`}>
                  {spanish
                    ? "Categoría seleccionada"
                    : "Selected category"}
                </div>

                <h3 className="text-2xl font-extrabold">
                  {current.title}
                </h3>

                <p className="text-sm opacity-70 mt-2">
                  {current.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMobileDetail(false)}
                className="btn btn-outline btn-sm shrink-0 border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white"
              >
                {spanish ? "Volver" : "Back"}
              </button>
            </div>

            <div className="max-h-[430px] overflow-y-auto pr-1 scrollbar-hide">
              {isAll ? (
                baseGroups.map((group) => (
                  <CategoryBlock
                    key={group.id}
                    group={group}
                    compact
                  />
                ))
              ) : (
                <SkillGrid items={current.items} compact />
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-10 rounded-[2rem] border border-base-300 bg-base-100/75 backdrop-blur-xl p-5 md:p-7 shadow-sm overflow-hidden">
        <div className="mb-5 text-center">
          <h3 className="text-xl md:text-2xl font-extrabold">
            {spanish ? "Habilidades Blandas" : "Soft Skills"}
          </h3>

          <p className="text-sm opacity-70">
            {spanish
              ? "Fortalezas personales que aporto a equipos y proyectos."
              : "Personal strengths I bring to teams and projects."}
          </p>
        </div>

        <div className="softskills-window" tabIndex={0} aria-label={spanish ? "Habilidades blandas; enfoca para detener el desplazamiento" : "Soft skills; focus to stop scrolling"}>
          <div className="softskills-track">
            {[0, 1].map(copy => (
              <div key={copy} className={`softskills-group ${copy ? "softskills-copy" : ""}`} aria-hidden={copy ? true : undefined}>
                {softSkills.map((skill, index) => (
                  <span key={skill} className="softskills-chip" style={{"--skill-light": softSkillColors[index][0], "--skill-dark": softSkillColors[index][1]}}>{skill}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}