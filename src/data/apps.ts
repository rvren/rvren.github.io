/**
 * The /apps page: what each product is for, the problems it solves, and its
 * screens. Name, tagline, description, tags and links come from projects.ts;
 * this file adds the detail, keyed by the product's name.
 *
 * Same rule as projects.ts: every claim is read from the product's own
 * repository at the version in `checkedAt`, never remembered. The screens are
 * real captures of that version filled with sample data, so no number in them
 * is a result and none may be quoted as one. Files are in public/apps/<slug>/,
 * each as name.webp (2400 px wide, phones 960) and name-sm.webp (half size).
 */

export type ShotImage = { src: string; alt: string };

export type Shot = {
  title: string;
  detail: string;
  /** One wide screen, or up to three phone screens side by side. */
  images: ShotImage[];
  phone?: boolean;
};

export type UseCase = {
  /** The problem, in the words of the person who has it. */
  problem: string;
  answer: string;
};

/**
 * The app's colours on /apps. `ground` is the panel behind its screens, with
 * `ink` for the words on it; `light` and `dark` colour its name in each theme.
 * Words need 4.5:1 on what they stand on, so check a new set before using it.
 */
export type AppLook = { ground: string; ink: string; light: string; dark: string };

export type AppDetail = {
  slug: string;
  checkedAt: string;
  /** What sort of thing it is, in two or three words. */
  kind: string;
  look: AppLook;
  highlights: string[];
  useCases: UseCase[];
  shots: Shot[];
  facts: { label: string; value: string }[];
  /** What in the screens is sample data. */
  shotNote: string;
};

/** The order on /apps. An app that is missing here comes after the rest. */
export const appOrder = [
  "Kinetiq",
  "Windtunnel",
  "Apogee",
  "plinth",
  "Sightglass",
  "BuildBoard",
  "OpenHub",
];

export const appDetails: Record<string, AppDetail> = {
  Windtunnel: {
    slug: "windtunnel",
    checkedAt: "windtunnel @ ea1ae09",
    kind: "Open source",
    look: { ground: "#6B4DF2", ink: "#FFFFFF", light: "#5B3FE0", dark: "#A897FF" },
    highlights: [
      "Five agents: an everyday user, an attacker, an outage tester, a load tester and a product reviewer.",
      "They dispute each other's findings, and a judge merges, ranks or rejects them.",
      "Evidence is checked by code. A finding that cites nothing real is dropped.",
      "Every accepted issue becomes a work order with acceptance criteria.",
    ],
    useCases: [
      {
        problem: "We have a one-paragraph requirement and a build starting Monday.",
        answer:
          "Paste it in. Windtunnel returns the probable risks and the questions the text leaves open. Answer them, and run the next version.",
      },
      {
        problem: "Each service passes review. The flaws are between them.",
        answer:
          "It reads all of a project's repositories together and points each issue at a file and line, including small ones that chain into a breach.",
      },
      {
        problem: "What do customers see if billing goes down?",
        answer:
          "Cut any part on purpose. The failure is traced through the code to the customer, step by step, with nothing running.",
      },
    ],
    shots: [
      {
        title: "A run, live",
        detail: "Five agents test a shop's seven services. Each finding leaves the tunnel as it is filed.",
        images: [{ src: "/apps/windtunnel/live.webp", alt: "A turbine sends five beams of light, one per agent, through a layered model of an application, with findings counted on the right" }],
      },
      {
        title: "The project cockpit",
        detail: "Which service each issue comes from, what kind it is and how severe.",
        images: [{ src: "/apps/windtunnel/cockpit.webp", alt: "A flow chart links seven services to kinds of issue and then to severity" }],
      },
      {
        title: "The report",
        detail: "Issues ranked by severity, with who filed each one and the size of its patch.",
        images: [{ src: "/apps/windtunnel/issues.webp", alt: "A ranked list of security issues beside a gauge of how fully the design is specified" }],
      },
      {
        title: "Issue to fix",
        detail: "An SQL injection with a patch checked against the file, and its work order.",
        images: [{ src: "/apps/windtunnel/fix.webp", alt: "A drawer shows a code change that turns search text into a query parameter" }],
      },
      {
        title: "Starting a run",
        detail: "Pick a project, describe an idea or choose its code, then start.",
        images: [{ src: "/apps/windtunnel/start.webp", alt: "A three-step form to start a Tunnel Run on a written requirement" }],
      },
    ],
    facts: [
      { label: "Runs on", value: "Your own machine, with Docker" },
      { label: "Models", value: "Claude, with your own API key" },
      { label: "Your code", value: "Read, never run. It never merges a pull request" },
      { label: "Licence", value: "MIT, open source" },
    ],
    shotNote: "Screens show the app's scripted sample run, not model output.",
  },

  plinth: {
    slug: "plinth",
    checkedAt: "plinth @ a6da6cf",
    kind: "Private beta",
    look: { ground: "#CFC4FF", ink: "#1A1233", light: "#6D4FC4", dark: "#CFC4FF" },
    highlights: [
      "Five steps: connect a repository, see the application mapped, install the SDK, decide, ship.",
      "Recommendations come from statistics, not an AI model, and show their margin of error.",
      "A second person approves every change, never the one who proposed it.",
      "A change is tried with a few customers first, and one click undoes it.",
    ],
    useCases: [
      {
        problem: "The features customers need most are buried.",
        answer:
          "Heat is drawn over the running product, part by part, and the parts people use most are proposed for a better place.",
      },
      {
        problem: "One dense screen has to suit every kind of customer.",
        answer:
          "Your own components are rearranged for each customer. Nothing new is generated on their screens.",
      },
      {
        problem: "We learn a lot from usage. Little of it ships.",
        answer:
          "A finding becomes a proposal with its evidence, then an approval, then a trial or a draft pull request.",
      },
    ],
    shots: [
      {
        title: "Heatmap",
        detail: "Click heat drawn over the running product, component by component.",
        images: [{ src: "/apps/plinth/heatmap.webp", alt: "Heat spots over the panels of a dashboard, strongest on Alerts" }],
      },
      {
        title: "A recommendation",
        detail: "Today's order beside the proposed one, with the evidence for each move.",
        images: [{ src: "/apps/plinth/recommendation.webp", alt: "Two ordered lists of panels above a bar chart of usage with error ranges" }],
      },
      {
        title: "Journeys",
        detail: "How visits reach a page, where they go next and where they leave.",
        images: [{ src: "/apps/plinth/journeys.webp", alt: "A flow diagram of visits arriving at and leaving the home page" }],
      },
      {
        title: "Brand",
        detail: "Colour templates with a live preview and contrast ratios.",
        images: [{ src: "/apps/plinth/brand.webp", alt: "Six colour templates beside a preview card and a list of contrast ratios" }],
      },
    ],
    facts: [
      { label: "Runs on", value: "The web, beside your own product" },
      { label: "Ships as", value: "Signed configuration or a draft pull request. It never merges" },
      { label: "End users", value: "No keystrokes, form values or recordings are collected" },
      { label: "Status", value: "Private beta, by request" },
    ],
    shotNote: "The product, people and usage shown are invented for a demo.",
  },

  Apogee: {
    slug: "apogee",
    checkedAt: "apogee @ 1d9d262",
    kind: "Browser game",
    look: { ground: "#FF7A3D", ink: "#1C0A02", light: "#C2410C", dark: "#FF8A52" },
    highlights: [
      "Orbit, flip, pull apart and cut open every rocket, with a person at its foot for scale.",
      "The flagships are modelled by hand from published dimensions. The rest are generated from theirs, and say so.",
      "One new course a day, the same for every pilot, with one scored attempt.",
      "Any ranked flight can be watched again from its seed and inputs.",
    ],
    useCases: [
      {
        problem: "How big is a Saturn V next to a Falcon 9, really?",
        answer:
          "Put any of 527 launch vehicles on the same measured floor, compare them, and open one up to see its stages and tanks.",
      },
      {
        problem: "I want a quick game that is still worth coming back to.",
        answer:
          "A flight takes minutes. You steer past birds, satellites and meteoroids, and tomorrow's course is a new one for everybody.",
      },
      {
        problem: "Browser leaderboards are always full of cheats.",
        answer:
          "No route accepts a score. The server referees each ranked flight as it happens and works the result out itself.",
      },
    ],
    shots: [
      {
        title: "Low Earth orbit",
        detail: "Steering a Saturn V past debris. The panel on the right plots the climb toward the Moon.",
        images: [{ src: "/apps/apogee/flight.webp", alt: "A rocket flies above the curve of the Earth at 750 km, with debris ahead and the Moon in the distance" }],
      },
      {
        title: "Cut open",
        detail: "Falcon Heavy pulled apart, with its tanks, fairing and payload showing.",
        images: [{ src: "/apps/apogee/cutaway.webp", alt: "An exploded cutaway of Falcon Heavy on a dark measured floor" }],
      },
      {
        title: "The details",
        detail: "Size, thrust, payload, cost and flight record beside each model.",
        images: [{ src: "/apps/apogee/hangar.webp", alt: "The Space Shuttle stands beside a panel of its specifications" }],
      },
      {
        title: "Past the satellites",
        detail: "155,720 km up, one hit from the end, with meteoroids closing in.",
        images: [{ src: "/apps/apogee/deep.webp", alt: "A rocket dodges large meteoroids with the Earth and the Moon behind it" }],
      },
      {
        title: "Today's launch",
        detail: "The daily course, the mystery rocket and the latest flights.",
        images: [{ src: "/apps/apogee/home.webp", alt: "A Saturn V on its launch pad at sunrise beside today's launch" }],
      },
    ],
    facts: [
      { label: "Runs on", value: "Any modern browser, WebGPU or WebGL 2" },
      { label: "Rockets", value: "527, from the public Launch Library" },
      { label: "Your data", value: "A callsign and a country code. No password" },
      { label: "Status", value: "Playable, still in development" },
    ],
    shotNote: "Captured from the live game. The flight is a practice run on autopilot.",
  },

  Kinetiq: {
    slug: "kinetiq",
    checkedAt: "kinetiq @ a3a0c9f",
    kind: "Web app",
    look: { ground: "#5BE38C", ink: "#08170E", light: "#0B7A3E", dark: "#5BE38C" },
    highlights: [
      "The camera recognises 25 movements, and the library covers 321 exercises to log by hand.",
      "Trainers and members see every time on their own clock, with the other person's beside it.",
      "A workout finished offline is kept on the phone and synced later.",
      "Members join a trainer only by accepting that trainer's invite link.",
    ],
    useCases: [
      {
        problem: "I lose count, and I never write my sets down.",
        answer:
          "Prop the phone up and train. It recognises the exercise, counts reps, scores form and logs each set when you stop.",
      },
      {
        problem: "I paid for twelve sessions. How many are left?",
        answer:
          "Rounds of any size show what is used, booked, left and owed, and the trainer and the member see the same count.",
      },
      {
        problem: "My clients book over text, in three time zones.",
        answer:
          "Trainers open their hours in bulk, members request a slot, and requests, plans and payments land in one place.",
      },
    ],
    shots: [
      {
        title: "Hands-free training",
        detail: "The week so far, reps and form counted live by the camera, and every workout on record.",
        phone: true,
        images: [
          { src: "/apps/kinetiq/phone-today.webp", alt: "A member's week: 2,027 of 2,500 points" },
          { src: "/apps/kinetiq/phone-camera.webp", alt: "The camera view recognises a bicep curl and counts five reps with a form score" },
          { src: "/apps/kinetiq/phone-history.webp", alt: "Points per week above a calendar of workouts" },
        ],
      },
      {
        title: "The trainer's day",
        detail: "Sessions, requests waiting for an answer, and payments to confirm.",
        images: [{ src: "/apps/kinetiq/trainer.webp", alt: "A trainer's home screen with today's sessions, revenue and requests" }],
      },
      {
        title: "Rounds and payments",
        detail: "A round of twelve for the member, and the month's takings for the trainer.",
        phone: true,
        images: [
          { src: "/apps/kinetiq/phone-wallet.webp", alt: "A ring shows three sessions left of twelve and a balance due" },
          { src: "/apps/kinetiq/phone-payments.webp", alt: "Money collected per month and a payment to confirm" },
        ],
      },
      {
        title: "Booking, both sides",
        detail: "Open times as a member sees them, and the same day on the trainer's timeline.",
        phone: true,
        images: [
          { src: "/apps/kinetiq/phone-book.webp", alt: "Open session times grouped by morning, afternoon and evening" },
          { src: "/apps/kinetiq/phone-coach-schedule.webp", alt: "A trainer's day timeline with booked and open slots" },
        ],
      },
      {
        title: "One client",
        detail: "Points, streak, sessions left and balance, with plans and billing a tab away.",
        images: [{ src: "/apps/kinetiq/client.webp", alt: "A client's page with a chart of points per week" }],
      },
    ],
    facts: [
      { label: "Runs on", value: "Any phone or browser, installable" },
      { label: "Wearables", value: "WHOOP and Apple Health" },
      { label: "Your data", value: "Camera video never leaves the phone" },
      { label: "Status", value: "Web app live. iOS and Android next" },
    ],
    shotNote: "Demo accounts with sample data. The camera view shows a simulated figure.",
  },

  Sightglass: {
    slug: "sightglass",
    checkedAt: "history-lens @ c12c7e0 (0.3.197)",
    kind: "Mac app",
    look: { ground: "#1B2B52", ink: "#F3F7FF", light: "#2F5BB8", dark: "#8FB4FF" },
    highlights: [
      "Reads nine browsers, from Chrome, Safari and Firefox to Arc and Vivaldi.",
      "An attention score out of 100, built from focus, depth, balance and consistency.",
      "The next step on Today comes from fixed rules, not an AI model.",
      "Calendar, GitHub, Jira, Slack and Claude connect only if you ask.",
    ],
    useCases: [
      {
        problem: "I was busy all day. Where did it go?",
        answer:
          "Browser history, app time and focus sessions become one daily score and a map of time by project.",
      },
      {
        problem: "I have an hour between meetings and no plan for it.",
        answer:
          "It finds the open stretch, suggests a task from your list and starts the timer on it.",
      },
      {
        problem: "When do I do my best work?",
        answer:
          "It learns your strongest hours from past sessions, and shows whether meetings leave you distracted.",
      },
    ],
    shots: [
      {
        title: "Today",
        detail: "One suggested next step, the attention score and your best hours.",
        images: [{ src: "/apps/sightglass/today.webp", alt: "A briefing says there is 1h 6m of open calendar, above an attention score of 91" }],
      },
      {
        title: "Atlas",
        detail: "Thirty days of focus as a map. Area is time, grouped by project.",
        images: [{ src: "/apps/sightglass/atlas.webp", alt: "A treemap of apps grouped by project" }],
      },
      {
        title: "Focus",
        detail: "A timer tied to a task, a label and the day's total.",
        images: [{ src: "/apps/sightglass/focus.webp", alt: "A focus timer at 18:12 on the task Draft release notes" }],
      },
      {
        title: "Calendar",
        detail: "The day drawn to scale, with every open gap ready to use.",
        images: [{ src: "/apps/sightglass/calendar.webp", alt: "A timeline of three meetings with the free time between them" }],
      },
      {
        title: "Trends",
        detail: "Browsing by category, and the hours each one tends to happen.",
        images: [{ src: "/apps/sightglass/trends.webp", alt: "A ring chart of browsing categories above an hour-by-hour heatmap" }],
      },
    ],
    facts: [
      { label: "Runs on", value: "macOS, Apple silicon and Intel" },
      { label: "Browsers", value: "Nine, read from a local copy" },
      {
        label: "Your data",
        value: "Stored and analysed on your Mac. By default only anonymous usage counts leave it",
      },
      { label: "Status", value: "Shipping, free to download" },
    ],
    shotNote: "Every project, meeting and number shown is made up.",
  },

  BuildBoard: {
    slug: "buildboard",
    checkedAt: "buildboard @ 834d393 (0.1.76)",
    kind: "Mac and web",
    look: { ground: "#00A865", ink: "#03130B", light: "#007A49", dark: "#2BD08B" },
    highlights: [
      "The canvas and the exported code read the same design, so they cannot drift apart.",
      "Edit a component or a token once, and every screen that uses it follows.",
      "Exports a Next.js app, a Vite app or plain HTML, with responsive classes.",
      "Built-in checks for alt text, labels and heading order before you export.",
    ],
    useCases: [
      {
        problem: "I design it, then an engineer builds it again.",
        answer:
          "What you lay out on the canvas is the React and Tailwind you ship. Export it, or push it to GitHub as a pull request.",
      },
      {
        problem: "Mockups look finished until real data arrives.",
        answer:
          "Bind a screen to an API or a constant, map its fields, and repeat a card once for every item.",
      },
      {
        problem: "The design file, the API sketch and the flow live in three tools.",
        answer:
          "Screens, services, sequence diagrams and the flow between pages sit in one project, saved on your machine.",
      },
    ],
    shots: [
      {
        title: "Canvas and code",
        detail: "Select anything on the canvas and the React it exports is beside it.",
        images: [{ src: "/apps/buildboard/code.webp", alt: "A stat card is selected on a landing page, with its React component in the code panel" }],
      },
      {
        title: "Live data",
        detail: "Preview mode: one trail card repeated for each item in a data source.",
        images: [{ src: "/apps/buildboard/preview.webp", alt: "A grid of six trail cards filled from data" }],
      },
      {
        title: "Design system",
        detail: "Tokens for light and dark, theme presets and reusable components.",
        images: [{ src: "/apps/buildboard/system.webp", alt: "A page of design tokens, custom components and button variants" }],
      },
      {
        title: "Project overview",
        detail: "Screens, data, components and architecture at a glance.",
        images: [{ src: "/apps/buildboard/overview.webp", alt: "A project overview with counts of screens, components and data sources" }],
      },
      {
        title: "Architecture",
        detail: "Services and how they talk, drawn from a simple list.",
        images: [{ src: "/apps/buildboard/architecture.webp", alt: "A diagram connects a web app to an API, accounts, a database and a queue" }],
      },
    ],
    facts: [
      { label: "Runs on", value: "macOS, and in any browser" },
      { label: "Exports", value: "React with Tailwind, or HTML" },
      { label: "Your data", value: "Projects stay on your machine. No account" },
      { label: "Status", value: "Shipping, free to download" },
    ],
    shotNote: "The project shown, Trailhead, is a sample.",
  },

  OpenHub: {
    slug: "openhub",
    checkedAt: "openhub @ db2e260 (0.1.0)",
    kind: "Mac app",
    look: { ground: "#10301F", ink: "#EAFFF4", light: "#15704A", dark: "#5FE3A8" },
    highlights: [
      "Code, commits, issues and pull requests in one window, read from a database on your Mac.",
      "No GitHub account or token needed.",
      "Four AI helpers: explain a file, review a pull request, triage an issue, sum up a repository.",
      "Press ⌘K to search, or paste a GitHub link to open it.",
    ],
    useCases: [
      {
        problem: "This codebase is new to me. Where do I start?",
        answer:
          "Files, history, pull requests and issues sit in one window instead of a dozen tabs, and any file can be explained in plain words.",
      },
      {
        problem: "I read open source on trains and planes.",
        answer:
          "Synced lists, and every file or change you have already opened, are read from your own disk.",
      },
      {
        problem: "What does this pull request do, and what could it break?",
        answer:
          "Description, labels and changes share one page, and the AI review gives a short summary with its risks.",
      },
    ],
    shots: [
      {
        title: "Home",
        detail: "Repositories you opened lately, and a few good ones to start with.",
        images: [{ src: "/apps/openhub/home.webp", alt: "The home screen lists recent and featured repositories under a search field" }],
      },
      {
        title: "A pull request",
        detail: "What it changes and why, above the coloured lines, with an AI review a click away.",
        images: [{ src: "/apps/openhub/pull.webp", alt: "A merged pull request with its description, labels and code changes" }],
      },
      {
        title: "Reading code",
        detail: "A file from the tokio project, highlighted, with a button to explain it.",
        images: [{ src: "/apps/openhub/code.webp", alt: "A highlighted Rust file with line numbers and an Explain file button" }],
      },
      {
        title: "An issue",
        detail: "The full report with its labels. AI triage suggests a type, labels and a next step.",
        images: [{ src: "/apps/openhub/issue.webp", alt: "An open bug report with labels and an AI triage button" }],
      },
      {
        title: "Search",
        detail: "One shortcut from anywhere to any public repository.",
        images: [{ src: "/apps/openhub/search.webp", alt: "A search palette lists repositories over a blurred home screen" }],
      },
    ],
    facts: [
      { label: "Runs on", value: "macOS, Apple silicon and Intel" },
      { label: "AI", value: "Claude, with your own API key" },
      { label: "Your data", value: "A database on your Mac. It never writes to GitHub" },
      { label: "Status", value: "Early build, MIT open source" },
    ],
    shotNote: "Screens show public repositories on GitHub.",
  },
};
