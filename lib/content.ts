export type Project = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  story?: string;
  category: string;
  tech: string[];
  image: string;
  liveUrl: string | null;
  repoUrl: string | null;
  featured: boolean;
  order: number;
  year?: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  skills: { name: string; abbr: string }[];
};

export type JourneyStep = {
  id: string;
  phase: string;
  title: string;
  body: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string[];
  publishedAt: string;
  published: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  published: boolean;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
};

export type Service = {
  id: string;
  title: string;
  blurb: string;
  bullets: string[];
};

export type Profile = {
  name: string;
  professionalName: string;
  brand: string;
  role: string;
  location: string;
  email: string;
  intro: string;
  story: string[];
  philosophy: string;
  approach: string[];
  values: { title: string; body: string }[];
  socials: { github: string; linkedin: string };
  availability: boolean;
  availabilityNote: string;
  stats: { label: string; value: string }[];
  photo: string;
};

export type Database = {
  profile: Profile;
  projects: Project[];
  skillGroups: SkillGroup[];
  journey: JourneyStep[];
  posts: BlogPost[];
  testimonials: Testimonial[];
  services: Service[];
  messages: Message[];
};

export const TECH_TICKER = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Three.js",
  "GSAP",
  "Framer Motion",
  "Supabase",
  "Firebase",
  "REST APIs",
  "Git",
  "GitHub",
  "Vercel",
  "Cloudflare",
  "Figma",
];

export const seed: Database = {
  profile: {
    name: "Ashele Caleb Olusegun",
    professionalName: "Caleb",
    brand: "CODE WITH CALEB",
    role: "Frontend Developer · UI/UX Designer · Aspiring Full-Stack Developer",
    location: "Nigeria",
    email: "calebashele@gmail.com",
    intro:
      "I am a creative and ambitious developer passionate about building modern digital experiences, interactive websites, beautiful interfaces, and useful software products.",
    story: [
      "My approach combines creativity, functionality, performance, and continuous learning. I started with plain HTML and CSS, obsessing over why one layout felt calm and another felt noisy. That curiosity is still the engine behind everything I build.",
      "Today I work mostly in React and Next.js, shaping interfaces that are fast, accessible and genuinely pleasant to use. I care about the details people feel rather than notice: the timing of a transition, the weight of a heading, the moment a form tells you it worked.",
      "I am now pushing into full-stack work — data models, authentication, APIs — because I want to own an idea from the first sketch to the last deploy.",
    ],
    philosophy:
      "Design and engineering are the same discipline seen from two angles. A great interface is an argument made with structure, rhythm and restraint — and it only counts if it survives real devices, real networks and real people.",
    approach: [
      "Understand the problem before touching the canvas — who is it for, what must it make easy.",
      "Sketch structure first: hierarchy, rhythm, then surface.",
      "Build accessible, semantic components that scale instead of one-off screens.",
      "Measure, refine, and cut anything that does not earn its place.",
    ],
    values: [
      { title: "Creativity", body: "Original thinking applied with intent, never decoration for its own sake." },
      { title: "Discipline", body: "Consistent craft on the unglamorous parts — naming, spacing, edge cases." },
      { title: "Faith", body: "Gratitude and humility in the work, and in the people I build it with." },
      { title: "Innovation", body: "Curiosity about new tools, tested against whether they truly help." },
      { title: "Continuous learning", body: "Every project is a chance to be measurably better than the last." },
      { title: "Excellence", body: "Ship work I would be proud to sign my name to." },
    ],
    socials: {
      github: "https://github.com/ashele1234",
      linkedin: "https://linkedin.com/in/ashele-caleb-a30374300",
    },
    availability: true,
    availabilityNote: "Open to freelance and collaboration",
    stats: [
      { label: "Focus", value: "Frontend" },
      { label: "Primary stack", value: "React / Next.js" },
      { label: "Disciplines", value: "Dev + Design" },
      { label: "Based in", value: "Nigeria" },
    ],
    photo: "/images/caleb.jpg",
  },
  projects: [
    {
      id: "p1",
      slug: "codify",
      name: "Codify",
      tagline: "A focused coding playground for learning by doing.",
      description:
        "A browser-based coding environment built around short, practical exercises. Clean editor layout, instant feedback and a distraction-free reading rhythm.",
      story:
        "Codify started as a way to practise the fundamentals without the overhead of a full IDE. The design problem was density: how much code, instruction and feedback can share one screen before the page starts to feel like a cockpit.\n\nThe answer was a strict three-column rhythm and a single accent colour reserved for the action the learner should take next. Everything else recedes into greyscale so the code stays the brightest thing on screen.",
      category: "Web App",
      tech: ["React", "JavaScript", "Tailwind CSS"],
      image: "/images/project-codify.jpg",
      liveUrl: "https://just-codify.web.app/",
      repoUrl: null,
      featured: true,
      order: 1,
      year: "2024",
    },
    {
      id: "p2",
      slug: "todo-app",
      name: "Todo App",
      tagline: "Task management that stays out of the way.",
      description:
        "A lightweight task manager with quick capture, filtering and persistent state. Built to explore component state, local persistence and keyboard-first interaction.",
      story:
        "The brief I gave myself was one line: adding a task should take less than a second and no thought. That meant a permanently focused input, optimistic updates and filters that never hide work silently.\n\nIt is a small app, but it taught me more about state shape than any larger project — every awkward interaction traced back to how the data was modelled.",
      category: "Web App",
      tech: ["React", "JavaScript", "CSS3"],
      image: "/images/project-todo.jpg",
      liveUrl: "https://todo-website-rho.vercel.app/",
      repoUrl: null,
      featured: true,
      order: 2,
      year: "2024",
    },
    {
      id: "p3",
      slug: "crypto-exchange",
      name: "Crypto Exchange Platform",
      tagline: "A market interface built for fast reading.",
      description:
        "A trading-style dashboard with live market cards, price movement and a dense data layout that still stays legible on small screens.",
      story:
        "Financial interfaces live or die on legibility. I rebuilt the market rows three times before landing on a layout that survives a phone: a fixed left column for the asset, a right-aligned numeric column with tabular figures, and colour used only for direction.\n\nThis project is where I learned to design with data, not around it.",
      category: "Fintech",
      tech: ["React", "TypeScript", "Tailwind CSS", "API integration"],
      image: "/images/project-crypto.jpg",
      liveUrl: "https://stake-contrarian-f6da810b.base44.app/",
      repoUrl: null,
      featured: true,
      order: 3,
      year: "2025",
    },
    {
      id: "p4",
      slug: "ecommerce-demo",
      name: "E-commerce Demo",
      tagline: "A storefront where the product leads.",
      description:
        "A commerce front-end with catalogue, product detail, cart and checkout flow — built to practise real-world state management and responsive merchandising.",
      story:
        "Commerce is a sequence of small confidences: does the cart remember me, did the size change, is the price final. I spent most of the build on those moments rather than the marketing pages — cart persistence, quantity edge cases, and a checkout that never loses the user's place.",
      category: "E-commerce",
      tech: ["React", "Tailwind CSS", "API integration"],
      image: "/images/project-ecommerce.jpg",
      liveUrl: "https://ladrac.com/",
      repoUrl: null,
      featured: true,
      order: 4,
      year: "2025",
    },
    {
      id: "p5",
      slug: "personal-portfolio",
      name: "Personal Portfolio",
      tagline: "The first site I built for myself.",
      description:
        "An earlier portfolio focused on bold typography and motion. It is the version that taught me how much of a brand lives in rhythm and restraint.",
      story:
        "Every developer should keep their first portfolio online. Mine is proof of progress: the type is louder, the spacing is tighter, and the motion is doing work that content should be doing.\n\nKeeping it public is a reminder that finished is a direction, not a destination.",
      category: "Portfolio",
      tech: ["React", "Framer Motion", "CSS3"],
      image: "/images/project-portfolio.jpg",
      liveUrl: "https://www-caleb-com.vercel.app/",
      repoUrl: "https://github.com/ashele1234",
      featured: false,
      order: 5,
      year: "2023",
    },
  ],
  skillGroups: [
    {
      id: "frontend",
      title: "Frontend",
      blurb: "The core of my practice — interface engineering with an obsession for detail.",
      skills: [
        { name: "HTML5", abbr: "H5" },
        { name: "CSS3", abbr: "CS" },
        { name: "JavaScript", abbr: "JS" },
        { name: "React", abbr: "Re" },
        { name: "Next.js", abbr: "Nx" },
        { name: "Tailwind CSS", abbr: "Tw" },
      ],
    },
    {
      id: "backend",
      title: "Backend",
      blurb: "Making the interface real: data, identity and the API in between.",
      skills: [
        { name: "Supabase", abbr: "Sb" },
        { name: "Firebase", abbr: "Fb" },
        { name: "API integration", abbr: "Api" },
        { name: "Authentication", abbr: "Au" },
      ],
    },
    {
      id: "design",
      title: "Design",
      blurb: "Structure, hierarchy and the reasoning behind every spacing decision.",
      skills: [
        { name: "UI/UX", abbr: "Ux" },
        { name: "Responsive design", abbr: "Rd" },
        { name: "Figma principles", abbr: "Fi" },
      ],
    },
    {
      id: "tools",
      title: "Tools",
      blurb: "The workshop — version control, editors and the deploy pipeline.",
      skills: [
        { name: "Git", abbr: "Gi" },
        { name: "GitHub", abbr: "Gh" },
        { name: "VS Code", abbr: "Vs" },
        { name: "Vercel", abbr: "Vc" },
        { name: "Cloudflare", abbr: "Cf" },
      ],
    },
  ],
  journey: [
    {
      id: "j1",
      phase: "Step 01",
      title: "Beginning the journey",
      body: "I opened an editor for the first time and wrote a page that did nothing. Curiosity did the rest — I wanted to know why the browser rendered it that way.",
    },
    {
      id: "j2",
      phase: "Step 02",
      title: "Learning HTML, CSS and JavaScript",
      body: "The fundamentals, taken seriously. Semantic markup, the box model, the cascade, then the language itself: functions, arrays, the DOM, events.",
    },
    {
      id: "j3",
      phase: "Step 03",
      title: "Exploring frontend development",
      body: "From static pages to interfaces with state. Responsive layout became a habit rather than an afterthought, and design stopped feeling like decoration.",
    },
    {
      id: "j4",
      phase: "Step 04",
      title: "Building real-world projects",
      body: "Small apps shipped to real URLs: a task manager, a storefront, a coding playground. Shipping taught me more than tutorials ever did.",
    },
    {
      id: "j5",
      phase: "Step 05",
      title: "Learning React and Next.js",
      body: "Component thinking, data flow and the discipline of reusable primitives. Next.js added routing, rendering strategy and a production mindset.",
    },
    {
      id: "j6",
      phase: "Step 06",
      title: "Exploring backend development",
      body: "Authentication, database schemas, row-level security and API design — the half of the product I used to treat as a black box.",
    },
    {
      id: "j7",
      phase: "Step 07",
      title: "Working toward full-stack",
      body: "The current chapter: owning a product end to end, from the first sketch to the last deploy, with craft at every layer.",
    },
  ],
  posts: [
    {
      id: "b1",
      slug: "why-i-design-before-i-code",
      title: "Why I design before I code",
      excerpt:
        "Skipping the sketch does not save time — it just moves the cost to a place where it is harder to pay.",
      body: "There is a tempting shortcut at the start of every project: open the editor and start building, because the design will reveal itself.\n\nIt rarely does. What actually happens is that decisions get made by accident — a spacing value chosen to fix one edge case, a colour picked because it was already in the file. Two weeks later you are negotiating with those accidents.\n\nDesigning first is not about pretty mockups. It is about naming the decisions before they are expensive:\n\n- What is the one thing this screen must make obvious?\n- What is the hierarchy after that?\n- Which interactions are load-bearing, and which are decoration?\n\nI sketch in greyscale. No colour, no imagery — just blocks, type scale and rhythm. If the layout works in greyscale it will work in colour. If it does not, colour is not going to save it.\n\nThe other reason is speed. A wrong layout caught in a sketch costs ten minutes. The same mistake caught after the components are wired costs a day.",
      category: "Process",
      tags: ["design", "process", "ui"],
      publishedAt: "2026-11-18",
      published: true,
    },
    {
      id: "b2",
      slug: "state-shape-is-the-real-architecture",
      title: "State shape is the real architecture",
      excerpt:
        "Most awkward UI traces back to a data model that did not match the way people actually use the screen.",
      body: "When a component feels clumsy, the first instinct is to add a flag. Then another. Soon you have `isOpen`, `isLoading`, `hasLoaded` and `isLoadingAfterOpen`, and every combination is a state you have to reason about.\n\nThe better question is whether the data is shaped like the problem.\n\nA task manager I built is the clearest example. My first model stored tasks in one flat array with a `done` boolean, and filtering happened at render time. That meant: filters could hide a task the user just created, counts could disagree with the visible list, and every new filter re-derived the same truth in a different place.\n\nRestructuring to `{ todo: Task[], done: Task[] }` — with moves happening in one function — deleted three flags and two effects. The UI got simpler because the model got honest.\n\nA few rules I now apply early:\n\n- Derive rather than store. If it can be computed from what you have, do not duplicate it.\n- Model the transition, not just the state. \"Move a task\" is the operation; the two lists are the result.\n- One source of truth per fact, even if it costs a lookup.\n\nState shape is invisible in a screenshot and decisive in maintenance.",
      category: "Engineering",
      tags: ["react", "architecture", "state"],
      publishedAt: "2026-12-02",
      published: true,
    },
    {
      id: "b3",
      slug: "three-js-on-a-budget",
      title: "Three.js on a budget",
      excerpt:
        "A 3D hero can cost you 2 MB and a dead mobile experience — or almost nothing, if you respect the device.",
      body: "The first version of my 3D hero shipped a 4 MB glTF model, three environment maps and a post-processing stack. It looked spectacular on my laptop and unusable on a mid-range phone.\n\nThe fix was not to remove the 3D. It was to stop treating every device as my laptop:\n\n- **Procedural over imported.** Geometry generated in code weighs nothing to download. A displaced icosahedron reads as expensive and costs a few kilobytes.\n- **Pixel ratio is a budget.** `Math.min(devicePixelRatio, 2)` on desktop, `1.5` on mobile. Nobody sees the difference; the GPU does.\n- **Fewer materials, fewer passes.** Bloom is beautiful and expensive. If the scene reads without it on a phone, gate it behind a capability check.\n- **Respect reduced motion.** A user who asked the operating system for calm should not receive a rotating planet.\n- **Always ship a fallback.** If WebGL fails, the hero still needs to be a hero.\n\nThe measure I use now is simple: does the page feel immediate on a throttled connection? If the answer is no, the 3D is not decoration I can afford.",
      category: "3D & WebGL",
      tags: ["three.js", "performance", "webgl"],
      publishedAt: "2026-12-21",
      published: true,
    },
  ],
  testimonials: [],
  services: [
    {
      id: "s1",
      title: "Website development",
      blurb: "Complete, production-ready sites built with React and Next.js.",
      bullets: ["Component architecture", "CMS or static content", "Deploy and handover"],
    },
    {
      id: "s2",
      title: "Landing page development",
      blurb: "A single page engineered to convert, with motion that earns its place.",
      bullets: ["Narrative structure", "Scroll choreography", "Analytics-ready"],
    },
    {
      id: "s3",
      title: "E-commerce development",
      blurb: "Catalogue, cart and checkout flows that stay fast and clear.",
      bullets: ["Product and cart state", "Checkout integration", "Mobile merchandising"],
    },
    {
      id: "s4",
      title: "UI implementation",
      blurb: "Design files translated into precise, reusable front-end code.",
      bullets: ["Pixel-accurate build", "Design tokens", "Accessible components"],
    },
    {
      id: "s5",
      title: "Website redesign",
      blurb: "Rebuilding an existing site around clarity, speed and current expectations.",
      bullets: ["UX audit", "Visual system", "Migration plan"],
    },
    {
      id: "s6",
      title: "Responsive optimization",
      blurb: "Making a site work properly on the devices people actually hold.",
      bullets: ["Breakpoint audit", "Touch interactions", "Performance pass"],
    },
  ],
  messages: [],
};
