import { ASSETS, PERSONAL_PHOTOS } from "../../data/assets.js";

export const projects = [
  {
    id: "volts",
    title: "VOLTS",
    eyebrow: "Flagship Full-Stack + IoT Ecosystem",
    year: "2026",
    accent: "green",

    logo: ASSETS.volts,
    img: "/img/work/volts/volts-robot.webp",

    shots: ["/img/work/volts/volts-robot2.jpeg"],

    modalHero:
      "/img/work/volts/volts-cartel-portfolio.webp",

    videos: [
      {
        title: "Robot & IoT",
        src: "/img/work/volts/volts-iot.mp4",
      },
      {
        title: "Android App",
        src: "/img/work/volts/volts-app.mp4",
      },
      {
        title: "Enterprise Web Platform",
        src: "/img/work/volts/volts-web.mp4",
      },
    ],

    desc:
      "A complete educational technology ecosystem that connects a physical robotic companion, an Android application, cloud services and an enterprise management platform.",

    story:
      "VOLTS is an end-to-end technology ecosystem that connects an ESP32 robotic companion, an Android app, cloud services and a complete enterprise platform. It covers Bluetooth interaction, production, inventory, BOM recipes, commercial workflows, licensing, support, auditing and analytics, while keeping an educational and sustainable approach.",

    tools: [
      "ESP32",
      "IoT",
      "Kotlin",
      "Android",
      "Bluetooth",
      "Firebase",
      "Angular 21",
      "ASP.NET Core",
      "MongoDB",
      "JWT",
      "RBAC",
      "ETL",
    ],

    highlights: [
      "Physical Robot",
      "Android Companion",
      "Enterprise Platform",
      "Cloud + Analytics",
      "Sustainable Design",
    ],

    badges: [
      {
        label: "★ Favorite",
        type: "favorite",
      },
      {
        label: "Most Complete",
        type: "flagship",
      },
      {
        label: "IoT + App + Web",
        type: "ecosystem",
      },
    ],

    featured: true,
  },

  {
    "id": "myspa2",
    "title": "MySpa2",
    "eyebrow": "Full-Stack Wellness Platform + PWA",
    "year": "2026",
    "accent": "sage",
    "logo": ASSETS.myspa2,
    "img": "/img/work/myspa2/myspa2-hero.webp",
    "shots": [
      "/img/work/myspa2/myspa2-1.webp",
      "/img/work/myspa2/myspa2-2.webp",
      "/img/work/myspa2/myspa2-5.webp",
      "/img/work/myspa2/myspa2-3.webp",
      "/img/work/myspa2/myspa2-4.webp",
    ],
    "desc": "A full-stack spa management platform with a customer-facing PWA, online reservations, staff workflows and an administrative dashboard.",
    "story": "MySpa2 connects the customer experience with the daily operations of a spa. Clients can explore rooms and treatments, manage reservations and review their service history. Staff manage appointments, attendance and treatments, while administrators oversee branches, inventory and operational analytics. The project combines role-based access, session authentication, input validation and an installable PWA in a single full-stack demonstration.",
    "tools": [
      "React",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "PWA",
      "Zod",
      "REST API"
    ],
    "highlights": [
      "Online reservations",
      "Role-based access",
      "Staff workflows",
      "Inventory",
      "Operational analytics",
      "Installable PWA"
    ],
    "badges": [
      {
        "label": "Full Stack",
        "type": "web"
      },
      {
        "label": "PWA",
        "type": "mobile"
      }
    ],
    "featured": true
  },
  {
    "id": "boing",
    "title": "BOING!",
    "eyebrow": "3D Arcade Survival Game",
    "year": "2026",
    "accent": "orange",
    "logo": ASSETS.boing,
    "img": "/img/work/boing/boing-hero.webp",
    "shots": [
      "/img/work/boing/boing-1.webp",
      "/img/work/boing/boing-2.webp",
      "/img/work/boing/boing-3.webp",
      "/img/work/boing/boing-4.webp",
      "/img/work/boing/boing-5.webp",
      "/img/work/boing/boing-6.webp",
      "/img/work/boing/boing-7.webp"
    ],
    "desc": "An early, playable 3D arcade survival game set in a Mexican grocery store. This is the beginning of an ongoing game development journey, not the final release.",
    "story": "BOING! turns a Mexican grocery store into an arcade survival arena. Play as Mango or Guanábana, switch between first- and third-person views, face Pepsín and Polar, collect power-ups and upgrade weapons at Tacos Don Plomazo. Built in Godot with reusable scenes, GDScript, procedural animation and signal-driven UI, the academic beta includes configurable difficulty and match duration and a Windows export. This beta is a starting point: I plan to keep learning and improving the art, environments, mechanics and overall polish.",
    "tools": [
      "Godot",
      "GDScript",
      "3D",
      "Jolt Physics",
      "Game UI",
      "Git"
    ],
    "highlights": [
      "FPS / TPS cameras",
      "Enemy behaviors",
      "Combat and upgrades",
      "Survival modes",
      "Procedural animation",
      "Windows beta"
    ],
    "badges": [
      {
        "label": "Game Dev",
        "type": "game"
      },
      {
        "label": "In development",
        "type": "personal"
      }
    ],
    "featured": true
  },
];

export const moreProjects = [
  {
    id: "casa-leon",
    title: "Casa León",
    eyebrow: "Enterprise ERP + E-Commerce",
    year: "2026",
    accent: "forest",

    logo: "/img/work/casa-leon/casa-leon-logo.png",
    img: "/img/work/casa-leon/casa-leon-hero.webp",

    shots: [
      "/img/work/casa-leon/casa-leon-1.webp",
      "/img/work/casa-leon/casa-leon-2.webp",
      "/img/work/casa-leon/casa-leon-3.png",
    ],

    desc:
      "Integrated ERP + e-commerce system for a leather goods factory in León, Guanajuato. Built around production, inventory, purchases, sales, POS, roles, auditability, and scalable architecture.",

    story:
      "Casa León is an integrated ERP and e-commerce platform designed around the real operational workflow of a leather goods factory in León, Guanajuato. The system connects production, inventory, raw materials, purchases, sales, point-of-sale operations, users, roles and auditability within the same architecture. It also connects internal factory processes with a client-facing e-commerce experience, keeping operational and commercial information structured, traceable and useful for daily decision-making.",

    tools: [
      "MongoDB",
      "RBAC",
      "BOM",
      "Inventory",
      "3NF",
      "Cloud Architecture",
    ],

    highlights: [
      "Production",
      "Inventory",
      "E-Commerce",
      "POS",
      "Auditability",
      "Scalable Architecture",
    ],

    badges: [
      {
        label: "Web",
        type: "web",
      },
      {
        label: "ERP",
        type: "enterprise",
      },
    ],

    repo:
      "https://github.com/IDGS-801-23001542/CasaLeon",

    desktopMode: "casa",

    featured: false,
  },

  {
    id: "jpokedex2",
    title: "jpokedex2",
    eyebrow: "Cinematic Mobile Experience",
    year: "2026",
    accent: "red",

    logo: "/img/work/pokedex/pokedexapp.png",
    img: "/img/work/jpokedex2/jpokedex2-hero.png",

    shots: [
      "/img/work/jpokedex2/jpokedex2-1.png",
      "/img/work/jpokedex2/jpokedex2-2.png",
      "/img/work/jpokedex2/jpokedex2-3.webp",
    ],

    desc:
      "A rebuilt Pokédex experience focused on cinematic mobile UI, nostalgia, HD-2D inspiration, Time Machine modes, animations, and a more premium app feeling.",

    story:
      "jpokedex2 is a complete reinterpretation of my original Pokédex project, rebuilt as a much more ambitious mobile experience. The goal was not simply to consume Pokémon data, but to create an application with its own visual identity, stronger hierarchy, fluid navigation and a cinematic presentation inspired by Pokémon nostalgia and HD-2D aesthetics. It represents the evolution of my original Pokédex using the design and development experience I have gained since that first version.",

    tools: [
      "React Native",
      "PokéAPI",
      "Animations",
      "Mobile UI",
      "HD-2D",
    ],

    highlights: [
      "Cinematic UI",
      "Pokémon Data",
      "Time Machine",
      "HD-2D",
      "Animations",
      "Mobile UX",
    ],

    badges: [
      {
        label: "Mobile App",
        type: "mobile",
      },
    ],

    repo: "https://github.com/jeezly",

    desktopMode: "carousel",
    logoScale: 1.05,

    featured: false,
  },
  {
    "id": "ecoreco",
    "title": "EcoReco",
    "eyebrow": "Waste Collection Management · Mobile + API",
    "year": "2026",
    "accent": "forest",
    "logo": "/img/work/ecoreco/ecoreco-brand.webp",
    "img": "/img/work/ecoreco/ecoreco-admin.webp",
    "shots": ["/img/work/ecoreco/ecoreco-login.webp", "/img/work/ecoreco/ecoreco-admin.webp", "/img/work/ecoreco/ecoreco-routes.webp", "/img/work/ecoreco/ecoreco-waste.webp", "/img/work/ecoreco/ecoreco-collection.webp", "/img/work/ecoreco/ecoreco-manifest.webp", "/img/work/ecoreco/ecoreco-cash.webp", "/img/work/ecoreco/ecoreco-client.webp"],
    "desc": "Flutter app and backend for coordinating waste collection, routes, contracts, drivers and customer services.",
    "story": "EcoReco connects operations, drivers, customers and administration through a Flutter application and an Express API backed by MongoDB Atlas. The code includes scheduled and published routes, contract-based visits, arrival and service records, signatures and photo evidence, PDF manifests, payments and shift reconciliation. Academic team project. The documentation reports backend unit tests, Flutter widget tests and cloud readiness verification.",
    "tools": [
      "Flutter",
      "Dart",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "REST API"
    ],
    "highlights": [
      "Collection routes",
      "Contracts & visits",
      "Role-based access",
      "Digital manifests",
      "Payments & shift reconciliation"
    ],
    "badges": [
      {
        "label": "Mobile App",
        "type": "mobile"
      },
      {
        "label": "API",
        "type": "backend"
      }
    ],
    "repo": "https://github.com/LeonHuertaG/EcoReco",
    "desktopMode": "carousel"
  },
  {
    id: "instaxia",
    title: "Instaxia",
    eyebrow: "Brother’s Project",
    year: "2025",
    accent: "purple",

    logo: "/img/work/instaxia/ryan.png",
    img: "/img/work/instaxia/ryan.png",

    shots: [
      "/img/work/instaxia/instaxia-1.webp",
      "/img/work/instaxia/instaxia-2.png",
      "/img/work/instaxia/instaxia-3.png",
    ],

    desc:
      "Modern landing page for my brother’s project, with features, pricing, FAQs, responsive layout, and polished presentation.",

    story:
      "Instaxia is a polished business landing experience created around my brother’s AI-focused project. My contribution centered on translating the product into a clear web experience through responsive sections, feature communication, pricing, FAQs and a consistent visual hierarchy.",

    tools: ["React", "Tailwind", "DaisyUI"],

    highlights: [
      "Responsive Landing",
      "Pricing",
      "FAQs",
      "AI Product UX",
      "Visual Direction",
    ],

    badges: [
      {
        label: "Web",
        type: "web",
      },
    ],

    live: "https://instaxia.com",

    desktopMode: "carousel",
  },

  {
    id: "vehicle-reports",
    title: "Vehicle Reports System",
    eyebrow: "Internship Project",
    year: "2024",
    accent: "green",

    logo: "/img/work/vehicle-reports/auto.png",
    img: "/img/work/vehicle-reports/auto.png",

    shots: [
      "/img/work/vehicle-reports/vehicle-reports-1.png",
      "/img/work/vehicle-reports/vehicle-reports-2.png",
      "/img/work/vehicle-reports/vehicle-reports-3.png",
    ],

    desc:
      "Web platform to centralize vehicle verification reports across multiple branches.",

    story:
      "Vehicle Reports System was my internship project and one of my first applications built around a real operational need. The platform centralizes vehicle verification reports from multiple branches, organizes access through roles and authentication, and makes report consultation and exports easier for the people working with the data every day.",

    tools: [
      "React",
      "Node.js",
      "MySQL",
      "JWT",
      "Tailwind",
    ],

    highlights: [
      "Centralized Reports",
      "Multi-Branch",
      "Roles",
      "JWT Auth",
      "Exports",
    ],

    badges: [
      {
        label: "Web",
        type: "web",
      },
      {
        label: "Internship",
        type: "work",
      },
    ],

    repo:
      "https://github.com/jeezly/Centralizaciondereportesautomotriz",

    desktopMode: "reports",
  },

  {
    id: "appmedik",
    title: "AppMedik",
    eyebrow: "Integrative Project",
    year: "2023",
    accent: "pink",

    logo: "/img/work/appmedik/appmedik.png",
    img: "/img/work/appmedik/appmedik.png",

    shots: [
      "/img/work/appmedik/appmedik-1.png",
      "/img/work/appmedik/appmedik-2.png",
      "/img/work/appmedik/appmedik-3.png",
    ],

    desc:
      "Pediatric mobile app for appointments, medical management, authentication, and backend flow.",

    story:
      "AppMedik was an integrative mobile project focused on pediatric medical workflows. I worked with appointment-oriented screens, user authentication, backend logic, MongoDB and cloud deployment concepts while learning how a mobile client communicates with services and persistent data.",

    tools: [
      "Android Studio",
      "Node.js",
      "MongoDB",
      "AWS",
    ],

    highlights: [
      "Appointments",
      "Medical Flows",
      "Authentication",
      "MongoDB",
      "Cloud Backend",
    ],

    badges: [
      {
        label: "Mobile App",
        type: "mobile",
      },
    ],

    repo:
      "https://github.com/jeezly/AppMedik",

    desktopMode: "carousel",
    logoScale: 1.75,
  },

  {
    id: "pokedex",
    title: "Pokédex App",
    eyebrow: "First Pokémon Build",
    year: "2023",
    accent: "red",

    logo: "/img/work/pokedex/pokedexapp.png",
    img: "/img/work/pokedex/pokedexapp.png",

    shots: [
      "/img/work/pokedex/pokedex-1.png",
      "/img/work/pokedex/pokedex-2.png",
      "/img/work/pokedex/pokedex-3.png",
    ],

    desc:
      "Retro Android Pokédex connected to the PokéAPI with search, stats, evolutions, and Pokémon exploration.",

    story:
      "This was my first serious Pokémon-based Android application before jpokedex2. It connected a retro-inspired mobile interface with PokéAPI data for search, statistics, evolutions and Pokémon exploration. The project helped me understand API consumption, asynchronous requests, navigation and Android UI flows.",

    tools: [
      "Android Studio",
      "JavaScript",
      "PokéAPI",
    ],

    highlights: [
      "PokéAPI",
      "Search",
      "Stats",
      "Evolutions",
      "Retro UI",
    ],

    badges: [
      {
        label: "Mobile App",
        type: "mobile",
      },
    ],

    repo:
      "https://github.com/jeezly/Pokedex-8-bits-Android-",

    desktopMode: "carousel",
    logoScale: 1.2,
  },

  {
    id: "smartparking",
    title: "SmartParking",
    eyebrow: "Real-Time Parking Simulation",
    year: "2025",
    accent: "yellow",

    logo: "/img/work/smartparking/smartparking.webp",
    img: "/img/work/smartparking/smartparking.webp",

    shots: [
      "/img/work/smartparking/smartparking-1.png",
      "/img/work/smartparking/smartparking-2.png",
      "/img/work/smartparking/smartparking-3.png",
    ],

    desc:
      "Real-time intelligent parking simulation system with probabilistic vehicle flow, analytics, and dynamic monitoring dashboards.",

    story:
      "SmartParking is a web-based intelligent parking simulator built around a probabilistic vehicle engine. The system simulates vehicle entries and exits, updates parking occupancy in real time and stores historical information for analytics. The project helped me work with dynamic dashboards, frontend/backend synchronization and data visualization using a modular architecture.",

    tools: [
      "Node.js",
      "MongoDB",
      "React",
      "SchoolProject",
      "Recharts",
    ],

    highlights: [
      "Simulation Engine",
      "Live Occupancy",
      "Analytics",
      "Historical Data",
      "Dashboard",
    ],

    badges: [
      {
        label: "Web",
        type: "web",
      },
    ],

    repo:
      "https://github.com/jeezly/smartParking",

    desktopMode: "carousel",
  },

  {
    id: "crudandroid",
    title: "Android Users CRUD",
    eyebrow: "Android Foundations",
    year: "2023",
    accent: "android",

    logo: "/img/work/crudandroid/crudandroid.webp",
    img: "/img/work/crudandroid/crudandroid.webp",

    shots: [],

    desc:
      "One of my first Android CRUD builds focused on local user management and SQLite fundamentals.",

    story:
      "This was one of my earliest Android projects during my TSU stage. It introduced me to native Android development, local persistence and the structure behind basic application workflows. Even though the original screenshots and repository are no longer available, the project was an important step toward understanding how application interfaces connect with persistent data.",

    tools: [
      "Android Studio",
      "SQLite",
    ],

    highlights: [
      "User Management",
      "CRUD",
      "SQLite",
      "Android UI",
      "Local Persistence",
    ],

    badges: [
      {
        label: "Mobile App",
        type: "mobile",
      },
    ],

    archive: true,
  },

  {
    id: "daq",
    title: "DAQ Sensor Monitor",
    eyebrow: "Arduino + Cloud",
    year: "2023",
    accent: "blue",

    logo: "/img/work/daq/daq.png",
    img: "/img/work/daq/daq.png",

    shots: [],

    desc:
      "Early Arduino + cloud monitoring experiment for sensor visualization and environmental data.",

    story:
      "DAQ Sensor Monitor was one of my early experiments combining physical sensors, Arduino and cloud-connected data visualization. The objective was to collect environmental information from hardware and expose that information through a software interface rather than keeping the data isolated on the device. It introduced me to telemetry concepts, sensor acquisition, hardware/software communication and remote visualization.",

    tools: [
      "Arduino",
      "NetBeans",
      "Dweet.io",
    ],

    highlights: [
      "Sensor Acquisition",
      "Telemetry",
      "Arduino",
      "Cloud Data",
      "Monitoring",
    ],

    badges: [
      {
        label: "IoT",
        type: "iot",
      },
    ],

    archive: true,
  },

  {
    id: "zarape",
    title: "El Zarape CRUD API",
    eyebrow: "Backend API",
    year: "2023",
    accent: "orange",

    logo: "/img/work/elzarape/Elzarape.webp",
    img: "/img/work/elzarape/Elzarape.webp",

    shots: [],

    desc:
      "Early backend CRUD API project focused on restaurant workflows and REST fundamentals.",

    story:
      "El Zarape was one of my first projects focused primarily on backend development. The system explored restaurant-oriented workflows through a CRUD API, combining Java application logic with MySQL persistence and REST-style operations. It helped me understand endpoint structure, request and response flows, database interaction and the separation between frontend clients and backend services.",

    tools: [
      "Java",
      "MySQL",
      "Tomcat",
      "NetBeans",
    ],

    highlights: [
      "REST Endpoints",
      "Restaurant Flow",
      "MySQL",
      "CRUD",
      "Backend Architecture",
    ],

    badges: [
      {
        label: "Backend API",
        type: "backend",
      },
    ],

    archive: true,
  },

  {
    id: "portfolio",
    title: "Portfolio",
    eyebrow: "Personal Brand",
    year: "2026",
    accent: "blue",

    logo: ASSETS.brandOnLight,
    themedLogo: true,

    img:
      "/img/work/portfolio/portfolio-1.webp",

    shots: [
      "/img/work/portfolio/portfolio-hero.webp",
      ...PERSONAL_PHOTOS.map((photo) => photo.src),
    ],

    desc:
      "This personal site, redesigned into a cinematic, minimal, premium developer portfolio.",

    story:
      "This portfolio is where I combine software, design, motion, personality, and creative direction into a single product-like experience. I won't include the full repository here… because technically, you're already inside the portfolio.",

    tools: [
      "React",
      "Vite",
      "Tailwind",
      "DaisyUI",
    ],

    highlights: [
      "Responsive Design",
      "Dark Mode",
      "Motion",
      "Personal Branding",
      "Component Architecture",
    ],

    badges: [
      {
        label: "Web",
        type: "web",
      },
      {
        label: "Personal",
        type: "personal",
      },
    ],

    desktopMode: "carousel",
  },
];


const PROJECT_TRANSLATIONS_ES = {
  "ecoreco": {
    "eyebrow": "Gestión de recolecciones · App móvil + API",
    "desc": "Aplicación Flutter y backend para coordinar recolecciones de residuos, rutas, contratos, choferes y servicios al cliente.",
    "story": "EcoReco conecta operaciones, choferes, clientes y administración mediante una aplicación Flutter y una API Express con MongoDB Atlas. El código incluye rutas programadas y publicadas, visitas por contrato, registro de llegada y servicio, firmas y evidencia fotográfica, manifiestos PDF, pagos y cortes por turno. Proyecto académico en equipo. La documentación reporta pruebas unitarias del backend, pruebas de widgets de Flutter y verificación de disponibilidad en la nube.",
    "highlights": [
      "Rutas de recolección",
      "Contratos y visitas",
      "Acceso por roles",
      "Manifiestos digitales",
      "Pagos y cortes por turno"
    ],
    "badges": [
      "App móvil",
      "API"
    ]
  },

  "myspa2": {
    "eyebrow": "Plataforma Full Stack de bienestar + PWA",
    "desc": "Plataforma integral para la gestión de un spa, con PWA para clientes, reservaciones en línea, flujos para el personal y panel administrativo.",
    "story": "MySpa2 conecta la experiencia del cliente con la operación diaria de un spa. Los clientes pueden explorar salas y tratamientos, gestionar reservaciones y consultar su historial de servicios. El personal administra citas, asistencia y tratamientos, mientras que los administradores supervisan sucursales, inventario e indicadores operativos. El proyecto integra acceso por roles, autenticación por sesiones, validaciones y una PWA instalable en una demostración full stack.",
    "highlights": [
      "Reservaciones en línea",
      "Acceso por roles",
      "Flujos del personal",
      "Inventario",
      "Analítica operativa",
      "PWA instalable"
    ],
    "badges": [
      "Full Stack",
      "PWA"
    ]
  },
  "boing": {
    "eyebrow": "Videojuego 3D de supervivencia arcade",
    "desc": "Primera beta jugable de un videojuego 3D de acción y supervivencia arcade en una abarrotera mexicana. Es el comienzo de mi camino en el desarrollo de videojuegos, no el resultado final.",
    "story": "BOING! convierte una abarrotera mexicana en una arena de supervivencia arcade. Juega como Mango o Guanábana, alterna entre primera y tercera persona, enfrenta a Pepsín y Polar, recoge potenciadores y mejora tus armas en Tacos Don Plomazo. Desarrollado en Godot con escenas reutilizables, GDScript, animación procedural e interfaz basada en señales, su beta académica incluye dificultad y duración configurables, además de una exportación para Windows. Esta beta es un punto de partida: seguiré aprendiendo y mejorando el arte, los escenarios, las mecánicas y el acabado general.",
    "highlights": [
      "Cámaras FPS / TPS",
      "Comportamiento de enemigos",
      "Combate y mejoras",
      "Modos de supervivencia",
      "Animación procedural",
      "Beta para Windows"
    ],
    "badges": [
      "Videojuego",
      "En desarrollo"
    ]
  },
  volts: {
    eyebrow: "Ecosistema insignia Full Stack + IoT",
    desc: "Un ecosistema educativo de tecnología que conecta un compañero robótico físico, una aplicación Android, servicios cloud y una plataforma empresarial de gestión.",
    story: "VOLTS es un ecosistema tecnológico de extremo a extremo que conecta un compañero robótico con ESP32, una app Android, servicios cloud y una plataforma empresarial completa. Incluye interacción por Bluetooth, producción, inventario, recetas BOM, flujos comerciales, licenciamiento, soporte, auditoría y analítica, manteniendo un enfoque educativo y sostenible.",
    highlights: ["Robot físico", "Compañero Android", "Plataforma empresarial", "Cloud + Analítica", "Diseño sostenible"],
    badges: ["★ Favorito", "Más completo", "IoT + App + Web"],
    videos: ["Robot & IoT", "App Android", "Plataforma web empresarial"],
  },
  "casa-leon": {
    eyebrow: "ERP empresarial + E-Commerce",
    desc: "Sistema integrado ERP + e-commerce para una fábrica de artículos de piel en León, Guanajuato. Construido alrededor de producción, inventario, compras, ventas, POS, roles, auditoría y arquitectura escalable.",
    story: "Casa León es una plataforma integrada de ERP y e-commerce diseñada alrededor del flujo operativo real de una fábrica de artículos de piel en León, Guanajuato. El sistema conecta producción, inventario, materias primas, compras, ventas, punto de venta, usuarios, roles y auditoría dentro de una misma arquitectura. También conecta los procesos internos de la fábrica con una experiencia de e-commerce orientada al cliente, manteniendo la información operativa y comercial estructurada, trazable y útil para la toma de decisiones diaria.",
    highlights: ["Producción", "Inventario", "E-Commerce", "POS", "Auditoría", "Arquitectura escalable"],
  },
  jpokedex2: {
    eyebrow: "Experiencia móvil cinematográfica",
    desc: "Una experiencia Pokédex reconstruida con enfoque en UI móvil cinematográfica, nostalgia, inspiración HD-2D, modos Time Machine, animaciones y una sensación de app más premium.",
    story: "jpokedex2 es una reinterpretación completa de mi proyecto Pokédex original, reconstruido como una experiencia móvil mucho más ambiciosa. El objetivo no fue solamente consumir datos de Pokémon, sino crear una aplicación con identidad visual propia, mejor jerarquía, navegación fluida y una presentación cinematográfica inspirada en la nostalgia de Pokémon y la estética HD-2D. Representa la evolución de mi Pokédex original usando la experiencia de diseño y desarrollo que he adquirido desde aquella primera versión.",
    highlights: ["UI cinematográfica", "Datos de Pokémon", "Time Machine", "HD-2D", "Animaciones", "UX móvil"],
    badges: ["App móvil"],
  },
  instaxia: {
    eyebrow: "Proyecto de mi hermano",
    desc: "Landing page moderna para el proyecto de mi hermano, con funcionalidades, precios, preguntas frecuentes, diseño responsivo y una presentación pulida.",
    story: "Instaxia es una experiencia web de negocio pulida creada alrededor del proyecto de IA de mi hermano. Mi contribución se centró en traducir el producto a una experiencia web clara mediante secciones responsivas, comunicación de funcionalidades, precios, preguntas frecuentes y una jerarquía visual consistente.",
    highlights: ["Landing responsiva", "Precios", "FAQs", "UX de producto con IA", "Dirección visual"],
  },
  "vehicle-reports": {
    title: "Sistema de Reportes Vehiculares",
    eyebrow: "Proyecto de estadías",
    desc: "Plataforma web para centralizar reportes de verificación vehicular de múltiples sucursales.",
    story: "Vehicle Reports System fue mi proyecto de estadías y una de mis primeras aplicaciones construidas alrededor de una necesidad operativa real. La plataforma centraliza reportes de verificación vehicular de múltiples sucursales, organiza el acceso mediante roles y autenticación, y facilita la consulta y exportación de reportes para las personas que trabajan diariamente con estos datos.",
    highlights: ["Reportes centralizados", "Múltiples sucursales", "Roles", "Autenticación JWT", "Exportaciones"],
    badges: ["Web", "Estadías"],
  },
  appmedik: {
    eyebrow: "Proyecto integrador",
    desc: "Aplicación móvil pediátrica para citas, gestión médica, autenticación y flujo backend.",
    story: "AppMedik fue un proyecto móvil integrador enfocado en flujos médicos pediátricos. Trabajé con pantallas orientadas a citas, autenticación de usuarios, lógica backend, MongoDB y conceptos de despliegue cloud mientras aprendía cómo un cliente móvil se comunica con servicios y datos persistentes.",
    highlights: ["Citas", "Flujos médicos", "Autenticación", "MongoDB", "Backend cloud"],
    badges: ["App móvil"],
  },
  pokedex: {
    eyebrow: "Primera build de Pokémon",
    desc: "Pokédex retro para Android conectada a PokéAPI con búsqueda, estadísticas, evoluciones y exploración de Pokémon.",
    story: "Esta fue mi primera aplicación seria de Android basada en Pokémon antes de jpokedex2. Conectó una interfaz móvil de inspiración retro con datos de PokéAPI para búsqueda, estadísticas, evoluciones y exploración de Pokémon. El proyecto me ayudó a comprender consumo de APIs, solicitudes asíncronas, navegación y flujos de UI en Android.",
    highlights: ["PokéAPI", "Búsqueda", "Estadísticas", "Evoluciones", "UI retro"],
    badges: ["App móvil"],
  },
  smartparking: {
    eyebrow: "Simulación de estacionamiento en tiempo real",
    desc: "Sistema inteligente de simulación de estacionamiento en tiempo real con flujo probabilístico de vehículos, analítica y dashboards dinámicos de monitoreo.",
    story: "SmartParking es un simulador web de estacionamiento inteligente construido alrededor de un motor probabilístico de vehículos. El sistema simula entradas y salidas, actualiza la ocupación en tiempo real y almacena información histórica para analítica. El proyecto me ayudó a trabajar con dashboards dinámicos, sincronización frontend/backend y visualización de datos mediante una arquitectura modular.",
    highlights: ["Motor de simulación", "Ocupación en vivo", "Analítica", "Datos históricos", "Dashboard"],
  },
  crudandroid: {
    title: "CRUD de Usuarios Android",
    eyebrow: "Fundamentos de Android",
    desc: "Uno de mis primeros CRUD en Android, enfocado en gestión local de usuarios y fundamentos de SQLite.",
    story: "Este fue uno de mis primeros proyectos Android durante mi etapa de TSU. Me introdujo al desarrollo nativo en Android, persistencia local y la estructura detrás de flujos básicos de una aplicación. Aunque las capturas y el repositorio originales ya no están disponibles, el proyecto fue un paso importante para entender cómo las interfaces se conectan con datos persistentes.",
    highlights: ["Gestión de usuarios", "CRUD", "SQLite", "UI Android", "Persistencia local"],
    badges: ["App móvil"],
  },
  daq: {
    eyebrow: "Arduino + Cloud",
    desc: "Experimento temprano de monitoreo con Arduino + cloud para visualización de sensores y datos ambientales.",
    story: "DAQ Sensor Monitor fue uno de mis primeros experimentos combinando sensores físicos, Arduino y visualización de datos conectada a la nube. El objetivo era recopilar información ambiental desde hardware y exponerla mediante una interfaz de software en lugar de mantener los datos aislados en el dispositivo. Me introdujo a conceptos de telemetría, adquisición de sensores, comunicación hardware/software y visualización remota.",
    highlights: ["Adquisición de sensores", "Telemetría", "Arduino", "Datos cloud", "Monitoreo"],
  },
  zarape: {
    eyebrow: "API Backend",
    desc: "Proyecto temprano de API CRUD backend enfocado en flujos de restaurante y fundamentos REST.",
    story: "El Zarape fue uno de mis primeros proyectos enfocados principalmente en desarrollo backend. El sistema exploró flujos orientados a restaurante mediante una API CRUD, combinando lógica de aplicación en Java con persistencia MySQL y operaciones estilo REST. Me ayudó a comprender la estructura de endpoints, flujos de solicitud y respuesta, interacción con bases de datos y separación entre clientes frontend y servicios backend.",
    highlights: ["Endpoints REST", "Flujo de restaurante", "MySQL", "CRUD", "Arquitectura backend"],
  },
  portfolio: {
    eyebrow: "Marca personal",
    desc: "Este sitio personal, rediseñado como un portafolio de desarrollador cinematográfico, minimalista y premium.",
    story: "Este portafolio es donde combino software, diseño, movimiento, personalidad y dirección creativa en una experiencia que se siente como un producto. No voy a incluir aquí el repositorio completo… porque técnicamente ya estás dentro del portafolio.",
    highlights: ["Diseño responsivo", "Modo oscuro", "Motion", "Marca personal", "Arquitectura de componentes"],
    badges: ["Web", "Personal"],
  },
};

export function localizeProject(project, spanish) {
  if (!spanish) return project;

  const translation = PROJECT_TRANSLATIONS_ES[project.id];
  if (!translation) return project;

  return {
    ...project,
    title: translation.title || project.title,
    eyebrow: translation.eyebrow || project.eyebrow,
    desc: translation.desc || project.desc,
    story: translation.story || project.story,
    highlights: translation.highlights || project.highlights,
    badges: project.badges?.map((badge, index) => ({
      ...badge,
      label: translation.badges?.[index] || badge.label,
    })),
    videos: project.videos?.map((video, index) => ({
      ...video,
      title: translation.videos?.[index] || video.title,
    })),
  };
}

