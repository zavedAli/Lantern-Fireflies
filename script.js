/**
 * Aishika Das — Asian Heritage Glassmorphism UI/UX Developer Portfolio Script
 * Palette: #3368A0 (Deep Ocean Blue), #66A3BF (Slate Blue), #C8DFDB (Seafoam), #F2EFE7 (Warm Canvas)
 * Typography: Cormorant Garamond + Outfit | Asian Artisan Iconography
 */

// ==========================================================================
// MASTER PORTFOLIO DATA SCHEMA & DUAL-PERSISTENCE ENGINE
// ==========================================================================
const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: "Aishika Das",
    role: "UI/UX Designer & Prompt Engineer",
    location: "Kolkata, India",
    email: "aishikadas31@gmail.com",
    phone: "+91 9836751669",
    phoneRaw: "9836751669",
    linkedin: "in/aishika-das",
    linkedinUrl: "https://linkedin.com/in/aishika-das/",
    heroTagline: "UI/UX Designer & Prompt Engineer",
    heroBio: "I turn complex systems into clear, intuitive digital experiences.\nFrom enterprise SaaS and data dashboards to scalable design systems, I design with both people and clarity in mind.\nCurious by nature and detail-driven by design, I explore how UX, systems thinking, and AI can create better ways to work.",
    avatarInitials: "AD"
  },
  about: {
    tagline: "Philosophy & Background",
    heading: "About Me",
    subtext: "Designing at the intersection of human intuition, systemic architecture, and intelligent workflow automation.",
    title: "Crafting Purposeful Digital Experiences",
    subtitle: "UI/UX Designer & Prompt Engineer • Kolkata, India",
    bioParagraphs: [
      "I am a UI/UX Designer dedicated to turning dense workflows into calm, intuitive digital environments. My design practice is anchored in empathetic user research, structured information architecture, and scalable atomic component systems.",
      "Currently at Habot Connect DMCC, I craft enterprise SaaS dashboards, internal corporate tooling, and responsive web platforms. Alongside interface design, I specialize in Prompt Engineering — structuring context frameworks and prompt architectures for Gemini and NotebookLM to supercharge UX research, data extraction, and executive decision flows."
    ],
    pillars: [
      {
        title: "Human-Centered Clarity",
        desc: "Prioritizing cognitive ease, ergonomic navigation, and accessible WCAG AA standards in every interface."
      },
      {
        title: "Systemic Precision",
        desc: "Building tokenized Figma libraries, Material Design 3 variables, and developer-ready design handoffs."
      },
      {
        title: "AI Workflow Acceleration",
        desc: "Harnessing structured LLM prompting to synthesize user insights, benchmark heuristics, and validate UX faster."
      }
    ],
    focusAreas: [
      "Enterprise SaaS",
      "Data Dashboards",
      "Design Systems",
      "E-Commerce UX",
      "Mobile App Design",
      "Prompt Engineering",
      "Material Design 3",
      "Accessibility (WCAG)"
    ],
    facts: [
      { label: "Experience", val: "1.5+ Years (Industry & Apprenticeship)" },
      { label: "Education", val: "Calcutta University & Google UX Certified" },
      { label: "Primary Tooling", val: "Figma, FigJam, Gemini, NotebookLM" },
      { label: "Location", val: "Kolkata, India (Open to Remote / Relocation)" }
    ]
  },
  projects: [
    {
      id: "real-estate-web",
      title: "Real Estate Website",
      category: "featured",
      categoryLabel: "Featured Project",
      desc: "A modern property discovery and investment platform featuring interactive neighborhood map filters, 3D tour previews, sticky mortgage calculations, and clean architectural cards.",
      tags: ["Figma", "UI/UX Design", "Responsive Web", "Property Discovery"],
      figmaUrl: "https://www.figma.com/design/LfTSZibvzVQYyTkgMLe0a2/-Aishika--real-estate-FP?node-id=0-1&p=f&t=bqDFZfFJ33o4iP9V-0",
      metrics: [
        { number: "4.9/5", label: "User Usability Rating" },
        { number: "8+", label: "Responsive Breakpoints" },
        { number: "100%", label: "Custom Component Kit" }
      ],
      problem: "Real estate websites often overwhelm buyers with disorganized filters, low-resolution media, and clunky calculation forms.",
      solution: "Engineered a card-based visual discovery UI with dual list/map split view, sticky price calculators, and seamless direct agent booking.",
      process: "Conducted competitive benchmarking, built modular property card components with micro-interactions, and tested mobile search usability.",
      deliverables: [
        "Full Figma Design System",
        "High-Fidelity Desktop & Mobile Prototypes",
        "Custom Property Card Micro-Interactions",
        "Map & Filter Component System"
      ]
    },
    {
      id: "fitness-gym-web",
      title: "Gym Website",
      category: "featured",
      categoryLabel: "Featured Project",
      desc: "High-energy fitness portal and gym membership platform with dynamic workout tracking, trainer scheduling, class reservations, and interactive telemetry widgets.",
      tags: ["Figma", "UI/UX Design", "Fitness & Gym", "Gamification"],
      figmaUrl: "https://www.figma.com/design/msXjKozJ8SaVMFzxzXv8f6/Fitness?t=bqDFZfFJ33o4iP9V-0",
      metrics: [
        { number: "52%", label: "Booking Conversion Boost" },
        { number: "15+", label: "Micro-animations" },
        { number: "Adaptive", label: "Tonal UI Themes" }
      ],
      problem: "Gym members found tracking class schedules and coach availability cumbersome on generic booking platforms.",
      solution: "Crafted a vibrant visual design with interactive calendar widgets, streak tracking badges, and one-tap spot reservations.",
      process: "Created user personas for casual gym-goers vs. athletes, designed quick-booking modal flows, and defined motion design guidelines.",
      deliverables: [
        "Full Figma Interactive Prototype",
        "Motion UI Specifications",
        "Trainer & Schedule Flow Kit",
        "Responsive Mobile Views"
      ]
    },
    {
      id: "beauty-ecommerce",
      title: "Beauty Product Purchasing Website",
      category: "featured",
      categoryLabel: "Featured Project",
      desc: "An elegant, high-conversion e-commerce storefront for beauty & skincare products, featuring curated product grids, shade selectors, ingredients transparency, and quick-checkout funnels.",
      tags: ["Figma", "E-Commerce UX", "Beauty & Cosmetics", "Product Catalog"],
      figmaUrl: "https://www.figma.com/design/sQuvi3s9yoGOEu8DZFvW3D/Beauty-Products?t=bqDFZfFJ33o4iP9V-0",
      metrics: [
        { number: "4.9★", label: "Customer Experience Rating" },
        { number: "34%", label: "Checkout Funnel Gain" },
        { number: "100%", label: "Mobile-First Design" }
      ],
      problem: "Online beauty consumers often experience decision fatigue when navigating dense skincare inventories without clear ingredient guides and visual shade finders.",
      solution: "Crafted a clean, luxurious interface with tactile beauty swatch selectors, customer review carousels, and an instant add-to-bag sticky drawer.",
      process: "Benchmarked luxury cosmetic e-commerce experiences, structured visual hierarchy around high-res product photography, and tested rapid 2-step checkout flows in Figma.",
      deliverables: [
        "Full Figma Interactive Design File",
        "Product Detail Screen Flows",
        "Cart & Checkout UI System",
        "Mobile Responsive Views"
      ]
    },
    {
      id: "mobile-signup",
      title: "Mobile Sign-Up Screen Design",
      category: "featured",
      categoryLabel: "Featured Project",
      desc: "A sleek, ergonomic mobile authentication and sign-up flow designed during internship at Codsoft, focusing on low user friction, social OAuth integrations, and micro-interactions.",
      tags: ["Figma", "Mobile UI/UX", "Onboarding Flow", "Authentication"],
      figmaUrl: "https://www.figma.com/design/bUgJfOME4DCJhtYaWkjhNo/Codsoft-1?t=bqDFZfFJ33o4iP9V-0",
      metrics: [
        { number: "95%", label: "Frictionless Flow Score" },
        { number: "3-Step", label: "Guided Registration" },
        { number: "<45s", label: "Avg Onboarding Time" }
      ],
      problem: "Complex multi-field mobile registration forms cause high drop-off rates and user fatigue during initial app onboarding.",
      solution: "Architected a progressive, step-by-step mobile sign-up screen with clear visual feedback, social login buttons, inline validation, and accessible password toggles.",
      process: "Analyzed mobile UX best practices, created ergonomic thumb-zone wireframes, and prototyped smooth micro-transitions for form input states in Figma.",
      deliverables: [
        "Figma Mobile UI Kit",
        "Authentication & Onboarding Flow",
        "Micro-interaction States",
        "Interactive Mobile Prototype"
      ]
    },
    {
      id: "coffee-ecommerce",
      title: "Coffee Purchasing Website",
      category: "featured",
      categoryLabel: "Featured Project",
      desc: "Sensory-driven e-commerce experience for specialty coffee lovers, featuring bean roast flavor profiles, subscription builders, and brewing guides.",
      tags: ["Figma", "E-Commerce UX", "Specialty Coffee", "Subscription Flow"],
      figmaUrl: "https://www.figma.com/design/DYW7rclHZUxMPKznecC15G/coffee?t=bqDFZfFJ33o4iP9V-0",
      metrics: [
        { number: "38%", label: "Average Order Value Boost" },
        { number: "4.8★", label: "Checkout Usability Score" },
        { number: "12+", label: "Flavor Profile Radar Sets" }
      ],
      problem: "Online coffee buyers struggle to gauge aroma, acidity, and roast levels through plain thumbnail grids.",
      solution: "Created an interactive flavor profile selector and customizable recurring subscription box builder with warm, artisanal aesthetics.",
      process: "Researched sensory e-commerce patterns, designed visual flavor radar cards, and simplified the multi-step checkout funnel in Figma.",
      deliverables: [
        "Visual Identity & Moodboard",
        "Figma E-Commerce Prototype",
        "Checkout Flow Optimization Wireframes",
        "Subscription Builder UI"
      ]
    },
    {
      id: "hr-dashboard",
      title: "Enterprise HR Analytics Dashboard",
      category: "enterprise",
      categoryLabel: "Enterprise SaaS",
      desc: "A scalable enterprise workforce analytics and payroll dashboard adhering strictly to Material Design principles, component-based tokens, and dense data visualizations in Figma.",
      tags: ["Figma", "Material Design 3", "Enterprise UX", "Design Systems"],
      metrics: [
        { number: "42%", label: "Task Speed Increase" },
        { number: "100%", label: "Material 3 Compliance" },
        { number: "35k+", label: "Active Daily Users" }
      ],
      problem: "Enterprise HR managers faced fragmented systems for tracking workforce distribution, compliance, and payroll approval queues, creating operational bottlenecks.",
      solution: "Architected a unified component-based design system in Figma with auto-layout tokens, multi-tier filters, and contextual alert drawers for seamless employee management.",
      process: "Conducted stakeholder interviews, mapped end-to-end payroll approval user journeys, designed low-fidelity wireframes, established Material 3 token variables, and built high-fidelity interactive prototypes in Figma.",
      deliverables: [
        "Atomic Design System Library",
        "Interactive Figma Prototype",
        "Responsive Desktop & Tablet Layouts",
        "WCAG 2.2 AA Accessibility Spec"
      ]
    },
    {
      id: "wf-to-df",
      title: "Workflow to Data Flow (WF → DF) Transformation",
      category: "enterprise",
      categoryLabel: "Systems Design",
      desc: "A strategic digital transformation initiative converting static, human-step business workflows into automated, reactive data-flow pipelines.",
      tags: ["Workflow Analysis", "Data Flow Design", "System Architecture", "Enterprise UX"],
      metrics: [
        { number: "78%", label: "Automated Data Processing" },
        { number: "3.5x", label: "Pipeline Velocity Gain" },
        { number: "0", label: "Data Loss in Migration" }
      ],
      problem: "Legacy operations relied on manual spreadsheet handoffs and static paperwork flowcharts, creating data silos and making real-time tracking impossible.",
      solution: "Designed visual data pipeline blueprints, state machines, and interface nodes that allow stakeholders to inspect real-time data transformations instead of manual checkpoints.",
      process: "Audited existing manual approval loops, mapped state transitions into reactive data streams, and created visual telemetry dashboard components.",
      deliverables: [
        "WF to DF Mapping Matrix",
        "State Transition Diagrams",
        "Real-time Telemetry UI",
        "Process Transformation Documentation"
      ]
    },
    {
      id: "ai-prompt-engineering",
      title: "AI Research & NotebookLM Knowledge Base",
      category: "enterprise",
      categoryLabel: "AI & Knowledge Systems",
      desc: "Structured prompt frameworks for Gemini and curated NotebookLM knowledge architectures enabling executive decision extraction and enterprise research acceleration.",
      tags: ["Google Gemini", "NotebookLM", "Context Engineering", "Prompt Design"],
      metrics: [
        { number: "5x", label: "Research Synthesis Speed" },
        { number: "94%", label: "Doc Extraction Accuracy" },
        { number: "12+", label: "Knowledge Bases Built" }
      ],
      problem: "Cross-functional teams struggled to extract actionable intelligence from hundreds of dense PDFs, market reports, and internal policy documents.",
      solution: "Formulated multi-shot prompt schemas, chain-of-thought instructions, and indexed NotebookLM knowledge graphs with custom source groundings for instant semantic search.",
      process: "Created structured context templates for Gemini, curated domain-specific reference corpora in NotebookLM, and benchmarked output factual accuracy.",
      deliverables: [
        "Enterprise Prompt Playbook",
        "NotebookLM Source Architecture",
        "Evaluation Benchmarks",
        "Team Training Guides"
      ]
    }
  ],
  experience: [
    {
      id: "exp-1",
      company: "Habot Connect DMCC",
      role: "UI/UX Designer & Prompt Engineer",
      period: "October 2025 — Present",
      current: true,
      pillars: [
        {
          title: "Enterprise UI & System Design",
          desc: "Designed comprehensive HR analytics dashboards, corporate portals, and enterprise workflows. Applied Material Design principles, component-based tokens, and responsive Figma libraries."
        },
        {
          title: "AI & Prompt Engineering",
          desc: "Developed structured prompt frameworks for Google Gemini and NotebookLM to assist teams with research analysis, documentation synthesis, and executive decision extraction."
        },
        {
          title: "WF to DF Transformation",
          desc: "Contributed to the core organizational initiative converting legacy manual business Workflows (WF) into automated, real-time reactive Data Flow (DF) structures."
        }
      ]
    },
    {
      id: "exp-2",
      company: "Codsoft",
      role: "UI/UX Designer (Internship)",
      period: "Aug 2025 – Oct 2025",
      current: false,
      pillars: [
        {
          title: "Mobile App & Onboarding UI",
          desc: "Designed frictionless mobile user onboarding flows, authentication systems, and sign-up interfaces with focus on conversion optimization and user experience clarity."
        },
        {
          title: "Interactive Prototyping",
          desc: "Crafted high-fidelity micro-interactions and interactive component prototypes in Figma, testing navigation ergonomics and gestural transitions."
        },
        {
          title: "Usability & Design Iteration",
          desc: "Conducted heuristic evaluation and user flow testing to identify friction points and enhance screen-to-screen task completion speeds."
        }
      ]
    },
    {
      id: "exp-3",
      company: "Webskitters Technology Solutions Private Ltd.",
      role: "UI/UX Designer (Apprenticeship)",
      period: "Dec 2024 – Oct 2025",
      current: false,
      pillars: [
        {
          title: "Web & E-Commerce Platforms",
          desc: "Conceptualized and designed responsive digital storefronts, landing pages, and web applications catering to diverse industry verticals including retail and fitness."
        },
        {
          title: "Component Systems & Figma Libraries",
          desc: "Built and organized structured component libraries, auto-layout UI blocks, and style guides to streamline project turnaround and maintain design coherence."
        },
        {
          title: "Developer Handoff & Collaboration",
          desc: "Worked directly alongside frontend engineering teams to ensure pixel-perfect fidelity, precise responsive breakpoints, and WCAG AA accessibility standards."
        }
      ]
    }
  ],
  skills: [
    {
      id: "skill-ui",
      category: "UI/UX Design",
      badge: "11 Capabilities",
      desc: "Translating complex workflows into intuitive user experiences through qualitative user research, ergonomic wireframing, enterprise dashboards, and scalable multi-platform design.",
      items: [
        "User Research & Personas",
        "User Flows & Wireframing",
        "Information Architecture",
        "Interactive Prototyping",
        "Usability Testing & Heuristics",
        "Responsive Web & Mobile",
        "Enterprise SaaS Dashboards",
        "Design Systems Architecture",
        "Visual & Spatial UI Design",
        "Micro-Interactions",
        "Developer Handoff Specs"
      ]
    },
    {
      id: "skill-ai",
      category: "AI & Prompt Engineering",
      badge: "9 Workflows",
      desc: "Architecting structured prompt frameworks, context injection pipelines, and LLM-accelerated research workflows for digital product teams.",
      items: [
        "Structured Prompt Design",
        "Context & Persona Framing",
        "AI-Assisted UX Ideation",
        "Information & Insight Extraction",
        "Workflow Decision Mapping",
        "Knowledge Base Architecture",
        "Research Synthesis Automation",
        "Prompt Evaluation & Testing",
        "Few-Shot Pattern Engineering"
      ]
    },
    {
      id: "skill-tools",
      category: "Tools & Software",
      badge: "Primary Stack",
      desc: "Expert tooling across rapid vector drafting, advanced component variables, and generative AI models.",
      items: [
        "Figma & FigJam",
        "Google Gemini Pro",
        "Google NotebookLM",
        "Adobe Photoshop",
        "Adobe Illustrator"
      ]
    },
    {
      id: "skill-standards",
      category: "Design Systems & Specs",
      badge: "Standards",
      desc: "Rigorous adherence to atomic design tokens, accessible color contrasts, and systematic UI libraries.",
      items: [
        "Material Design 3",
        "WCAG AA Accessibility",
        "Typography Scalability",
        "Color & Contrast Semantics",
        "Spatial 8pt Grid Systems",
        "Component Variable Sets",
        "Consistent UI Patterns"
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      title: "Google UX Design Professional Certificate",
      institution: "Coursera | Authorized by Google",
      period: "2024",
      desc: "Comprehensive 7-course program covering the complete UX lifecycle: user research, wireframing, high-fidelity prototypes in Figma, usability testing, and accessible multi-platform design.",
      extra: "Authorized by Google"
    },
    {
      id: "edu-2",
      title: "Bachelor's Degree",
      institution: "Calcutta University (2020 — 2023)",
      period: "2020 — 2023",
      desc: "Graduated with a CGPA of 7.07. Fostered analytical problem-solving skills, structured research methodologies, and multidisciplinary communications.",
      extra: "Higher Secondary: (2018 — 2020) | Score: 83%"
    }
  ],
  adminAuth: {
    username: "admin",
    password: "Aishika@2026!",
    recoveryEmail: "aishikadas31@gmail.com"
  }
};

let portfolioData = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
let currentProjectFilter = "all";

// Master Data Source URL (Hosted GitHub Gist)
const GIST_ID = "b893b4cb31d112170977bee8acdc576e";
const GIST_FILENAME = "ADP data";
const REMOTE_PORTFOLIO_DATA_URL = `https://gist.githubusercontent.com/zavedAli/${GIST_ID}/raw/${encodeURIComponent(GIST_FILENAME)}`;

// --- Dual-Persistence Data Loading & Reactive Initialization ---
async function loadPortfolioData() {
  const localCache = localStorage.getItem("aishika_portfolio_data");
  if (localCache) {
    try {
      const parsed = JSON.parse(localCache);
      if (parsed && parsed.profile && parsed.projects) {
        portfolioData = parsed;
      }
    } catch (e) {
      portfolioData = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
    }
  } else {
    portfolioData = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
  }

  // 1. Immediately render cached/default state (Zero Blank Paint)
  renderAllPortfolioContent();

  // 2. Fetch master JSON from hosted Gist (with local fallback)
  try {
    const fetchUrl = REMOTE_PORTFOLIO_DATA_URL + "?t=" + Date.now();
    let response = await fetch(fetchUrl);
    if (!response.ok) {
      // Fallback to local portfolio-data.json if remote fails
      response = await fetch("portfolio-data.json?t=" + Date.now());
    }
    if (response.ok) {
      const data = await response.json();
      if (data && data.profile) {
        portfolioData = data;
        localStorage.setItem("aishika_portfolio_data", JSON.stringify(data));
        renderAllPortfolioContent();
      }
    }
  } catch (err) {
    console.log("Hosted Gist fetch error, attempting local fallback:", err);
    try {
      const fallbackRes = await fetch("portfolio-data.json?t=" + Date.now());
      if (fallbackRes.ok) {
        const data = await fallbackRes.json();
        if (data && data.profile) {
          portfolioData = data;
          renderAllPortfolioContent();
        }
      }
    } catch (localErr) {
      console.log("Static/local mode active.");
    }
  }
}

// --- Real-Time GitHub Gist Cloud Sync ---
async function syncPortfolioToGitHubGist(data, notifyUser = false) {
  const token = (localStorage.getItem("aishika_github_gist_token") || "").trim();
  if (!token) {
    updateAdminSyncStatus(true, "Saved Locally (Add GitHub Token to sync Cloud Gist)");
    return { success: false, reason: "NO_TOKEN" };
  }

  updateAdminSyncStatus(false, "Syncing changes to GitHub Gist...");
  try {
    const res = await fetch(`https://api.github.com/gists/${GIST_ID}`, {
      method: "PATCH",
      headers: {
        "Accept": "application/vnd.github+json",
        "Authorization": `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28"
      },
      body: JSON.stringify({
        description: "Updated portfolio data from Admin CMS",
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(data, null, 2)
          }
        }
      })
    });

    if (res.ok) {
      updateAdminSyncStatus(true, "Synchronized to GitHub Gist & Browser Storage");
      const timestamp = new Date().toLocaleTimeString();
      const syncStatusEl = document.getElementById("adminGistLastSyncText");
      if (syncStatusEl) {
        syncStatusEl.textContent = `Last synced to GitHub Gist at ${timestamp}`;
        syncStatusEl.style.color = "#2ee59d";
      }
      if (notifyUser) {
        showAdminToast("☁️ Synced to GitHub Gist successfully!", "success");
      }
      return { success: true };
    } else {
      const errJson = await res.json().catch(() => ({}));
      const msg = errJson.message || ("HTTP " + res.status);
      updateAdminSyncStatus(false, `Gist sync failed: ${msg}`);
      if (notifyUser) {
        showAdminToast(`Gist sync failed: ${msg}`, "error");
      }
      return { success: false, reason: msg };
    }
  } catch (err) {
    console.error("Gist sync error:", err);
    updateAdminSyncStatus(false, "GitHub Gist network connection error");
    if (notifyUser) {
      showAdminToast("Network error syncing to GitHub Gist", "error");
    }
    return { success: false, reason: err.message };
  }
}

async function savePortfolioData(newData, notify = true) {
  portfolioData = newData;

  // 1. LocalStorage Instant Cache
  try {
    localStorage.setItem("aishika_portfolio_data", JSON.stringify(newData));
  } catch (e) {
    console.error("LocalStorage write error:", e);
  }

  // 2. Local Backend Disk Save API (if local dev server is running)
  try {
    fetch("/api/save-data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newData, null, 2)
    }).catch(() => {});
  } catch (e) {}

  // 3. Reactive UI Re-render
  renderAllPortfolioContent();
  refreshAdminDashboardUI();

  // 4. Cloud Push: Automatically patch GitHub Gist
  const token = localStorage.getItem("aishika_github_gist_token");
  if (token) {
    const syncRes = await syncPortfolioToGitHubGist(newData, false);
    if (notify) {
      if (syncRes.success) {
        showAdminToast("☁️ Saved & Synced to GitHub Gist live!", "success");
      } else {
        showAdminToast(`Saved locally (Gist sync: ${syncRes.reason})`, "warning");
      }
    }
  } else {
    updateAdminSyncStatus(true, "Saved to Browser Storage (Token not configured)");
    if (notify) {
      showAdminToast("💾 Saved locally! (Enter token in 'Cloud Sync' tab to update Gist)", "success");
    }
  }
}

function updateAdminSyncStatus(active, text) {
  const statusEl = document.getElementById("adminSyncStatusText");
  if (statusEl) {
    statusEl.textContent = text || (active ? "Connected to Master JSON State" : "Offline Cache Mode");
  }
}

// --- GitHub Gist Token & Settings Helpers ---
function saveGitHubGistToken() {
  const tokenInput = document.getElementById("adminGitHubTokenInput");
  const token = (tokenInput?.value || "").trim();
  if (!token) {
    showAdminToast("Please enter a valid GitHub Personal Access Token", "warning");
    return;
  }
  localStorage.setItem("aishika_github_gist_token", token);
  showAdminToast("🔑 Token saved! Testing sync to Gist...", "info");
  syncPortfolioToGitHubGist(portfolioData, true);
  refreshGitHubSyncUI();
}

function removeGitHubGistToken() {
  localStorage.removeItem("aishika_github_gist_token");
  const tokenInput = document.getElementById("adminGitHubTokenInput");
  if (tokenInput) tokenInput.value = "";
  showAdminToast("🗑️ GitHub Token removed", "info");
  refreshGitHubSyncUI();
}

function triggerManualGistSync() {
  showAdminToast("⏳ Syncing current portfolio data to GitHub Gist...", "info");
  syncPortfolioToGitHubGist(portfolioData, true);
}

function toggleGistTokenVisibility() {
  const input = document.getElementById("adminGitHubTokenInput");
  if (!input) return;
  const isNowText = input.type === "password";
  input.type = isNowText ? "text" : "password";
  const wrapper = input.closest(".admin-input-wrapper");
  const toggleBtn = wrapper ? wrapper.querySelector(".btn-toggle-pwd") : null;
  if (toggleBtn) {
    if (isNowText) {
      toggleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;
      toggleBtn.title = "Hide token";
    } else {
      toggleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
      toggleBtn.title = "Show token";
    }
  }
}

function refreshGitHubSyncUI() {
  const token = localStorage.getItem("aishika_github_gist_token");
  const tokenInput = document.getElementById("adminGitHubTokenInput");
  const statusBadge = document.getElementById("adminGistSyncBadge");
  const statusText = document.getElementById("adminGistTokenStatusText");
  const removeBtn = document.getElementById("adminGistRemoveTokenBtn");

  if (tokenInput && !tokenInput.value && token) {
    tokenInput.value = token;
  }

  if (token) {
    if (statusBadge) {
      statusBadge.textContent = "Synced";
      statusBadge.style.background = "rgba(46, 229, 157, 0.15)";
      statusBadge.style.color = "#2ee59d";
    }
    if (statusText) {
      statusText.textContent = "✅ GitHub Token active. All dashboard saves automatically push to your Gist.";
      statusText.style.color = "#2ee59d";
    }
    if (removeBtn) removeBtn.style.display = "inline-flex";
  } else {
    if (statusBadge) {
      statusBadge.textContent = "Local Only";
      statusBadge.style.background = "rgba(239, 68, 68, 0.15)";
      statusBadge.style.color = "#ef4444";
    }
    if (statusText) {
      statusText.textContent = "⚠️ No GitHub Token saved. Enter your token to enable auto-sync on every edit.";
      statusText.style.color = "var(--text-muted)";
    }
    if (removeBtn) removeBtn.style.display = "none";
  }
}

// --- Universal Reactive Content Renderer ---
function renderAllPortfolioContent() {
  const p = portfolioData.profile || DEFAULT_PORTFOLIO_DATA.profile;
  const ab = portfolioData.about || DEFAULT_PORTFOLIO_DATA.about;

  // 1. Profile & Hero Section
  const heroNameEl = document.getElementById("heroName");
  if (heroNameEl) heroNameEl.textContent = p.name;

  const heroRolesEl = document.getElementById("heroRoles");
  if (heroRolesEl && p.role) {
    const roleItems = p.role.split("&").map(r => r.trim());
    heroRolesEl.innerHTML = roleItems.map((r, i) => `
      <span class="role-item">${r}</span>
      ${i < roleItems.length - 1 ? '<span class="role-dot">❖</span>' : ''}
    `).join('');
  }

  const heroBioEl = document.getElementById("heroBio");
  if (heroBioEl && p.heroBio) {
    heroBioEl.innerHTML = p.heroBio.replace(/\n/g, '<br>');
  }

  const heroEmailText = document.getElementById("heroEmailText");
  if (heroEmailText) heroEmailText.textContent = p.email;

  const heroPhoneText = document.getElementById("heroPhoneText");
  if (heroPhoneText) heroPhoneText.textContent = p.phone;

  const heroLinkedinText = document.getElementById("heroLinkedinText");
  if (heroLinkedinText) heroLinkedinText.textContent = p.linkedin;

  const heroEmailChip = document.getElementById("heroEmailChip");
  if (heroEmailChip) {
    heroEmailChip.onclick = () => copyContactInfo(p.email, 'Email copied!');
  }

  const heroPhoneChip = document.getElementById("heroPhoneChip");
  if (heroPhoneChip) {
    heroPhoneChip.onclick = () => copyContactInfo(p.phoneRaw || p.phone, 'Phone copied!');
  }

  const heroLinkedinChip = document.getElementById("heroLinkedinChip");
  if (heroLinkedinChip && p.linkedinUrl) {
    heroLinkedinChip.href = p.linkedinUrl;
  }

  // 2. About Section
  const aboutTaglineEl = document.getElementById("aboutTaglineText");
  if (aboutTaglineEl) aboutTaglineEl.textContent = ab.tagline || "Philosophy & Background";

  const aboutHeadingEl = document.getElementById("aboutHeading");
  if (aboutHeadingEl) aboutHeadingEl.textContent = ab.heading || "About Me";

  const aboutSubtextEl = document.getElementById("aboutSubtext");
  if (aboutSubtextEl) aboutSubtextEl.textContent = ab.subtext || "";

  const aboutAvatarInitials = document.getElementById("aboutAvatarInitials");
  if (aboutAvatarInitials) aboutAvatarInitials.textContent = p.avatarInitials || "AD";

  const adminBrandEmblem = document.getElementById("adminBrandEmblem");
  if (adminBrandEmblem) adminBrandEmblem.textContent = p.avatarInitials || "AD";

  const aboutStoryTitle = document.getElementById("aboutStoryTitle");
  if (aboutStoryTitle) aboutStoryTitle.textContent = ab.title || "";

  const aboutStorySubtitle = document.getElementById("aboutStorySubtitle");
  if (aboutStorySubtitle) aboutStorySubtitle.textContent = ab.subtitle || "";

  const aboutStoryBody = document.getElementById("aboutStoryBody");
  if (aboutStoryBody && ab.bioParagraphs) {
    aboutStoryBody.innerHTML = ab.bioParagraphs.map(para => `<p>${para}</p>`).join('');
  }

  // About Pillars
  const aboutPillarsGrid = document.getElementById("aboutPillarsGrid");
  if (aboutPillarsGrid && ab.pillars) {
    const pillarIcons = [
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18M3 15h18M9 3v18M15 3v18"></path></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path></svg>`
    ];

    aboutPillarsGrid.innerHTML = ab.pillars.map((pil, idx) => `
      <div class="about-pillar-item">
        <div class="about-pillar-icon">
          <span class="asian-icon">
            ${pillarIcons[idx % pillarIcons.length]}
          </span>
        </div>
        <div>
          <h4>${pil.title}</h4>
          <p>${pil.desc}</p>
        </div>
      </div>
    `).join('');
  }

  // About Focus Areas
  const aboutFocusAreas = document.getElementById("aboutFocusAreas");
  if (aboutFocusAreas && ab.focusAreas) {
    aboutFocusAreas.innerHTML = ab.focusAreas.map(tag => `<span class="glass-tag">${tag}</span>`).join('');
  }

  // About Facts
  const aboutFactsList = document.getElementById("aboutFactsList");
  if (aboutFactsList && ab.facts) {
    aboutFactsList.innerHTML = ab.facts.map(f => `
      <li>
        <span class="fact-label">${f.label}</span>
        <strong class="fact-val">${f.val}</strong>
      </li>
    `).join('');
  }

  // 3. Projects Filter Counts & Carousel
  const allCount = portfolioData.projects ? portfolioData.projects.length : 0;
  const featCount = portfolioData.projects ? portfolioData.projects.filter(pr => pr.category === 'featured').length : 0;
  const entCount = portfolioData.projects ? portfolioData.projects.filter(pr => pr.category === 'enterprise').length : 0;

  const btnAll = document.querySelector('.filter-tab-btn[data-filter="all"]');
  if (btnAll) btnAll.textContent = `All Projects (${allCount})`;

  const btnFeat = document.querySelector('.filter-tab-btn[data-filter="featured"]');
  if (btnFeat) btnFeat.textContent = `Featured & Figma (${featCount})`;

  const btnEnt = document.querySelector('.filter-tab-btn[data-filter="enterprise"]');
  if (btnEnt) btnEnt.textContent = `Enterprise & Systems (${entCount})`;

  renderProjects(currentProjectFilter);

  // 4. Experience Section
  const expListContainer = document.getElementById("experienceList");
  if (expListContainer && portfolioData.experience) {
    const expPillarIcons = [
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 0 1-9-9c0-3 2-6 5-8l4 17 4-17c3 2 5 5 5 8a9 9 0 0 1-9 9z"/><line x1="12" y1="21" x2="7" y2="4"/><line x1="12" y1="21" x2="17" y2="4"/></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8c4-3 8 3 12 0s4-2 4-2"/><path d="M4 14c4-3 8 3 12 0s4-2 4-2"/><path d="M4 20c4-3 8 3 12 0s4-2 4-2"/></svg>`
    ];

    expListContainer.innerHTML = portfolioData.experience.map(exp => `
      <div class="experience-glass-box reveal-on-scroll">
        <div class="exp-top-row">
          <div class="exp-title-block">
            <h3>${exp.company}</h3>
            <div class="exp-role-badge">${exp.role}</div>
          </div>
          <span class="badge-glass ${exp.current ? 'badge-status' : ''}">
            <span class="asian-icon" style="width:14px;height:14px;${exp.current ? '' : 'color:var(--c-deep-blue);'}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </span>
            ${exp.period}
          </span>
        </div>

        <div class="exp-breakdown-grid">
          ${(exp.pillars || []).map((p, idx) => `
            <div class="exp-pillar-glass">
              <div class="pillar-icon-glass">
                <span class="asian-icon">
                  ${expPillarIcons[idx % expPillarIcons.length]}
                </span>
              </div>
              <h4>${p.title}</h4>
              <p>${p.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // 5. Skills Section
  const skillsMatrixGrid = document.getElementById("skillsMatrixGrid");
  if (skillsMatrixGrid && portfolioData.skills) {
    const skillIcons = [
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 0 1-9-9c0-3 2-6 5-8l4 17 4-17c3 2 5 5 5 8a9 9 0 0 1-9 9z"/></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>`
    ];

    skillsMatrixGrid.innerHTML = portfolioData.skills.map((s, idx) => `
      <div class="skills-category-glass ${idx === 0 ? 'card-featured-ui' : idx === 1 ? 'card-featured-ai' : idx === 2 ? 'card-tools' : 'card-principles'} reveal-on-scroll">
        <div class="skill-cat-head">
          <div class="skill-cat-title-group">
            <div class="skill-cat-icon-glass">
              <span class="asian-icon">
                ${skillIcons[idx % skillIcons.length]}
              </span>
            </div>
            <div>
              <h3>${s.category}</h3>
            </div>
          </div>
          <span class="skill-count-badge">${s.badge}</span>
        </div>
        <p class="skill-cat-desc">${s.desc}</p>
        <div class="skill-badges-wrap">
          ${(s.items || []).map((item, itemIdx) => `
            <span class="skill-badge-glass ${itemIdx < 2 || itemIdx === 3 ? 'skill-pill-highlight' : ''}">
              <span class="skill-dot-indicator"></span>${item}
            </span>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // 6. Education Section
  const eduCardsGrid = document.getElementById("eduCardsGrid");
  if (eduCardsGrid && portfolioData.education) {
    eduCardsGrid.innerHTML = portfolioData.education.map(edu => `
      <div class="edu-card-glass reveal-on-scroll">
        <div class="edu-icon-glass">
          <span class="asian-icon" style="width:24px;height:24px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="6"/>
              <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
            </svg>
          </span>
        </div>
        <div class="edu-content-block">
          <h4>${edu.title}</h4>
          <div class="edu-institution-tag">${edu.institution}</div>
          <p class="edu-desc-text">${edu.desc}</p>
          ${edu.extra ? `<div class="edu-secondary-note">${edu.extra}</div>` : ''}
        </div>
      </div>
    `).join('');
  }

  // 7. Contact Section & Footer
  const contactEmailVal = document.getElementById("contactEmailVal");
  if (contactEmailVal) contactEmailVal.textContent = p.email;

  const contactPhoneVal = document.getElementById("contactPhoneVal");
  if (contactPhoneVal) contactPhoneVal.textContent = p.phone;

  const contactLinkedinVal = document.getElementById("contactLinkedinVal");
  if (contactLinkedinVal) contactLinkedinVal.textContent = p.linkedin;

  const contactLocationVal = document.getElementById("contactLocationVal");
  if (contactLocationVal) contactLocationVal.textContent = p.location;

  const contactLinkedinLink = document.getElementById("contactLinkedinLink");
  if (contactLinkedinLink && p.linkedinUrl) contactLinkedinLink.href = p.linkedinUrl;

  const footerCopyright = document.getElementById("footerCopyright");
  if (footerCopyright) {
    footerCopyright.innerHTML = `© 2026 <strong>${p.name}</strong>. ${p.role}.`;
  }

  const footerLinkedinLink = document.getElementById("footerLinkedinLink");
  if (footerLinkedinLink && p.linkedinUrl) footerLinkedinLink.href = p.linkedinUrl;

  const footerEmailLink = document.getElementById("footerEmailLink");
  if (footerEmailLink && p.email) footerEmailLink.href = `mailto:${p.email}`;

  initScrollReveal();
  if (window.lucide) {
    lucide.createIcons();
  }
}


// --- Glassmorphic Vector Mockups in Blue Palette ---
function getGlassMockupSVG(id) {
  const deep = "#3368a0";
  const slate = "#66a3bf";
  const seafoam = "#c8dfdb";

  const svgs = {
    "hr-dashboard": `
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="glassGrad1" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
            <stop stop-color="#3368a0" stop-opacity="0.15"/>
            <stop offset="1" stop-color="#66a3bf" stop-opacity="0.25"/>
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#glassGrad1)"/>
        <rect x="20" y="20" width="360" height="180" rx="14" fill="rgba(255,255,255,0.78)" stroke="rgba(255,255,255,0.95)" stroke-width="1.5"/>
        <rect x="20" y="20" width="360" height="34" rx="14" fill="${deep}"/>
        <circle cx="36" cy="37" r="4" fill="#ffffff" fill-opacity="0.8"/>
        <circle cx="48" cy="37" r="4" fill="#ffffff" fill-opacity="0.8"/>
        <circle cx="60" cy="37" r="4" fill="#ffffff" fill-opacity="0.8"/>
        <rect x="80" y="32" width="90" height="10" rx="5" fill="#ffffff" fill-opacity="0.95"/>
        <rect x="20" y="54" width="65" height="146" fill="rgba(200,223,219,0.3)" stroke="rgba(255,255,255,0.6)" stroke-width="1"/>
        <rect x="30" y="68" width="45" height="6" rx="3" fill="${deep}"/>
        <rect x="30" y="82" width="45" height="6" rx="3" fill="${slate}"/>
        <rect x="30" y="96" width="45" height="6" rx="3" fill="${slate}"/>
        <rect x="95" y="66" width="85" height="42" rx="8" fill="rgba(255,255,255,0.9)" stroke="rgba(255,255,255,1)" stroke-width="1"/>
        <rect x="105" y="74" width="40" height="6" rx="2" fill="${deep}"/>
        <rect x="105" y="85" width="55" height="14" rx="3" fill="${deep}"/>
        <rect x="190" y="66" width="85" height="42" rx="8" fill="rgba(200,223,219,0.5)" stroke="rgba(255,255,255,1)" stroke-width="1"/>
        <rect x="200" y="74" width="40" height="6" rx="2" fill="${slate}"/>
        <rect x="200" y="85" width="55" height="14" rx="3" fill="${slate}"/>
        <rect x="285" y="66" width="85" height="42" rx="8" fill="rgba(51,104,160,0.15)" stroke="rgba(51,104,160,0.35)" stroke-width="1"/>
        <rect x="295" y="74" width="40" height="6" rx="2" fill="${deep}"/>
        <rect x="295" y="85" width="55" height="14" rx="3" fill="${deep}"/>
        <rect x="95" y="118" width="275" height="72" rx="10" fill="rgba(255,255,255,0.85)" stroke="rgba(255,255,255,1)" stroke-width="1"/>
        <path d="M110 170 L150 148 L195 158 L240 135 L290 148 L345 130" stroke="${deep}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="240" cy="135" r="5" fill="${slate}" stroke="#ffffff" stroke-width="2"/>
        <circle cx="345" cy="130" r="5" fill="${deep}" stroke="#ffffff" stroke-width="2"/>
      </svg>`,
    "wf-to-df": `
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="rgba(102,163,191,0.2)"/>
        <rect x="20" y="20" width="360" height="180" rx="14" fill="rgba(255,255,255,0.8)" stroke="rgba(255,255,255,0.95)" stroke-width="1.5"/>
        <rect x="45" y="82" width="75" height="56" rx="10" fill="rgba(200,223,219,0.6)" stroke="${slate}" stroke-width="1.5"/>
        <text x="58" y="115" fill="${deep}" font-size="11" font-weight="bold" font-family="sans-serif">INGEST</text>
        <path d="M125 110 H165" stroke="${slate}" stroke-width="2" stroke-dasharray="3 3"/>
        <polygon points="168,110 162,106 162,114" fill="${slate}"/>
        <rect x="170" y="70" width="85" height="80" rx="12" fill="${deep}" stroke="rgba(255,255,255,0.5)" stroke-width="2"/>
        <circle cx="212" cy="98" r="14" fill="${seafoam}"/>
        <text x="182" y="130" fill="#ffffff" font-size="10" font-weight="bold" font-family="sans-serif">PIPELINE</text>
        <path d="M260 110 H300" stroke="${slate}" stroke-width="2"/>
        <polygon points="303,110 297,106 297,114" fill="${slate}"/>
        <rect x="305" y="82" width="70" height="56" rx="10" fill="rgba(200,223,219,0.6)" stroke="${slate}" stroke-width="1.5"/>
        <text x="318" y="115" fill="${deep}" font-size="11" font-weight="bold" font-family="sans-serif">FLOW</text>
      </svg>`,
    "ai-prompt-engineering": `
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="rgba(51,104,160,0.15)"/>
        <rect x="20" y="20" width="360" height="180" rx="14" fill="rgba(255,255,255,0.8)" stroke="rgba(255,255,255,0.95)" stroke-width="1.5"/>
        <circle cx="200" cy="95" r="32" fill="rgba(200,223,219,0.7)" stroke="${deep}" stroke-width="1.5"/>
        <circle cx="200" cy="95" r="14" fill="${deep}"/>
        <circle cx="105" cy="75" r="18" fill="rgba(255,255,255,0.9)" stroke="${slate}" stroke-width="1.5"/>
        <circle cx="295" cy="75" r="18" fill="rgba(255,255,255,0.9)" stroke="${slate}" stroke-width="1.5"/>
        <circle cx="135" cy="150" r="16" fill="rgba(255,255,255,0.9)" stroke="${slate}" stroke-width="1.5"/>
        <circle cx="265" cy="150" r="16" fill="rgba(255,255,255,0.9)" stroke="${slate}" stroke-width="1.5"/>
        <path d="M120 82 L172 90 M280 82 L228 90 M148 140 L185 115 M252 140 L215 115" stroke="${slate}" stroke-width="1.5"/>
        <rect x="120" y="175" width="160" height="8" rx="4" fill="${deep}" fill-opacity="0.3"/>
      </svg>`,
    "real-estate-web": `
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="rgba(200,223,219,0.25)"/>
        <rect x="20" y="20" width="360" height="180" rx="14" fill="rgba(255,255,255,0.8)" stroke="rgba(255,255,255,0.95)" stroke-width="1.5"/>
        <polygon points="200,45 110,105 290,105" stroke="${deep}" stroke-width="2" fill="rgba(200,223,219,0.5)"/>
        <rect x="130" y="105" width="140" height="70" stroke="${deep}" stroke-width="2" fill="rgba(255,255,255,0.9)"/>
        <rect x="150" y="120" width="28" height="28" rx="4" fill="${slate}" fill-opacity="0.4"/>
        <rect x="195" y="125" width="35" height="50" rx="4" fill="${deep}"/>
        <circle cx="275" cy="65" r="14" fill="${seafoam}"/>
      </svg>`,
    "fitness-gym-web": `
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="rgba(102,163,191,0.2)"/>
        <rect x="20" y="20" width="360" height="180" rx="14" fill="rgba(255,255,255,0.8)" stroke="rgba(255,255,255,0.95)" stroke-width="1.5"/>
        <circle cx="95" cy="100" r="28" fill="rgba(200,223,219,0.6)" stroke="${deep}" stroke-width="1.5"/>
        <path d="M135 110 H175 L190 65 L210 145 L225 95 L240 115 H325" stroke="${deep}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="45" y="158" width="90" height="22" rx="11" fill="${deep}"/>
        <rect x="145" y="158" width="80" height="22" rx="11" fill="rgba(200,223,219,0.7)"/>
        <rect x="235" y="158" width="95" height="22" rx="11" fill="rgba(200,223,219,0.7)"/>
      </svg>`,
    "beauty-ecommerce": `
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="beautyGrad" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
            <stop stop-color="#c8dfdb" stop-opacity="0.35"/>
            <stop offset="1" stop-color="#66a3bf" stop-opacity="0.25"/>
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#beautyGrad)"/>
        <rect x="20" y="20" width="360" height="180" rx="14" fill="rgba(255,255,255,0.8)" stroke="rgba(255,255,255,0.95)" stroke-width="1.5"/>
        <!-- Skincare Jar -->
        <rect x="55" y="95" width="80" height="75" rx="16" fill="${deep}"/>
        <rect x="50" y="80" width="90" height="18" rx="6" fill="${slate}"/>
        <circle cx="95" cy="130" r="14" fill="${seafoam}"/>
        <!-- Serum Dropper Bottle -->
        <rect x="165" y="65" width="50" height="105" rx="12" fill="rgba(200,223,219,0.7)" stroke="${deep}" stroke-width="1.5"/>
        <rect x="175" y="45" width="30" height="22" rx="4" fill="${deep}"/>
        <rect x="183" y="32" width="14" height="14" rx="3" fill="${slate}"/>
        <!-- Product Info Cards on Right -->
        <rect x="240" y="45" width="125" height="12" rx="4" fill="${deep}"/>
        <rect x="240" y="65" width="85" height="8" rx="3" fill="${slate}"/>
        <circle cx="248" cy="92" r="7" fill="#E8A598"/>
        <circle cx="268" cy="92" r="7" fill="#D98A72"/>
        <circle cx="288" cy="92" r="7" fill="#B35F48"/>
        <circle cx="308" cy="92" r="7" fill="#8C3F2B"/>
        <rect x="240" y="115" width="120" height="35" rx="8" fill="${deep}"/>
        <text x="255" y="137" fill="#ffffff" font-size="11" font-weight="bold" font-family="sans-serif">Add to Bag • $42</text>
        <rect x="240" y="160" width="100" height="6" rx="3" fill="rgba(200,223,219,0.9)"/>
      </svg>`,
    "mobile-signup": `
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="rgba(51,104,160,0.15)"/>
        <rect x="20" y="20" width="360" height="180" rx="14" fill="rgba(255,255,255,0.8)" stroke="rgba(255,255,255,0.95)" stroke-width="1.5"/>
        <!-- Phone Frame in Center -->
        <rect x="135" y="25" width="130" height="170" rx="16" fill="#ffffff" stroke="${deep}" stroke-width="2"/>
        <rect x="175" y="30" width="50" height="5" rx="2.5" fill="${deep}"/>
        <circle cx="160" cy="52" r="10" fill="rgba(200,223,219,0.8)"/>
        <rect x="178" y="47" width="60" height="6" rx="2" fill="${deep}"/>
        <rect x="178" y="56" width="40" height="4" rx="2" fill="${slate}"/>
        <!-- Form Inputs -->
        <rect x="148" y="70" width="104" height="16" rx="4" fill="rgba(200,223,219,0.4)" stroke="${slate}" stroke-width="1"/>
        <text x="156" y="82" fill="${slate}" font-size="8" font-family="sans-serif">user@domain.com</text>
        <rect x="148" y="92" width="104" height="16" rx="4" fill="rgba(200,223,219,0.4)" stroke="${slate}" stroke-width="1"/>
        <text x="156" y="104" fill="${slate}" font-size="8" font-family="sans-serif">••••••••••</text>
        <!-- Primary Button -->
        <rect x="148" y="115" width="104" height="18" rx="6" fill="${deep}"/>
        <text x="180" y="127" fill="#ffffff" font-size="8" font-weight="bold" font-family="sans-serif">Sign Up</text>
        <!-- Social Auth -->
        <circle cx="175" cy="148" r="8" fill="rgba(200,223,219,0.7)"/>
        <circle cx="200" cy="148" r="8" fill="rgba(200,223,219,0.7)"/>
        <circle cx="225" cy="148" r="8" fill="rgba(200,223,219,0.7)"/>
        <!-- Side Accent Cards -->
        <rect x="40" y="60" width="75" height="95" rx="10" fill="rgba(200,223,219,0.5)" stroke="rgba(255,255,255,0.9)" stroke-width="1"/>
        <rect x="52" y="75" width="50" height="6" rx="2" fill="${deep}"/>
        <rect x="52" y="88" width="40" height="4" rx="2" fill="${slate}"/>
        <rect x="285" y="60" width="75" height="95" rx="10" fill="rgba(200,223,219,0.5)" stroke="rgba(255,255,255,0.9)" stroke-width="1"/>
        <rect x="297" y="75" width="50" height="6" rx="2" fill="${deep}"/>
        <rect x="297" y="88" width="40" height="4" rx="2" fill="${slate}"/>
      </svg>`,
    "coffee-ecommerce": `
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="rgba(200,223,219,0.25)"/>
        <rect x="20" y="20" width="360" height="180" rx="14" fill="rgba(255,255,255,0.8)" stroke="rgba(255,255,255,0.95)" stroke-width="1.5"/>
        <ellipse cx="200" cy="148" rx="55" ry="10" fill="rgba(200,223,219,0.7)"/>
        <path d="M165 98 C165 138 235 138 235 98 Z" fill="${deep}"/>
        <path d="M235 104 C248 104 248 124 235 124" stroke="${deep}" stroke-width="2.5" fill="none"/>
        <path d="M185 80 Q190 68 185 55 M200 80 Q205 65 200 52 M215 80 Q220 68 215 55" stroke="${slate}" stroke-width="2" stroke-linecap="round"/>
        <rect x="75" y="175" width="250" height="6" rx="3" fill="rgba(200,223,219,0.7)"/>
      </svg>`
  };
  return svgs[id] || svgs["hr-dashboard"];
}

// --- Render Projects Carousel with Asian Emblems & Staggered Scroll Reveal ---
function renderProjects(filter = "all") {
  const container = document.getElementById("projectsGrid");
  if (!container) return;

  const currentList = portfolioData.projects || DEFAULT_PORTFOLIO_DATA.projects;
  const filtered = filter === "all"
    ? currentList
    : currentList.filter(p => p.category === filter);

  container.innerHTML = filtered.map((p, idx) => `
    <article class="glass-project-card reveal-on-scroll reveal-stagger-${(idx % 4) + 1}" data-id="${p.id}" tabindex="0" role="button" aria-label="View case study for ${p.title}">
      <div class="project-preview-frame">
        <span class="project-pill-glass">
          <span class="asian-icon" style="width:12px;height:12px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          </span>
          ${p.categoryLabel}
        </span>
        ${p.figmaUrl ? `
          <a href="${p.figmaUrl}" target="_blank" rel="noopener noreferrer" class="project-figma-badge" onclick="event.stopPropagation();" title="View Figma File">
            <svg viewBox="0 0 38 57" width="11" height="16.5" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
              <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
              <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
              <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
              <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
            </svg>
            <span>Figma</span>
            <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
            </svg>
          </a>
        ` : ''}
        ${getGlassMockupSVG(p.id)}
      </div>
      <div class="project-card-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-summary">${getPlainSummaryPreview(p.desc)}</p>
        <div class="project-tags-list">
          ${p.tags.map(t => `<span class="glass-tag">${t}</span>`).join('')}
        </div>
        <div class="project-card-footer">
          <span>Read Full Case Study</span>
          ${p.figmaUrl ? `
            <a href="${p.figmaUrl}" target="_blank" rel="noopener noreferrer" class="figma-link-action" onclick="event.stopPropagation();" title="Open Figma Prototype">
              <span>Figma ↗</span>
            </a>
          ` : `
            <span class="asian-icon" style="width:16px;height:16px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          `}
        </div>
      </div>
    </article>
  `).join('');

  // Setup Pagination Dots
  const dotsContainer = document.getElementById("carouselDots");
  if (dotsContainer) {
    dotsContainer.innerHTML = filtered.map((_, i) => `
      <button class="carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to project ${i + 1}"></button>
    `).join('');

    dotsContainer.querySelectorAll(".carousel-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.getAttribute("data-index"), 10);
        scrollCarouselToIndex(idx);
      });
    });
  }

  // Reset scroll & update counters
  container.scrollLeft = 0;
  updateCarouselState(0, filtered.length);

  // Setup Scroll & Touch Listeners on track
  setupCarouselScrollListener(filtered.length);

  if (window.lucide) {
    lucide.createIcons();
  }

  initScrollReveal();

  document.querySelectorAll(".glass-project-card").forEach(card => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-id");
      openProjectModal(id);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const id = card.getAttribute("data-id");
        openProjectModal(id);
      }
    });
  });
}

function getCardStepWidth() {
  const container = document.getElementById("projectsGrid");
  if (!container) return 340;
  const firstCard = container.querySelector(".glass-project-card");
  if (!firstCard) return 340;
  const gap = 24; // 1.5rem
  return firstCard.offsetWidth + gap;
}

function scrollCarouselToIndex(index) {
  const container = document.getElementById("projectsGrid");
  if (!container) return;
  const step = getCardStepWidth();
  container.scrollTo({
    left: index * step,
    behavior: "smooth"
  });
}

function updateCarouselState(activeIndex, totalCount) {
  const counter = document.getElementById("carouselCounter");
  if (counter) {
    const currentFormatted = String(Math.min(activeIndex + 1, totalCount)).padStart(2, "0");
    const totalFormatted = String(totalCount).padStart(2, "0");
    counter.textContent = `${currentFormatted} / ${totalFormatted}`;
  }

  // Update dots
  const dots = document.querySelectorAll(".carousel-dot");
  dots.forEach((d, i) => {
    d.classList.toggle("active", i === activeIndex);
  });

  // Update nav buttons
  const prevBtn = document.getElementById("prevProjectBtn");
  const nextBtn = document.getElementById("nextProjectBtn");
  if (prevBtn) prevBtn.disabled = activeIndex <= 0;
  if (nextBtn) nextBtn.disabled = activeIndex >= totalCount - 1;
}

function setupCarouselScrollListener(totalCount) {
  const container = document.getElementById("projectsGrid");
  if (!container) return;

  let scrollTimeout;
  container.onscroll = () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      const step = getCardStepWidth();
      const activeIdx = Math.round(container.scrollLeft / step);
      updateCarouselState(Math.max(0, Math.min(activeIdx, totalCount - 1)), totalCount);
    }, 50);
  };
}

function initProjectCarouselControls() {
  const prevBtn = document.getElementById("prevProjectBtn");
  const nextBtn = document.getElementById("nextProjectBtn");
  const container = document.getElementById("projectsGrid");

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (!container) return;
      const step = getCardStepWidth();
      container.scrollBy({ left: -step, behavior: "smooth" });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (!container) return;
      const step = getCardStepWidth();
      container.scrollBy({ left: step, behavior: "smooth" });
    });
  }
}

// --- Rich Text & Case Study Formatting Helpers ---
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInlineMarkdown(escapedText) {
  return escapedText
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.+?)__/g, "<strong>$1</strong>")
    .replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function formatCaseStudyText(rawText) {
  if (!rawText) return "";
  const lines = String(rawText).replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let listType = null; // "ul" | "ol"
  let listItems = [];

  const flushList = () => {
    if (!listType || listItems.length === 0) return;
    blocks.push(`<${listType} class="case-study-list">${listItems.map(item => `<li>${formatInlineMarkdown(escapeHtml(item))}</li>`).join("")}</${listType}>`);
    listType = null;
    listItems = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      flushList();
      continue;
    }

    // Markdown headings: #, ##, ###
    const mdHeadingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (mdHeadingMatch) {
      flushList();
      const level = mdHeadingMatch[1].length;
      const cls = level <= 2 ? "case-study-heading" : "case-study-subheading";
      blocks.push(`<h4 class="${cls}">${formatInlineMarkdown(escapeHtml(mdHeadingMatch[2]))}</h4>`);
      continue;
    }

    // Bullet list items: •, -, *, –
    const bulletMatch = trimmed.match(/^(?:•|-|\*|–|—)\s+(.+)$/);
    if (bulletMatch) {
      if (listType !== "ul") {
        flushList();
        listType = "ul";
      }
      listItems.push(bulletMatch[1]);
      continue;
    }

    // Numbered section headings like "01. Project Overview" or "02. The Problem"
    const numberedSectionMatch = trimmed.match(/^0\d\.\s+(.+)$/);
    if (numberedSectionMatch && trimmed.length < 90 && !/[.!?]$/.test(trimmed)) {
      flushList();
      blocks.push(`<h4 class="case-study-heading">${formatInlineMarkdown(escapeHtml(trimmed))}</h4>`);
      continue;
    }

    // Numbered list items like "1. First step"
    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      const nextTrimmed = (lines[i + 1] || "").trim();
      const nextIsOl = /^\d+\.\s+/.test(nextTrimmed);
      if (listType === "ol" || nextIsOl) {
        if (listType !== "ol") {
          flushList();
          listType = "ol";
        }
        listItems.push(olMatch[1]);
        continue;
      }
      // Single numbered heading like "1. Overview"
      if (trimmed.length < 80 && !/[.!?]$/.test(trimmed)) {
        flushList();
        blocks.push(`<h4 class="case-study-heading">${formatInlineMarkdown(escapeHtml(trimmed))}</h4>`);
        continue;
      }
    }

    // Standalone short subheading (no ending punctuation, followed by non-empty content)
    const nextLine = (lines[i + 1] || "").trim();
    const isShortHeading =
      trimmed.length <= 65 &&
      !/[.,;!?]$/.test(trimmed) &&
      nextLine.length > 0 &&
      trimmed.split(/\s+/).length <= 8;

    if (isShortHeading) {
      flushList();
      blocks.push(`<h5 class="case-study-subheading">${formatInlineMarkdown(escapeHtml(trimmed))}</h5>`);
      continue;
    }

    flushList();
    blocks.push(`<p class="case-study-p">${formatInlineMarkdown(escapeHtml(trimmed))}</p>`);
  }

  flushList();
  return blocks.join("");
}

function sanitizeRichHtml(html) {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(html, "text/html");
  const allowedBlock = new Set(["H1", "H2", "H3", "H4", "H5", "H6", "P", "UL", "OL", "LI", "BLOCKQUOTE"]);

  function cleanNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return escapeHtml(node.textContent);
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return "";

    const tag = node.tagName.toUpperCase();
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "IFRAME" || tag === "OBJECT") return "";
    if (tag === "BR") return "<br>";

    let childrenHtml = "";
    node.childNodes.forEach(child => {
      childrenHtml += cleanNode(child);
    });

    if (tag === "H1" || tag === "H2") {
      return childrenHtml.trim() ? `<h4 class="case-study-heading">${childrenHtml}</h4>` : "";
    }
    if (tag === "H3" || tag === "H4" || tag === "H5" || tag === "H6") {
      // Preserve explicit heading level if it already has case-study-heading
      const cls = node.classList?.contains("case-study-heading") ? "case-study-heading" : "case-study-subheading";
      return childrenHtml.trim() ? `<${tag === "H4" ? "h4" : "h5"} class="${cls}">${childrenHtml}</${tag === "H4" ? "h4" : "h5"}>` : "";
    }
    if (tag === "P") {
      return childrenHtml.trim() ? `<p class="case-study-p">${childrenHtml}</p>` : "";
    }
    if (tag === "DIV") {
      if (!childrenHtml.trim()) return "";
      if (/<(?:h[1-6]|p|ul|ol|li|blockquote)\b/i.test(childrenHtml)) return childrenHtml;
      return `<p class="case-study-p">${childrenHtml}</p>`;
    }
    if (tag === "UL") {
      return childrenHtml.trim() ? `<ul class="case-study-list">${childrenHtml}</ul>` : "";
    }
    if (tag === "OL") {
      return childrenHtml.trim() ? `<ol class="case-study-list">${childrenHtml}</ol>` : "";
    }
    if (tag === "LI") {
      // Unwrap nested <p> inside <li> (common in Google Docs)
      const unwrapped = childrenHtml.replace(/<\/?p[^>]*>/gi, " ").trim();
      return unwrapped ? `<li>${unwrapped}</li>` : "";
    }
    if (tag === "STRONG" || tag === "B") {
      return childrenHtml ? `<strong>${childrenHtml}</strong>` : "";
    }
    if (tag === "EM" || tag === "I") {
      return childrenHtml ? `<em>${childrenHtml}</em>` : "";
    }
    if (tag === "U") {
      return childrenHtml ? `<u>${childrenHtml}</u>` : "";
    }
    if (tag === "CODE") {
      return childrenHtml ? `<code>${childrenHtml}</code>` : "";
    }
    if (tag === "SPAN" && node.style) {
      // Google Docs uses <span style="font-weight:700"> and <span style="font-style:italic">
      let out = childrenHtml;
      const fw = node.style.fontWeight;
      if (fw === "bold" || parseInt(fw, 10) >= 600) out = `<strong>${out}</strong>`;
      if (node.style.fontStyle === "italic") out = `<em>${out}</em>`;
      return out;
    }
    if (allowedBlock.has(tag)) {
      return `<${tag.toLowerCase()}>${childrenHtml}</${tag.toLowerCase()}>`;
    }
    return childrenHtml;
  }

  let result = "";
  doc.body.childNodes.forEach(child => {
    result += cleanNode(child);
  });
  return result.trim();
}

function formatCaseStudyContent(raw) {
  if (!raw) return "";
  const str = String(raw);
  if (/<(?:p|div|h[1-6]|ul|ol|li|strong|em|br)\b/i.test(str)) {
    return sanitizeRichHtml(str);
  }
  return formatCaseStudyText(str);
}

function getPlainSummaryPreview(rawText) {
  if (!rawText) return "";
  const str = String(rawText);
  if (/<(?:p|div|h[1-6]|ul|ol|li|strong|em|br)\b/i.test(str)) {
    const doc = new DOMParser().parseFromString(
      str.replace(/<\/(p|div|h[1-6]|li|br)>/gi, " "),
      "text/html"
    );
    return escapeHtml((doc.body.textContent || "").replace(/\s+/g, " ").trim());
  }
  return escapeHtml(
    str
      .replace(/\r\n/g, "\n")
      .replace(/^#{1,4}\s+/gm, "")
      .replace(/^(?:•|-|\*|–|—)\s+/gm, "")
      .replace(/\*\*(.+?)\*\*/g, "$1")
      .replace(/__(.+?)__/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function htmlToFormattedText(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const lines = [];

  function walk(node, inLi = false) {
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return "";

    const tag = node.tagName.toLowerCase();
    if (tag === "br") return "\n";

    const nextInLi = inLi || tag === "li";
    let inner = "";
    node.childNodes.forEach(child => {
      inner += walk(child, nextInLi);
    });

    const clean = inner.replace(/\u00A0/g, " ").replace(/[ \t]+/g, " ");

    if (tag === "h1" || tag === "h2") {
      const t = clean.trim();
      if (t) lines.push("", `## ${t}`, "");
      return "";
    }
    if (tag === "h3" || tag === "h4" || tag === "h5" || tag === "h6") {
      const t = clean.trim();
      if (t) lines.push("", `### ${t}`, "");
      return "";
    }
    if (tag === "li") {
      const t = clean.trim();
      if (t) lines.push(`- ${t}`);
      return "";
    }
    if (tag === "ul" || tag === "ol") {
      lines.push("");
      return "";
    }
    if (tag === "p" || tag === "div") {
      const t = clean.trim();
      if (inLi) return t ? `${t} ` : "";
      if (t) lines.push(t, "");
      return "";
    }
    if (tag === "strong" || tag === "b") {
      const t = clean.trim();
      return t ? `**${t}**` : "";
    }
    return inner;
  }

  walk(doc.body);
  const result = lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  return result || doc.body.textContent.trim();
}

function attachRichPasteHandlers(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (!el || el.dataset.richPasteBound) return;
    el.dataset.richPasteBound = "true";
    el.addEventListener("paste", e => {
      const html = e.clipboardData?.getData("text/html");
      if (!html || !/<(p|div|h[1-6]|ul|ol|li|br)\b/i.test(html)) return;
      const formatted = htmlToFormattedText(html);
      if (!formatted) return;
      e.preventDefault();
      const start = el.selectionStart;
      const end = el.selectionEnd;
      el.value = el.value.slice(0, start) + formatted + el.value.slice(end);
      el.selectionStart = el.selectionEnd = start + formatted.length;
    });
  });
}

function buildRichToolbarHTML(editorId) {
  return `
    <div class="rich-toolbar" role="toolbar" aria-label="Text formatting">
      <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault()" onclick="applyVisualFormat('${editorId}', 'h2')" title="Section Heading">H2</button>
      <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault()" onclick="applyVisualFormat('${editorId}', 'h3')" title="Subheading">H3</button>
      <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault()" onclick="applyVisualFormat('${editorId}', 'p')" title="Normal Paragraph">P</button>
      <span class="rich-toolbar-divider"></span>
      <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault()" onclick="applyVisualFormat('${editorId}', 'bold')" title="Bold (Ctrl+B)"><strong>B</strong></button>
      <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault()" onclick="applyVisualFormat('${editorId}', 'italic')" title="Italic (Ctrl+I)"><em>I</em></button>
      <span class="rich-toolbar-divider"></span>
      <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault()" onclick="applyVisualFormat('${editorId}', 'ul')" title="Bullet List">• List</button>
      <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault()" onclick="applyVisualFormat('${editorId}', 'ol')" title="Numbered List">1. List</button>
      <span class="rich-toolbar-spacer"></span>
      <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault()" onclick="applyVisualFormat('${editorId}', 'clear')" title="Clear Formatting">Clear</button>
    </div>
  `;
}

function applyVisualFormat(editorId, action) {
  const editor = document.getElementById(editorId);
  if (!editor) return;
  editor.focus();

  if (action === "bold") {
    document.execCommand("bold", false, null);
  } else if (action === "italic") {
    document.execCommand("italic", false, null);
  } else if (action === "ul") {
    document.execCommand("insertUnorderedList", false, null);
  } else if (action === "ol") {
    document.execCommand("insertOrderedList", false, null);
  } else if (action === "h2") {
    document.execCommand("formatBlock", false, "h4");
  } else if (action === "h3") {
    document.execCommand("formatBlock", false, "h5");
  } else if (action === "p") {
    document.execCommand("formatBlock", false, "p");
  } else if (action === "clear") {
    document.execCommand("removeFormat", false, null);
    document.execCommand("formatBlock", false, "p");
  }
}

function attachVisualEditorPaste(editorId) {
  const editor = document.getElementById(editorId);
  if (!editor || editor.dataset.visualPasteBound) return;
  editor.dataset.visualPasteBound = "true";
  editor.addEventListener("paste", e => {
    const html = e.clipboardData?.getData("text/html");
    const plain = e.clipboardData?.getData("text/plain") || "";
    e.preventDefault();
    if (html && /<(?:p|div|h[1-6]|ul|ol|li|strong|b|em|i|br)\b/i.test(html)) {
      const clean = sanitizeRichHtml(html);
      if (clean) {
        document.execCommand("insertHTML", false, clean);
        return;
      }
    }
    const formatted = formatCaseStudyText(plain);
    if (formatted) {
      document.execCommand("insertHTML", false, formatted);
    }
  });
}

// --- Case Study Modal ---
function openProjectModal(id) {
  const currentList = portfolioData.projects || DEFAULT_PORTFOLIO_DATA.projects;
  const project = currentList.find(p => p.id === id);
  if (!project) return;

  const modalBody = document.getElementById("modalDynamicBody");
  if (!modalBody) return;

  modalBody.innerHTML = `
    <div class="modal-content-wrapper">
      <!-- Modal Top Bar -->
      <div class="modal-top-bar">
        <div class="modal-top-left">
          <span class="modal-badge-category">
            <svg class="modal-icon-star" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            ${project.categoryLabel || "Featured Project"}
          </span>
          <div class="modal-tags-inline">
            ${(project.tags || []).slice(0, 3).map(t => `<span class="modal-tag-chip">${t}</span>`).join('')}
          </div>
        </div>

        <div class="modal-top-actions">
          ${project.figmaUrl ? `
            <a href="${project.figmaUrl}" target="_blank" rel="noopener noreferrer" class="modal-btn-figma" title="Inspect Figma Source File">
              <svg viewBox="0 0 38 57" width="11" height="16.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
              </svg>
              <span>Figma Canvas</span>
              <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
            </a>
          ` : ''}
          <button class="modal-close-pill" onclick="closeModal()" aria-label="Close modal" title="Close (Esc)">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <!-- Hero Header -->
      <div class="modal-hero-section">
        <h2 class="modal-title">${project.title}</h2>
        <div class="modal-summary modal-rich-text">${formatCaseStudyContent(project.desc)}</div>
      </div>

      <!-- Key Results & Impact Grid -->
      <div class="modal-section">
        <div class="modal-section-header">
          <span class="modal-section-label">Key Results & Impact</span>
          <div class="modal-section-line"></div>
        </div>
        <div class="modal-metrics-grid">
          ${(project.metrics || []).map(m => `
            <div class="modal-metric-card">
              <div class="modal-metric-number">${m.number}</div>
              <div class="modal-metric-label">${m.label}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Problem & Solution Comparison Grid -->
      <div class="modal-section">
        <div class="modal-dual-grid">
          <div class="modal-card-challenge">
            <div class="modal-card-badge challenge">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <span>The Challenge</span>
            </div>
            <div class="modal-card-text modal-rich-text">${formatCaseStudyText(project.problem)}</div>
          </div>

          <div class="modal-card-solution">
            <div class="modal-card-badge solution">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <span>The Solution</span>
            </div>
            <div class="modal-card-text modal-rich-text">${formatCaseStudyText(project.solution)}</div>
          </div>
        </div>
      </div>

      <!-- Methodology & Research Process -->
      <div class="modal-section">
        <div class="modal-section-header">
          <span class="modal-section-label">Design & Research Methodology</span>
          <div class="modal-section-line"></div>
        </div>
        <div class="modal-process-box">
          <div class="modal-process-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="modal-process-text modal-rich-text">${formatCaseStudyText(project.process)}</div>
        </div>
      </div>

      <!-- Deliverables -->
      <div class="modal-section">
        <div class="modal-section-header">
          <span class="modal-section-label">Core Deliverables & Outputs</span>
          <div class="modal-section-line"></div>
        </div>
        <div class="modal-deliverables-grid">
          ${(project.deliverables || []).map(d => `
            <div class="modal-deliverable-item">
              <svg class="modal-deliverable-check" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>${d}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Modal Footer Bar -->
      <div class="modal-footer-bar">
        <button class="btn btn-glass btn-sm" onclick="closeModal()">Dismiss</button>
        <div class="modal-footer-right">
          ${project.figmaUrl ? `
            <a href="${project.figmaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-figma-footer" style="gap:0.45rem;">
              <svg viewBox="0 0 38 57" width="11" height="16.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
              </svg>
              <span>Inspect in Figma</span>
              <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
            </a>
          ` : ''}
          <a href="#contact" class="btn btn-primary btn-sm" onclick="closeModal()">Discuss Project</a>
        </div>
      </div>
    </div>
  `;

  const modal = document.getElementById("projectModal");
  if (modal) {
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

function closeModal() {
  const modal = document.getElementById("projectModal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// --- Theme Switcher (Navbar Button + Interactive Lantern) ---
function updateThemeTooltips(theme) {
  const tooltips = document.querySelectorAll(".lantern-tooltip");
  tooltips.forEach(tt => {
    tt.innerHTML = `
      <span class="asian-icon" style="width:13px;height:13px;color:var(--c-deep-blue);">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
        </svg>
      </span>
      <span>${theme === "light" ? "Light up" : "Dim lantern"}</span>
    `;
  });
}

function setTheme(nextTheme) {
  document.documentElement.setAttribute("data-theme", nextTheme);
  try {
    sessionStorage.setItem("aishika_user_theme", nextTheme);
  } catch (e) {}
  updateThemeTooltips(nextTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  setTheme(next);
}

function initTheme() {
  // Clear any legacy dark-mode override stored in browser localStorage
  try {
    localStorage.removeItem("aishika_theme");
    localStorage.removeItem("aishika_theme_v2");
  } catch (e) {}

  const activeTheme = (typeof sessionStorage !== "undefined" && sessionStorage.getItem("aishika_user_theme")) || "light";
  setTheme(activeTheme);

  // 1. Navbar Theme Toggle Button
  const toggleBtn = document.getElementById("themeToggleBtn");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (window.scatterLanternFireflies) {
        window.scatterLanternFireflies(0.8);
      }
      toggleTheme();
    });
  }

  // 2. Interactive Lantern Pods (Clicking the lantern toggles theme / dims off)
  const lanternStage = document.querySelector(".lanterns-depth-stage");
  if (lanternStage) {
    const lanternPods = lanternStage.querySelectorAll(".lantern-pod");
    lanternPods.forEach(pod => {
      pod.setAttribute("tabindex", "0");
      pod.setAttribute("role", "button");
      pod.setAttribute("aria-label", "Toggle light and dark mode by lighting the lantern");

      pod.addEventListener("click", (e) => {
        e.stopPropagation();
        if (window.scatterLanternFireflies) {
          window.scatterLanternFireflies(0.8);
        }
        toggleTheme();
      });

      pod.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (window.scatterLanternFireflies) {
            window.scatterLanternFireflies(0.8);
          }
          toggleTheme();
        }
      });
    });
  }
}

// --- Silky Smooth Momentum Scroll ---
let activeScrollAnimationId = null;

function smoothScrollToTarget(targetY, duration = 850) {
  if (activeScrollAnimationId) {
    cancelAnimationFrame(activeScrollAnimationId);
  }

  const startY = window.pageYOffset;
  const distance = targetY - startY;

  if (Math.abs(distance) < 2) {
    window.scrollTo(0, targetY);
    return;
  }

  let startTime = null;

  function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function step(currentTime) {
    if (!startTime) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeInOutQuart(progress);

    window.scrollTo(0, startY + distance * easedProgress);

    if (elapsed < duration) {
      activeScrollAnimationId = requestAnimationFrame(step);
    } else {
      window.scrollTo(0, targetY);
      activeScrollAnimationId = null;
    }
  }

  activeScrollAnimationId = requestAnimationFrame(step);
}

function initNavigation() {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const navMenu = document.querySelector(".nav-menu");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", isOpen);
      const iconMenu = menuBtn.querySelector(".icon-menu");
      const iconClose = menuBtn.querySelector(".icon-close");
      if (iconMenu && iconClose) {
        iconMenu.style.display = isOpen ? "none" : "block";
        iconClose.style.display = isOpen ? "block" : "none";
      }
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        const iconMenu = menuBtn.querySelector(".icon-menu");
        const iconClose = menuBtn.querySelector(".icon-close");
        if (iconMenu && iconClose) {
          iconMenu.style.display = "block";
          iconClose.style.display = "none";
        }
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 74;
        const targetPos = Math.max(0, targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight);
        smoothScrollToTarget(targetPos, 800);
      }
    });
  });

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: "-80px 0px -40% 0px"
  });

  sections.forEach(sec => spyObserver.observe(sec));
}

// --- Scroll Reveal Engine ---
function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    ".section-head, .experience-glass-box, .ds-glass-box, .skills-category-glass, .edu-card-glass, .contact-glass-card, .reveal-on-scroll"
  );

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  revealElements.forEach(el => {
    el.classList.add("reveal-on-scroll");
    revealObserver.observe(el);
  });
}

// --- Filter Tabs ---
function initFilterTabs() {
  const filterBtns = document.querySelectorAll(".filter-tab-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filterVal = btn.getAttribute("data-filter");
      renderProjects(filterVal);
    });
  });
}

// --- 1-Click Clipboard Copy Toast ---
function copyContactInfo(text, msg = "Copied to clipboard!") {
  navigator.clipboard.writeText(text).then(() => {
    showToast(msg);
  }).catch(() => {
    showToast(text);
  });
}

function openGmailCompose() {
  const to = "aishikadas31@gmail.com";
  const subject = "UI/UX Design Opportunity - Aishika Das";
  const body = "Hi Aishika,\n\nI came across your design portfolio and would love to discuss an opportunity or project with you.\n\nDetails:\n- Company / Organization: \n- Project Scope / Role: \n- Timeline: \n\nLooking forward to connecting!\n\nBest regards,\n[Your Name]";
  
  const mailtoUrl = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const url = `https://mail.google.com/mail/?extsrc=mailto&url=${encodeURIComponent(mailtoUrl)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openOutlookCompose() {
  const to = "aishikadas31@gmail.com";
  const subject = "UI/UX Design Opportunity - Aishika Das";
  const body = "Hi Aishika,\n\nI came across your design portfolio and would love to discuss an opportunity or project with you.\n\nDetails:\n- Company / Organization: \n- Project Scope / Role: \n- Timeline: \n\nLooking forward to connecting!\n\nBest regards,\n[Your Name]";
  
  const url = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function showToast(message) {
  const existing = document.querySelector(".toast-glass");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast-glass";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.innerHTML = `
    <span class="toast-icon-wrap" style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;min-width:22px;border-radius:50%;background:rgba(46,229,157,0.22);border:1px solid rgba(46,229,157,0.55);color:#2ee59d;flex-shrink:0;">
      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#2ee59d" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" style="display:block;width:13px;height:13px;">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </span>
    <span class="toast-msg" style="color:#ffffff;font-size:0.88rem;font-weight:400;letter-spacing:0.02em;">${message}</span>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = "opacity 0.35s ease, transform 0.35s ease";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px) scale(0.95)";
    setTimeout(() => toast.remove(), 350);
  }, 2400);
}

// --- Click outside modal to close & Escape key support ---
window.addEventListener("click", (e) => {
  const projectModal = document.getElementById("projectModal");
  if (e.target === projectModal) {
    closeModal();
  }
  const authModal = document.getElementById("adminAuthModal");
  if (e.target === authModal) {
    closeAdminAuthModal();
  }
  const dashModal = document.getElementById("adminDashboardModal");
  if (e.target === dashModal) {
    closeAdminDashboard();
  }
  const drawerModal = document.getElementById("adminItemDrawerModal");
  if (e.target === drawerModal) {
    closeItemDrawer();
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const drawerModal = document.getElementById("adminItemDrawerModal");
    if (drawerModal && drawerModal.classList.contains("active")) {
      closeItemDrawer();
      return;
    }
    const dashModal = document.getElementById("adminDashboardModal");
    if (dashModal && dashModal.classList.contains("active")) {
      closeAdminDashboard();
      return;
    }
    const authModal = document.getElementById("adminAuthModal");
    if (authModal && authModal.classList.contains("active")) {
      closeAdminAuthModal();
      return;
    }
    closeModal();
  }
});

// ==========================================================================
// ADMIN DASHBOARD & CMS ENGINE
// ==========================================================================

// --- Admin Auth Modal Controls ---
function openAdminAuthModal() {
  if (sessionStorage.getItem("aishika_admin_auth") === "true") {
    openAdminDashboard();
    return;
  }
  const modal = document.getElementById("adminAuthModal");
  if (modal) {
    switchAdminAuthView("login");
    const loginForm = document.getElementById("adminLoginForm");
    const resetForm = document.getElementById("adminResetPasswordForm");
    if (loginForm) loginForm.reset();
    if (resetForm) resetForm.reset();
    const uInput = document.getElementById("adminUsername");
    const pInput = document.getElementById("adminPassword");
    if (uInput) uInput.value = "";
    if (pInput) pInput.value = "";
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
}

function closeAdminAuthModal() {
  const modal = document.getElementById("adminAuthModal");
  if (!modal) return;
  const loginForm = document.getElementById("adminLoginForm");
  const resetForm = document.getElementById("adminResetPasswordForm");
  if (loginForm) loginForm.reset();
  if (resetForm) resetForm.reset();
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function switchAdminAuthView(view) {
  const title = document.getElementById("adminAuthTitle");
  const subtitle = document.getElementById("adminAuthSubtitle");
  const loginForm = document.getElementById("adminLoginForm");
  const resetForm = document.getElementById("adminResetPasswordForm");
  const loginErr = document.getElementById("adminAuthError");
  const resetErr = document.getElementById("adminResetError");
  const resetSucc = document.getElementById("adminResetSuccess");

  if (loginErr) loginErr.style.display = "none";
  if (resetErr) resetErr.style.display = "none";
  if (resetSucc) resetSucc.style.display = "none";

  if (view === "reset") {
    if (title) title.textContent = "Reset Admin Password";
    if (subtitle) subtitle.textContent = "Enter your registered admin email or recovery key to set a new password.";
    if (loginForm) loginForm.style.display = "none";
    if (resetForm) {
      resetForm.reset();
      resetForm.style.display = "flex";
    }
  } else {
    if (title) title.textContent = "Admin Portal Login";
    if (subtitle) subtitle.textContent = "Authenticate to manage live portfolio data, projects, experience, skills, and credentials.";
    if (resetForm) resetForm.style.display = "none";
    if (loginForm) {
      loginForm.style.display = "flex";
    }
  }
}

function togglePasswordVisibility(inputId = "adminPassword") {
  const targetId = typeof inputId === "string" ? inputId : "adminPassword";
  const pwdInput = document.getElementById(targetId);
  if (!pwdInput) return;
  const isNowText = pwdInput.type === "password";
  pwdInput.type = isNowText ? "text" : "password";

  const wrapper = pwdInput.closest(".admin-input-wrapper");
  const toggleBtn = wrapper ? wrapper.querySelector(".btn-toggle-pwd") : null;
  if (toggleBtn) {
    if (isNowText) {
      toggleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;
      toggleBtn.title = "Hide password";
    } else {
      toggleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
      toggleBtn.title = "Show password";
    }
  }
}

function handleAdminPasswordReset(event) {
  event.preventDefault();
  const emailKey = document.getElementById("adminResetEmail")?.value.trim().toLowerCase();
  const newPwd = document.getElementById("adminNewPassword")?.value.trim();
  const confirmPwd = document.getElementById("adminConfirmPassword")?.value.trim();
  const errEl = document.getElementById("adminResetError");
  const succEl = document.getElementById("adminResetSuccess");

  if (errEl) errEl.style.display = "none";
  if (succEl) succEl.style.display = "none";

  // Allowed verification email or master recovery tokens
  const validRecovery = [
    "aishikadas31@gmail.com",
    "aishikadas123@gmail.com",
    portfolioData?.profile?.email?.toLowerCase(),
    portfolioData?.adminAuth?.recoveryEmail?.toLowerCase(),
    "admin",
    "aishika",
    "recovery2026",
    "aishika-recovery-key"
  ].filter(Boolean);
  
  if (!validRecovery.includes(emailKey)) {
    if (errEl) {
      errEl.textContent = "Invalid recovery email or key. Use your registered email or recovery key.";
      errEl.style.display = "block";
    }
    return;
  }

  if (!newPwd || newPwd.length < 6) {
    if (errEl) {
      errEl.textContent = "New password must be at least 6 characters long.";
      errEl.style.display = "block";
    }
    return;
  }

  if (newPwd !== confirmPwd) {
    if (errEl) {
      errEl.textContent = "Passwords do not match. Please re-enter.";
      errEl.style.display = "block";
    }
    return;
  }

  // 1. Update master portfolioData JSON (stored with other data in GitHub Gist)
  if (!portfolioData.adminAuth) {
    portfolioData.adminAuth = {
      username: "admin",
      password: newPwd,
      recoveryEmail: "aishikadas31@gmail.com"
    };
  } else {
    portfolioData.adminAuth.password = newPwd;
    portfolioData.adminAuth.updatedAt = new Date().toISOString();
  }

  // 2. Persist to local storage and sync to GitHub Gist live
  savePortfolioData(portfolioData, false);
  localStorage.setItem("aishika_custom_admin_password", newPwd);

  if (succEl) {
    succEl.textContent = "🎉 Password reset successfully and synced with Gist data! Switching to login...";
    succEl.style.display = "block";
  }
  showAdminToast("☁️ Password updated & saved to Gist cloud data!", "success");

  setTimeout(() => {
    switchAdminAuthView("login");
    const uInput = document.getElementById("adminUsername");
    if (uInput) uInput.value = portfolioData?.adminAuth?.username || "admin";
  }, 1400);
}

function handleAdminLogin(event) {
  event.preventDefault();
  const u = document.getElementById("adminUsername")?.value.trim();
  const p = document.getElementById("adminPassword")?.value.trim();

  // Valid credentials: Check Gist master data, localStorage, or fallback defaults
  const gistPwd = portfolioData?.adminAuth?.password;
  const customPwd = localStorage.getItem("aishika_custom_admin_password");
  const validPasswords = ["Aishika@2026!", "aishika2026", "aishika@portfolio", "AishikaDas@2026"];
  if (gistPwd) validPasswords.push(gistPwd);
  if (customPwd) validPasswords.push(customPwd);

  const allowedUsername = portfolioData?.adminAuth?.username || "admin";

  if ((u === "admin" || u === allowedUsername) && validPasswords.includes(p)) {
    sessionStorage.setItem("aishika_admin_auth", "true");
    closeAdminAuthModal();
    openAdminDashboard();

    const pendingDrawer = sessionStorage.getItem("aishika_pending_drawer");
    if (pendingDrawer) {
      sessionStorage.removeItem("aishika_pending_drawer");
      const tabMap = {
        project: "projects",
        experience: "experience",
        skill: "skills",
        education: "education"
      };
      switchAdminTab(tabMap[pendingDrawer] || "projects");
      openItemDrawer(pendingDrawer);
      showAdminToast("✨ Admin authenticated! Ready to add new item.", "success");
    } else {
      showAdminToast("👋 Welcome to Portfolio Admin Dashboard!", "success");
    }
  } else {
    const err = document.getElementById("adminAuthError");
    if (err) {
      err.textContent = "Invalid username or password. Please try again or use Reset Password.";
      err.style.display = "block";
    }
  }
}

function handleAdminLogout() {
  sessionStorage.removeItem("aishika_admin_auth");
  closeAdminDashboard();
  showAdminToast("🔒 Logged out of Admin Portal", "info");
}

function quickAddNew(type) {
  const tabMap = {
    project: "projects",
    experience: "experience",
    skill: "skills",
    education: "education"
  };
  const targetTab = tabMap[type] || "projects";

  if (sessionStorage.getItem("aishika_admin_auth") === "true") {
    openAdminDashboard();
    switchAdminTab(targetTab);
    openItemDrawer(type);
  } else {
    sessionStorage.setItem("aishika_pending_drawer", type);
    openAdminAuthModal();
  }
}

// --- Admin Dashboard Modal Controls ---
function openAdminDashboard() {
  if (sessionStorage.getItem("aishika_admin_auth") !== "true") {
    openAdminAuthModal();
    return;
  }
  const modal = document.getElementById("adminDashboardModal");
  if (modal) {
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    refreshAdminDashboardUI();
  }
}

function closeAdminDashboard() {
  const modal = document.getElementById("adminDashboardModal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function switchAdminTab(tabId) {
  document.querySelectorAll(".admin-nav-item").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".admin-tab-panel").forEach(panel => panel.classList.remove("active"));

  const navBtn = document.getElementById(`navBtn-${tabId}`);
  if (navBtn) navBtn.classList.add("active");

  const panel = document.getElementById(`adminTab-${tabId}`);
  if (panel) panel.classList.add("active");

  if (tabId === "json") {
    loadRawJSONEditor();
  }
  if (tabId === "sync") {
    refreshGitHubSyncUI();
  }
}

// --- Refresh Dashboard Form States from portfolioData ---
function refreshAdminDashboardUI() {
  refreshGitHubSyncUI();
  const p = portfolioData.profile || DEFAULT_PORTFOLIO_DATA.profile;
  const ab = portfolioData.about || DEFAULT_PORTFOLIO_DATA.about;

  // 1. Profile Form
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };

  setVal("adminProfileName", p.name);
  setVal("adminProfileRole", p.role);
  setVal("adminProfileLocation", p.location);
  setVal("adminProfileEmail", p.email);
  setVal("adminProfilePhone", p.phone);
  setVal("adminProfileLinkedin", p.linkedin);
  setVal("adminProfileLinkedinUrl", p.linkedinUrl);
  setVal("adminProfileAvatar", p.avatarInitials || "AD");
  setVal("adminProfileHeroBio", p.heroBio);

  // 2. About Form
  setVal("adminAboutTagline", ab.tagline);
  setVal("adminAboutHeading", ab.heading);
  setVal("adminAboutSubtext", ab.subtext);
  setVal("adminAboutStoryTitle", ab.title);
  setVal("adminAboutStorySubtitle", ab.subtitle);
  setVal("adminAboutBio1", ab.bioParagraphs ? ab.bioParagraphs[0] : "");
  setVal("adminAboutBio2", ab.bioParagraphs ? ab.bioParagraphs[1] : "");
  setVal("adminAboutFocusAreas", ab.focusAreas ? ab.focusAreas.join(", ") : "");

  if (ab.pillars) {
    setVal("adminPillar1Title", ab.pillars[0]?.title);
    setVal("adminPillar1Desc", ab.pillars[0]?.desc);
    setVal("adminPillar2Title", ab.pillars[1]?.title);
    setVal("adminPillar2Desc", ab.pillars[1]?.desc);
    setVal("adminPillar3Title", ab.pillars[2]?.title);
    setVal("adminPillar3Desc", ab.pillars[2]?.desc);
  }

  // 3. Projects List
  const projectsList = document.getElementById("adminProjectsList");
  const projectsBadge = document.getElementById("adminProjectsCountBadge");
  const prjs = portfolioData.projects || [];
  if (projectsBadge) projectsBadge.textContent = prjs.length;

  if (projectsList) {
    if (prjs.length === 0) {
      projectsList.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">No projects found. Click "+ Add New Project" above to create one.</div>`;
    } else {
      projectsList.innerHTML = prjs.map(proj => `
        <div class="admin-item-card">
          <div class="admin-item-main">
            <div class="admin-item-title-row">
              <span class="admin-item-title">${proj.title}</span>
              <span class="admin-nav-badge">${proj.category === 'featured' ? 'Featured' : 'Enterprise'}</span>
              ${proj.figmaUrl ? '<span class="glass-tag" style="font-size:0.72rem;">Figma</span>' : ''}
            </div>
            <div class="admin-item-sub">${getPlainSummaryPreview(proj.desc)}</div>
            <div class="admin-item-tags">
              ${(proj.tags || []).map(t => `<span class="glass-tag">${t}</span>`).join('')}
            </div>
          </div>
          <div class="admin-item-actions">
            <button class="btn-icon btn-edit" onclick="openItemDrawer('project', '${proj.id}')" title="Edit & Update this project">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:4px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              <span>Edit</span>
            </button>
            <button class="btn-icon btn-delete" onclick="deleteAdminItem('project', '${proj.id}')" title="Delete this project">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:4px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span>Delete</span>
            </button>
          </div>
        </div>
      `).join('');
    }
  }

  // 4. Experience List
  const expList = document.getElementById("adminExpList");
  const expBadge = document.getElementById("adminExpCountBadge");
  const exps = portfolioData.experience || [];
  if (expBadge) expBadge.textContent = exps.length;

  if (expList) {
    if (exps.length === 0) {
      expList.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">No experience entries found. Click "+ Add New Experience" above to create one.</div>`;
    } else {
      expList.innerHTML = exps.map(exp => `
        <div class="admin-item-card">
          <div class="admin-item-main">
            <div class="admin-item-title-row">
              <span class="admin-item-title">${exp.company}</span>
              <span class="admin-nav-badge">${exp.role}</span>
              ${exp.current ? '<span class="glass-tag" style="color:#2ee59d; border-color:rgba(46,229,157,0.3);">Current</span>' : ''}
            </div>
            <div class="admin-item-sub">${exp.period} • ${(exp.pillars || []).length} Deliverable Pillars</div>
          </div>
          <div class="admin-item-actions">
            <button class="btn-icon btn-edit" onclick="openItemDrawer('experience', '${exp.id}')" title="Edit & Update this experience">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:4px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              <span>Edit</span>
            </button>
            <button class="btn-icon btn-delete" onclick="deleteAdminItem('experience', '${exp.id}')" title="Delete this experience">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:4px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span>Delete</span>
            </button>
          </div>
        </div>
      `).join('');
    }
  }

  // 5. Skills List
  const skillsList = document.getElementById("adminSkillsList");
  const skillsBadge = document.getElementById("adminSkillsCountBadge");
  const sks = portfolioData.skills || [];
  if (skillsBadge) skillsBadge.textContent = sks.length;

  if (skillsList) {
    if (sks.length === 0) {
      skillsList.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">No skill categories found. Click "+ Add New Category" above to create one.</div>`;
    } else {
      skillsList.innerHTML = sks.map(s => `
        <div class="admin-item-card">
          <div class="admin-item-main">
            <div class="admin-item-title-row">
              <span class="admin-item-title">${s.category}</span>
              <span class="admin-nav-badge">${s.badge}</span>
            </div>
            <div class="admin-item-sub">${s.desc}</div>
            <div class="admin-item-tags">
              ${(s.items || []).slice(0, 5).map(it => `<span class="glass-tag">${it}</span>`).join('')}
              ${(s.items || []).length > 5 ? `<span class="glass-tag">+${s.items.length - 5} more</span>` : ''}
            </div>
          </div>
          <div class="admin-item-actions">
            <button class="btn-icon btn-edit" onclick="openItemDrawer('skill', '${s.id}')" title="Edit & Update this category">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:4px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              <span>Edit</span>
            </button>
            <button class="btn-icon btn-delete" onclick="deleteAdminItem('skill', '${s.id}')" title="Delete this category">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:4px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span>Delete</span>
            </button>
          </div>
        </div>
      `).join('');
    }
  }

  // 6. Education List
  const eduList = document.getElementById("adminEduList");
  const edus = portfolioData.education || [];

  if (eduList) {
    if (edus.length === 0) {
      eduList.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">No credentials found. Click "+ Add New Credential" above to create one.</div>`;
    } else {
      eduList.innerHTML = edus.map(edu => `
        <div class="admin-item-card">
          <div class="admin-item-main">
            <div class="admin-item-title-row">
              <span class="admin-item-title">${edu.title}</span>
              <span class="admin-nav-badge">${edu.period}</span>
            </div>
            <div class="admin-item-sub">${edu.institution}</div>
          </div>
          <div class="admin-item-actions">
            <button class="btn-icon btn-edit" onclick="openItemDrawer('education', '${edu.id}')" title="Edit & Update this credential">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:4px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              <span>Edit</span>
            </button>
            <button class="btn-icon btn-delete" onclick="deleteAdminItem('education', '${edu.id}')" title="Delete this credential">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:4px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span>Delete</span>
            </button>
          </div>
        </div>
      `).join('');
    }
  }
}

// --- Save Profile Tab ---
function saveAdminProfile() {
  const getVal = id => document.getElementById(id)?.value.trim() || "";

  portfolioData.profile = {
    name: getVal("adminProfileName") || "Aishika Das",
    role: getVal("adminProfileRole") || "UI/UX Designer & Prompt Engineer",
    location: getVal("adminProfileLocation") || "Kolkata, India",
    email: getVal("adminProfileEmail") || "aishikadas31@gmail.com",
    phone: getVal("adminProfilePhone") || "+91 9836751669",
    phoneRaw: getVal("adminProfilePhone").replace(/[^0-9]/g, "") || "9836751669",
    linkedin: getVal("adminProfileLinkedin") || "in/aishika-das",
    linkedinUrl: getVal("adminProfileLinkedinUrl") || "https://linkedin.com/in/aishika-das/",
    heroTagline: getVal("adminProfileRole"),
    heroBio: document.getElementById("adminProfileHeroBio")?.value.trim() || "",
    avatarInitials: getVal("adminProfileAvatar") || "AD"
  };

  savePortfolioData(portfolioData);
}

// --- Save About Tab ---
function saveAdminAbout() {
  const getVal = id => document.getElementById(id)?.value.trim() || "";

  const focusAreasStr = getVal("adminAboutFocusAreas");
  const focusAreas = focusAreasStr
    ? focusAreasStr.split(",").map(t => t.trim()).filter(Boolean)
    : (portfolioData.about?.focusAreas || []);

  portfolioData.about = {
    tagline: getVal("adminAboutTagline") || "Philosophy & Background",
    heading: getVal("adminAboutHeading") || "About Me",
    subtext: getVal("adminAboutSubtext") || "",
    title: getVal("adminAboutStoryTitle") || "",
    subtitle: getVal("adminAboutStorySubtitle") || "",
    bioParagraphs: [
      document.getElementById("adminAboutBio1")?.value.trim() || "",
      document.getElementById("adminAboutBio2")?.value.trim() || ""
    ].filter(Boolean),
    pillars: [
      {
        title: getVal("adminPillar1Title") || "Human-Centered Clarity",
        desc: document.getElementById("adminPillar1Desc")?.value.trim() || ""
      },
      {
        title: getVal("adminPillar2Title") || "Systemic Precision",
        desc: document.getElementById("adminPillar2Desc")?.value.trim() || ""
      },
      {
        title: getVal("adminPillar3Title") || "AI Workflow Acceleration",
        desc: document.getElementById("adminPillar3Desc")?.value.trim() || ""
      }
    ],
    focusAreas: focusAreas,
    facts: portfolioData.about?.facts || DEFAULT_PORTFOLIO_DATA.about.facts
  };

  savePortfolioData(portfolioData);
}

// --- Dynamic Item Drawer Modal (CRUD for Project, Experience, Skill, Education) ---
let currentDrawerType = null;
let currentDrawerId = null;

function openItemDrawer(type, id = null) {
  currentDrawerType = type;
  currentDrawerId = id;

  const modal = document.getElementById("adminItemDrawerModal");
  const titleEl = document.getElementById("adminDrawerTitle");
  const bodyEl = document.getElementById("adminDrawerDynamicBody");
  if (!modal || !bodyEl) return;

  const isEdit = Boolean(id);
  let item = null;

  if (isEdit) {
    if (type === "project") item = (portfolioData.projects || []).find(p => p.id === id);
    if (type === "experience") item = (portfolioData.experience || []).find(e => e.id === id);
    if (type === "skill") item = (portfolioData.skills || []).find(s => s.id === id);
    if (type === "education") item = (portfolioData.education || []).find(ed => ed.id === id);
  }

  const typeLabels = {
    project: "Project / Case Study",
    experience: "Work Experience",
    skill: "Skill Category",
    education: "Education & Credential"
  };

  titleEl.textContent = `${isEdit ? 'Edit' : 'Add New'} ${typeLabels[type] || 'Item'}`;

  // Build Dynamic Form Markup
  if (type === "project") {
    const proj = item || {
      id: "project-" + Date.now(),
      title: "",
      category: "featured",
      categoryLabel: "Featured Project",
      desc: "",
      tags: [],
      figmaUrl: "",
      metrics: [{ number: "100%", label: "Custom Component Kit" }],
      problem: "",
      solution: "",
      process: "",
      deliverables: []
    };

    bodyEl.innerHTML = `
      <div class="admin-form-grid">
        <div class="admin-form-group">
          <label for="drawerProjId">Project ID / Slug</label>
          <input type="text" id="drawerProjId" value="${proj.id || ''}" required>
        </div>
        <div class="admin-form-group">
          <label for="drawerProjTitle">Project Title</label>
          <input type="text" id="drawerProjTitle" value="${proj.title || ''}" required placeholder="e.g. Modern Web App">
        </div>
        <div class="admin-form-group">
          <label for="drawerProjCategory">Filter Category</label>
          <select id="drawerProjCategory">
            <option value="featured" ${proj.category === 'featured' ? 'selected' : ''}>Featured & Figma</option>
            <option value="enterprise" ${proj.category === 'enterprise' ? 'selected' : ''}>Enterprise & Systems</option>
          </select>
        </div>
        <div class="admin-form-group">
          <label for="drawerProjCategoryLabel">Category Badge Label</label>
          <input type="text" id="drawerProjCategoryLabel" value="${proj.categoryLabel || 'Featured Project'}">
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerProjFigmaUrl">Figma File / Prototype URL (Optional)</label>
          <input type="url" id="drawerProjFigmaUrl" value="${proj.figmaUrl || ''}" placeholder="https://www.figma.com/design/...">
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerProjDescEditor">Summary / Case Study Description</label>
          <div class="rich-editor-shell">
            ${buildRichToolbarHTML('drawerProjDescEditor')}
            <div id="drawerProjDescEditor" class="rich-editor-content modal-rich-text" contenteditable="true" data-placeholder="Paste from Google Docs/Notion or format with headings, bold, and bullet points...">${formatCaseStudyContent(proj.desc || '')}</div>
          </div>
          <small style="color:var(--text-muted); font-size:0.78rem; margin-top:0.25rem; display:block;">Visual editor: paste directly from Google Docs/Notion or use the toolbar above for headings, bold, and bullet lists.</small>
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerProjTags">Tags (Comma-separated)</label>
          <input type="text" id="drawerProjTags" value="${(proj.tags || []).join(', ')}" placeholder="Figma, UI/UX Design, Responsive Web">
        </div>
      </div>

      <h4 style="margin-top:0.75rem; font-family:var(--font-heading); font-size:1.15rem;">Key Metrics (3 Pairs)</h4>
      <div class="admin-form-grid grid-3">
        <div class="admin-form-group">
          <label>Metric 1 Value</label>
          <input type="text" id="drawerProjM1Num" value="${proj.metrics?.[0]?.number || ''}" placeholder="4.9/5">
        </div>
        <div class="admin-form-group" style="grid-column: span 2;">
          <label>Metric 1 Label</label>
          <input type="text" id="drawerProjM1Lbl" value="${proj.metrics?.[0]?.label || ''}" placeholder="User Usability Rating">
        </div>
        <div class="admin-form-group">
          <label>Metric 2 Value</label>
          <input type="text" id="drawerProjM2Num" value="${proj.metrics?.[1]?.number || ''}" placeholder="8+">
        </div>
        <div class="admin-form-group" style="grid-column: span 2;">
          <label>Metric 2 Label</label>
          <input type="text" id="drawerProjM2Lbl" value="${proj.metrics?.[1]?.label || ''}" placeholder="Responsive Breakpoints">
        </div>
        <div class="admin-form-group">
          <label>Metric 3 Value</label>
          <input type="text" id="drawerProjM3Num" value="${proj.metrics?.[2]?.number || ''}" placeholder="100%">
        </div>
        <div class="admin-form-group" style="grid-column: span 2;">
          <label>Metric 3 Label</label>
          <input type="text" id="drawerProjM3Lbl" value="${proj.metrics?.[2]?.label || ''}" placeholder="Custom Component Kit">
        </div>
      </div>

      <h4 style="margin-top:0.75rem; font-family:var(--font-heading); font-size:1.15rem;">Case Study Deep Dive</h4>
      <div class="admin-form-grid">
        <div class="admin-form-group full-width">
          <label for="drawerProjProblem">The Challenge / Problem</label>
          <textarea id="drawerProjProblem" rows="4">${proj.problem || ''}</textarea>
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerProjSolution">The Solution</label>
          <textarea id="drawerProjSolution" rows="4">${proj.solution || ''}</textarea>
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerProjProcess">Design & Research Methodology</label>
          <textarea id="drawerProjProcess" rows="4">${proj.process || ''}</textarea>
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerProjDeliverables">Deliverables (One per line)</label>
          <textarea id="drawerProjDeliverables" rows="3">${(proj.deliverables || []).join('\n')}</textarea>
        </div>
      </div>
    `;
    setTimeout(() => {
      attachVisualEditorPaste("drawerProjDescEditor");
      attachRichPasteHandlers([
        "drawerProjProblem",
        "drawerProjSolution",
        "drawerProjProcess"
      ]);
    }, 0);
  } else if (type === "experience") {
    const exp = item || {
      id: "exp-" + Date.now(),
      company: "",
      role: "",
      period: "",
      current: false,
      pillars: [
        { title: "Enterprise UI & System Design", desc: "" },
        { title: "AI & Prompt Engineering", desc: "" },
        { title: "Workflow Transformation", desc: "" }
      ]
    };

    bodyEl.innerHTML = `
      <div class="admin-form-grid">
        <div class="admin-form-group">
          <label for="drawerExpId">ID</label>
          <input type="text" id="drawerExpId" value="${exp.id || ''}" required>
        </div>
        <div class="admin-form-group">
          <label for="drawerExpCompany">Company / Organization</label>
          <input type="text" id="drawerExpCompany" value="${exp.company || ''}" required placeholder="e.g. Habot Connect DMCC">
        </div>
        <div class="admin-form-group">
          <label for="drawerExpRole">Role / Title</label>
          <input type="text" id="drawerExpRole" value="${exp.role || ''}" required placeholder="e.g. UI/UX Designer">
        </div>
        <div class="admin-form-group">
          <label for="drawerExpPeriod">Timeline / Period</label>
          <input type="text" id="drawerExpPeriod" value="${exp.period || ''}" required placeholder="e.g. October 2025 — Present">
        </div>
        <div class="admin-form-group full-width" style="flex-direction:row; align-items:center; gap:0.65rem;">
          <input type="checkbox" id="drawerExpCurrent" ${exp.current ? 'checked' : ''} style="width:18px; height:18px; cursor:pointer;">
          <label for="drawerExpCurrent" style="margin:0; cursor:pointer;">Currently active position (Shows live status badge)</label>
        </div>
      </div>

      <h4 style="margin-top:0.75rem; font-family:var(--font-heading); font-size:1.15rem;">Key Contribution Pillars (3 Pillars)</h4>
      <div class="admin-form-grid">
        <div class="admin-form-group">
          <label>Pillar 1 Title</label>
          <input type="text" id="drawerExpP1Title" value="${exp.pillars?.[0]?.title || ''}">
        </div>
        <div class="admin-form-group">
          <label>Pillar 1 Description</label>
          <textarea id="drawerExpP1Desc" rows="2">${exp.pillars?.[0]?.desc || ''}</textarea>
        </div>
        <div class="admin-form-group">
          <label>Pillar 2 Title</label>
          <input type="text" id="drawerExpP2Title" value="${exp.pillars?.[1]?.title || ''}">
        </div>
        <div class="admin-form-group">
          <label>Pillar 2 Description</label>
          <textarea id="drawerExpP2Desc" rows="2">${exp.pillars?.[1]?.desc || ''}</textarea>
        </div>
        <div class="admin-form-group">
          <label>Pillar 3 Title</label>
          <input type="text" id="drawerExpP3Title" value="${exp.pillars?.[2]?.title || ''}">
        </div>
        <div class="admin-form-group">
          <label>Pillar 3 Description</label>
          <textarea id="drawerExpP3Desc" rows="2">${exp.pillars?.[2]?.desc || ''}</textarea>
        </div>
      </div>
    `;
  } else if (type === "skill") {
    const sk = item || {
      id: "skill-" + Date.now(),
      category: "",
      badge: "Capabilities",
      desc: "",
      items: []
    };

    bodyEl.innerHTML = `
      <div class="admin-form-grid">
        <div class="admin-form-group">
          <label for="drawerSkillId">ID</label>
          <input type="text" id="drawerSkillId" value="${sk.id || ''}" required>
        </div>
        <div class="admin-form-group">
          <label for="drawerSkillCategory">Category Name</label>
          <input type="text" id="drawerSkillCategory" value="${sk.category || ''}" required placeholder="e.g. UI/UX Design">
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerSkillBadge">Badge Text</label>
          <input type="text" id="drawerSkillBadge" value="${sk.badge || ''}" placeholder="e.g. 11 Capabilities">
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerSkillDesc">Category Summary</label>
          <textarea id="drawerSkillDesc" rows="3" required>${sk.desc || ''}</textarea>
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerSkillItems">Skills List (Comma-separated or one per line)</label>
          <textarea id="drawerSkillItems" rows="5" required placeholder="User Research, Wireframing, Figma, Design Systems...">${(sk.items || []).join('\n')}</textarea>
        </div>
      </div>
    `;
  } else if (type === "education") {
    const edu = item || {
      id: "edu-" + Date.now(),
      title: "",
      institution: "",
      period: "",
      desc: "",
      extra: ""
    };

    bodyEl.innerHTML = `
      <div class="admin-form-grid">
        <div class="admin-form-group">
          <label for="drawerEduId">ID</label>
          <input type="text" id="drawerEduId" value="${edu.id || ''}" required>
        </div>
        <div class="admin-form-group">
          <label for="drawerEduTitle">Degree / Certificate Title</label>
          <input type="text" id="drawerEduTitle" value="${edu.title || ''}" required placeholder="e.g. Google UX Design Certificate">
        </div>
        <div class="admin-form-group">
          <label for="drawerEduInst">Institution / Issuing Body</label>
          <input type="text" id="drawerEduInst" value="${edu.institution || ''}" required placeholder="e.g. Coursera | Google">
        </div>
        <div class="admin-form-group">
          <label for="drawerEduPeriod">Period / Year</label>
          <input type="text" id="drawerEduPeriod" value="${edu.period || ''}" required placeholder="e.g. 2024">
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerEduDesc">Description</label>
          <textarea id="drawerEduDesc" rows="3" required>${edu.desc || ''}</textarea>
        </div>
        <div class="admin-form-group full-width">
          <label for="drawerEduExtra">Extra Note / Highlights (Optional)</label>
          <input type="text" id="drawerEduExtra" value="${edu.extra || ''}" placeholder="e.g. Authorized by Google">
        </div>
      </div>
    `;
  }

  const saveBtn = document.getElementById("adminDrawerSaveBtn");
  if (saveBtn) {
    saveBtn.innerHTML = isEdit
      ? `<span>💾 Update & Save Changes</span>`
      : `<span>➕ Add & Save ${typeLabels[type] || 'Item'}</span>`;
  }

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
}

function closeItemDrawer() {
  const modal = document.getElementById("adminItemDrawerModal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  currentDrawerType = null;
  currentDrawerId = null;
}

function handleDrawerSubmit(event) {
  event.preventDefault();
  const getVal = id => document.getElementById(id)?.value.trim() || "";

  if (currentDrawerType === "project") {
    const rawTags = getVal("drawerProjTags");
    const tags = rawTags ? rawTags.split(",").map(t => t.trim()).filter(Boolean) : [];

    const rawDeliverables = document.getElementById("drawerProjDeliverables")?.value || "";
    const deliverables = rawDeliverables.split("\n").map(d => d.trim()).filter(Boolean);

    const metrics = [];
    const m1N = getVal("drawerProjM1Num");
    const m1L = getVal("drawerProjM1Lbl");
    if (m1N || m1L) metrics.push({ number: m1N || "—", label: m1L || "Metric" });

    const m2N = getVal("drawerProjM2Num");
    const m2L = getVal("drawerProjM2Lbl");
    if (m2N || m2L) metrics.push({ number: m2N || "—", label: m2L || "Metric" });

    const m3N = getVal("drawerProjM3Num");
    const m3L = getVal("drawerProjM3Lbl");
    if (m3N || m3L) metrics.push({ number: m3N || "—", label: m3L || "Metric" });

    const descEditor = document.getElementById("drawerProjDescEditor");
    const rawDescHtml = descEditor ? sanitizeRichHtml(descEditor.innerHTML) : "";

    const updatedProject = {
      id: getVal("drawerProjId") || ("project-" + Date.now()),
      title: getVal("drawerProjTitle") || "Untitled Project",
      category: document.getElementById("drawerProjCategory")?.value || "featured",
      categoryLabel: getVal("drawerProjCategoryLabel") || "Featured Project",
      desc: rawDescHtml,
      tags: tags,
      figmaUrl: getVal("drawerProjFigmaUrl"),
      metrics: metrics,
      problem: document.getElementById("drawerProjProblem")?.value.trim() || "",
      solution: document.getElementById("drawerProjSolution")?.value.trim() || "",
      process: document.getElementById("drawerProjProcess")?.value.trim() || "",
      deliverables: deliverables
    };

    if (!portfolioData.projects) portfolioData.projects = [];
    if (currentDrawerId) {
      const idx = portfolioData.projects.findIndex(p => p.id === currentDrawerId);
      if (idx !== -1) portfolioData.projects[idx] = updatedProject;
      else portfolioData.projects.push(updatedProject);
    } else {
      portfolioData.projects.unshift(updatedProject);
    }

  } else if (currentDrawerType === "experience") {
    const pillars = [
      { title: getVal("drawerExpP1Title") || "Key Contribution", desc: document.getElementById("drawerExpP1Desc")?.value.trim() || "" },
      { title: getVal("drawerExpP2Title") || "Technical Execution", desc: document.getElementById("drawerExpP2Desc")?.value.trim() || "" },
      { title: getVal("drawerExpP3Title") || "System Impact", desc: document.getElementById("drawerExpP3Desc")?.value.trim() || "" }
    ].filter(p => p.title || p.desc);

    const updatedExp = {
      id: getVal("drawerExpId") || ("exp-" + Date.now()),
      company: getVal("drawerExpCompany") || "Organization",
      role: getVal("drawerExpRole") || "UI/UX Designer",
      period: getVal("drawerExpPeriod") || "2025",
      current: Boolean(document.getElementById("drawerExpCurrent")?.checked),
      pillars: pillars
    };

    if (!portfolioData.experience) portfolioData.experience = [];
    if (currentDrawerId) {
      const idx = portfolioData.experience.findIndex(e => e.id === currentDrawerId);
      if (idx !== -1) portfolioData.experience[idx] = updatedExp;
      else portfolioData.experience.push(updatedExp);
    } else {
      portfolioData.experience.unshift(updatedExp);
    }

  } else if (currentDrawerType === "skill") {
    const rawItems = document.getElementById("drawerSkillItems")?.value || "";
    const items = rawItems.includes("\n")
      ? rawItems.split("\n").map(i => i.trim()).filter(Boolean)
      : rawItems.split(",").map(i => i.trim()).filter(Boolean);

    const updatedSkill = {
      id: getVal("drawerSkillId") || ("skill-" + Date.now()),
      category: getVal("drawerSkillCategory") || "Skills",
      badge: getVal("drawerSkillBadge") || `${items.length} Capabilities`,
      desc: document.getElementById("drawerSkillDesc")?.value.trim() || "",
      items: items
    };

    if (!portfolioData.skills) portfolioData.skills = [];
    if (currentDrawerId) {
      const idx = portfolioData.skills.findIndex(s => s.id === currentDrawerId);
      if (idx !== -1) portfolioData.skills[idx] = updatedSkill;
      else portfolioData.skills.push(updatedSkill);
    } else {
      portfolioData.skills.push(updatedSkill);
    }

  } else if (currentDrawerType === "education") {
    const updatedEdu = {
      id: getVal("drawerEduId") || ("edu-" + Date.now()),
      title: getVal("drawerEduTitle") || "Degree / Certificate",
      institution: getVal("drawerEduInst") || "Institution",
      period: getVal("drawerEduPeriod") || "2024",
      desc: document.getElementById("drawerEduDesc")?.value.trim() || "",
      extra: getVal("drawerEduExtra") || ""
    };

    if (!portfolioData.education) portfolioData.education = [];
    if (currentDrawerId) {
      const idx = portfolioData.education.findIndex(ed => ed.id === currentDrawerId);
      if (idx !== -1) portfolioData.education[idx] = updatedEdu;
      else portfolioData.education.push(updatedEdu);
    } else {
      portfolioData.education.push(updatedEdu);
    }
  }

  savePortfolioData(portfolioData);
  closeItemDrawer();
}

function deleteAdminItem(type, id) {
  if (!confirm(`Are you sure you want to delete this ${type}? This will update the live site and master state.`)) {
    return;
  }

  if (type === "project" && portfolioData.projects) {
    portfolioData.projects = portfolioData.projects.filter(p => p.id !== id);
  } else if (type === "experience" && portfolioData.experience) {
    portfolioData.experience = portfolioData.experience.filter(e => e.id !== id);
  } else if (type === "skill" && portfolioData.skills) {
    portfolioData.skills = portfolioData.skills.filter(s => s.id !== id);
  } else if (type === "education" && portfolioData.education) {
    portfolioData.education = portfolioData.education.filter(ed => ed.id !== id);
  }

  savePortfolioData(portfolioData);
}

// --- Raw JSON Master Editor ---
function loadRawJSONEditor() {
  const textarea = document.getElementById("adminRawJsonTextarea");
  const statusEl = document.getElementById("adminJsonStatusText");
  if (textarea) {
    textarea.value = JSON.stringify(portfolioData, null, 2);
  }
  if (statusEl) statusEl.textContent = "Loaded master JSON state.";
}

function formatRawJSONEditor() {
  const textarea = document.getElementById("adminRawJsonTextarea");
  const statusEl = document.getElementById("adminJsonStatusText");
  if (!textarea) return;

  try {
    const parsed = JSON.parse(textarea.value);
    textarea.value = JSON.stringify(parsed, null, 2);
    if (statusEl) {
      statusEl.textContent = "✅ Valid JSON formatted properly.";
      statusEl.style.color = "#2ee59d";
    }
  } catch (err) {
    if (statusEl) {
      statusEl.textContent = "❌ Syntax Error: " + err.message;
      statusEl.style.color = "#ef4444";
    }
  }
}

function saveRawJSONEditor() {
  const textarea = document.getElementById("adminRawJsonTextarea");
  const statusEl = document.getElementById("adminJsonStatusText");
  if (!textarea) return;

  try {
    const parsed = JSON.parse(textarea.value);
    if (!parsed.profile || !parsed.projects) {
      throw new Error("Missing required root keys: profile and projects.");
    }
    savePortfolioData(parsed);
    if (statusEl) {
      statusEl.textContent = "✅ Master JSON applied & saved successfully!";
      statusEl.style.color = "#2ee59d";
    }
  } catch (err) {
    if (statusEl) {
      statusEl.textContent = "❌ Invalid JSON: " + err.message;
      statusEl.style.color = "#ef4444";
    }
    showAdminToast("Failed to save JSON: " + err.message, "error");
  }
}

function copyRawJSONToClipboard() {
  const textarea = document.getElementById("adminRawJsonTextarea");
  if (!textarea) return;
  navigator.clipboard.writeText(textarea.value).then(() => {
    showAdminToast("📋 Master JSON copied to clipboard!", "success");
  }).catch(() => {
    showAdminToast("Could not access clipboard", "info");
  });
}

// --- Export & Import Master JSON ---
function exportPortfolioJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(portfolioData, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "portfolio-data.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  showAdminToast("📥 Exported portfolio-data.json successfully", "success");
}

function openImportModal() {
  const fileInput = document.getElementById("adminJsonFileInput");
  if (fileInput) fileInput.click();
}

function handleImportJSON(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importedData = JSON.parse(e.target.result);
      if (importedData && importedData.profile && importedData.projects) {
        savePortfolioData(importedData);
        showAdminToast("✨ JSON file imported & applied live!", "success");
      } else {
        showAdminToast("Invalid schema: file must contain profile & projects", "error");
      }
    } catch (err) {
      showAdminToast("Error parsing JSON file: " + err.message, "error");
    }
    event.target.value = "";
  };
  reader.readAsText(file);
}

// --- Admin Toast Notifications ---
function showAdminToast(message, type = "success") {
  let container = document.getElementById("adminToastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "adminToastContainer";
    container.className = "admin-toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `admin-toast ${type}`;
  toast.innerHTML = `
    <span style="display:inline-flex; align-items:center;">
      ${type === 'success' ? '✅' : type === 'error' ? '⚠️' : 'ℹ️'}
    </span>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// --- Preview Site Smooth Action ---
function previewLiveSite() {
  closeAdminDashboard();
  smoothScrollToTarget(0, 600);
  showAdminToast("👀 Previewing live website", "info");
}

// --- Admin Keyboard Shortcut (Alt + A / Ctrl + Shift + A) ---
window.addEventListener("keydown", (e) => {
  if ((e.altKey && (e.key === "a" || e.key === "A")) || (e.ctrlKey && e.shiftKey && (e.key === "a" || e.key === "A"))) {
    e.preventDefault();
    openAdminAuthModal();
  }
});

// ==========================================================================
// REALISTIC LANTERN SILK FIREFLIES (AUTHENTIC FLIGHT & PHYSICAL PARALLAX LOCK)
// - Fireflies are physically anchored inside lantern pods, guaranteeing 100%
//   perfect parallax synchronization with zero latency or detachment.
// - Real Firefly Physics: Buoyant floating, intermittent wing-flap hops,
//   natural steering, landing & perching on silk folds.
// - Authentic Blinking: Intermittent dark pause -> warm radiant glow pulse ->
//   soft fade, with bright flashes during wing-flap bursts.
// - Interactive Reactions: Burst scatter on lantern clicks, scroll startle.
// ==========================================================================

function initLanternSilkFireflies() {
  const stage = document.querySelector(".lanterns-depth-stage");
  if (!stage) return;

  const podPrimary = stage.querySelector(".lantern-pod.pod-primary");
  const podMid = stage.querySelector(".lantern-pod.pod-midground");
  const podBg = stage.querySelector(".lantern-pod.pod-background");

  if (!podPrimary || !podMid || !podBg) return;

  // Configuration for 8 unique, individual fireflies placed strictly on the lantern silk & fixtures
  const fireflyConfigs = [
    {
      pod: podPrimary,
      type: "amber",
      name: "Primary Silk Sitter",
      perchSpots: [
        { x: 48, y: 162 }, // Upper left blue silk
        { x: 82, y: 162 }  // Upper right blue silk
      ],
      homeSpot: { x: 65, y: 185 },
      blinkInterval: 170,
      scale: 1.05
    },
    {
      pod: podPrimary,
      type: "seafoam",
      name: "Primary Flame Flutterer",
      perchSpots: [
        { x: 65, y: 185 }, // Center waist flame line
        { x: 50, y: 215 }  // Lower left slate silk
      ],
      homeSpot: { x: 65, y: 185 },
      blinkInterval: 150,
      scale: 0.96
    },
    {
      pod: podPrimary,
      type: "amber",
      name: "Primary Tassel Sparkler",
      perchSpots: [
        { x: 65, y: 252 }, // Bottom tassel collar
        { x: 80, y: 215 }  // Lower right slate silk
      ],
      homeSpot: { x: 65, y: 252 },
      blinkInterval: 180,
      scale: 1.02
    },
    {
      pod: podPrimary,
      type: "seafoam",
      name: "Primary Lantern Crest",
      perchSpots: [
        { x: 65, y: 125 }, // Top cap mount
        { x: 65, y: 150 }  // Upper silk center
      ],
      homeSpot: { x: 65, y: 125 },
      blinkInterval: 160,
      scale: 0.92
    },
    {
      pod: podMid,
      type: "seafoam",
      name: "Midground Explorer",
      perchSpots: [
        { x: 44, y: 120 }, // Midground upper blue silk
        { x: 60, y: 120 }  // Midground upper right
      ],
      homeSpot: { x: 52, y: 140 },
      blinkInterval: 190,
      scale: 0.94
    },
    {
      pod: podMid,
      type: "amber",
      name: "Midground Silk Gleamer",
      perchSpots: [
        { x: 52, y: 140 }, // Midground center waist
        { x: 46, y: 165 }, // Midground lower silk
        { x: 52, y: 190 }  // Midground tassel collar
      ],
      homeSpot: { x: 52, y: 140 },
      blinkInterval: 175,
      scale: 0.90
    },
    {
      pod: podBg,
      type: "amber",
      name: "Background High Flutterer",
      perchSpots: [
        { x: 40, y: 80 },  // Background top cap
        { x: 35, y: 105 }  // Background upper silk
      ],
      homeSpot: { x: 40, y: 125 },
      blinkInterval: 210,
      scale: 0.88
    },
    {
      pod: podBg,
      type: "seafoam",
      name: "Background Distant Spark",
      perchSpots: [
        { x: 40, y: 125 }, // Background center waist
        { x: 44, y: 150 }  // Background lower rim
      ],
      homeSpot: { x: 40, y: 125 },
      blinkInterval: 200,
      scale: 0.82
    }
  ];

  class RealLanternFirefly {
    constructor(cfg, index) {
      this.cfg = cfg;
      this.index = index;
      this.state = "perched"; // Strictly perched on the lantern by default

      // Create DOM elements inside host
      let host = cfg.pod.querySelector(".lantern-firefly-host");
      if (!host) {
        host = document.createElement("div");
        host.className = "lantern-firefly-host";
        cfg.pod.appendChild(host);
      }

      this.el = document.createElement("div");
      this.el.className = `silk-firefly ${cfg.type}`;
      this.el.innerHTML = `<div class="firefly-glow-aura"></div><div class="firefly-core-spark"></div>`;
      host.appendChild(this.el);

      // Spot assignment strictly on lantern coordinates
      this.spotIndex = index % cfg.perchSpots.length;
      const initialSpot = cfg.perchSpots[this.spotIndex];
      this.x = initialSpot.x;
      this.y = initialSpot.y;
      this.vx = 0;
      this.vy = 0;

      // 8 Completely Distinct Individual Flutter Personalities (Ultra-Slow, Hypnotic Floating Insects)
      const personalities = [
        { type: "glider", speed: 0.12, turnRate: 0.015, wingFreq: 0.4, wingAmpX: 0.002, wingAmpY: 0.004, timeRate: 0.005 },
        { type: "sparkle-wander", speed: 0.18, turnRate: 0.045, wingFreq: 0.8, wingAmpX: 0.004, wingAmpY: 0.004, timeRate: 0.008 },
        { type: "spiral", speed: 0.14, turnRate: 0.022, wingFreq: 0.5, timeRate: 0.006 },
        { type: "hover-bob", speed: 0.13, turnRate: 0.025, wingFreq: 0.6, hoverCycle: 160, timeRate: 0.005 },
        { type: "climber", speed: 0.14, turnRate: 0.018, wingFreq: 0.5, climbBias: -0.003, timeRate: 0.005 },
        { type: "zigzag", speed: 0.16, turnRate: 0.035, wingFreq: 0.7, sweepInterval: 80, timeRate: 0.007 },
        { type: "deep-float", speed: 0.10, turnRate: 0.010, wingFreq: 0.3, wingAmpX: 0.001, wingAmpY: 0.002, timeRate: 0.004 },
        { type: "burst-glide", speed: 0.16, turnRate: 0.030, wingFreq: 0.75, burstCycle: 130, timeRate: 0.006 }
      ];

      this.persona = personalities[index % personalities.length];
      this.time = Math.random() * 1000 + index * 123.45; // De-synchronized phase offset
      this.timeRate = this.persona.timeRate;
      this.wanderAngle = Math.random() * Math.PI * 2;
      this.hoverRadius = 240 + (index % 4) * 60 + Math.random() * 50; // Expansive open-air flight perimeter (240px - 450px far from lantern)

      // Independent behavioral state timers
      this.subTimer = Math.floor(Math.random() * 100);
      this.isSubPaused = false;
      this.zigzagDir = (index % 2 === 0) ? 1 : -1;
      this.startleTimer = 0;

      // Organic glowing pulse
      this.blinkTimer = Math.floor(Math.random() * cfg.blinkInterval);
      this.flashProgress = 1.0;
      this.isFlashing = false;
      this.currentAlpha = 0;
    }

    triggerFlash(speed = 0.02) {
      this.isFlashing = true;
      this.flashProgress = 0;
      this.flashRate = speed;
    }

    // Scared / Startled Reaction: Fly & scatter far away from the lantern into wide ambient space
    scatter(force = 0.8) {
      this.state = "startled";
      // Sustained outward escape flight duration (~2.0s - 2.8s)
      this.startleTimer = 120 + Math.random() * 50;

      // Radial escape vector pointing outward from the lantern center
      const dx = this.x - this.cfg.homeSpot.x;
      const dy = this.y - this.cfg.homeSpot.y;
      let baseAngle = Math.atan2(dy, dx);

      if (Math.abs(dx) < 10) {
        const side = (this.index % 2 === 0) ? 1 : -1;
        baseAngle = (side * (0.7 + Math.random() * 0.6)) - Math.PI * 0.35;
      }

      // Disperse widely outward in all directions
      const angleVariance = (this.persona.type === "sparkle-wander" ? 1.1 : 0.8);
      const angle = baseAngle + (Math.random() - 0.5) * angleVariance;
      // Gentle outward escape velocity that carries them 180px - 340px far away
      const speed = (this.persona.speed * 4.4) + Math.random() * 0.22;

      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;

      this.triggerFlash(0.04);
    }

    initiateLanding() {
      if (this.state === "flutter" || this.state === "startled") {
        this.state = "landing";
        this.spotIndex = Math.floor(Math.random() * this.cfg.perchSpots.length);
      }
    }

    update() {
      // Independent de-synchronized internal clock
      this.time += this.timeRate;
      this.subTimer++;

      // 1. Organic Blinking Cycle (individualized per personality)
      this.blinkTimer++;
      if (this.blinkTimer >= this.cfg.blinkInterval + (Math.sin(this.time) * 30)) {
        this.blinkTimer = 0;
        const flashSpd = this.persona.type === "sparkle-wander" ? 0.022 : 0.014;
        this.triggerFlash(flashSpd);
      }

      let flashAlpha = 0;
      if (this.isFlashing) {
        this.flashProgress += this.flashRate || 0.018;
        if (this.flashProgress >= 1.0) {
          this.isFlashing = false;
          this.flashProgress = 1.0;
        } else {
          flashAlpha = Math.pow(Math.sin(this.flashProgress * Math.PI), 1.5);
        }
      }

      const baseAlpha = this.state === "perched" ? 0.32 : 0.50;
      this.currentAlpha = Math.min(1.0, baseAlpha + flashAlpha * 0.72);

      const spot = this.cfg.perchSpots[this.spotIndex % this.cfg.perchSpots.length];

      // 2. Realistic Scared & Flight Lifecycle with Far Outward Dispersion
      if (this.state === "startled") {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.988; // Gentle damping allows fireflies to travel far out (180px - 340px)
        this.vy *= 0.988;
        this.startleTimer--;

        if (this.startleTimer <= 0) {
          this.state = "flutter";
          this.wanderAngle = Math.atan2(this.vy, this.vx);
        }
      } else if (this.state === "flutter") {
        // --- Personality-Driven Individual Flight Motion in Spacious Outer Airspace ---
        const p = this.persona;
        let accelX = 0;
        let accelY = 0;

        if (p.type === "glider") {
          // Personality 0: Slow, wide, majestic drifting curves
          this.wanderAngle += Math.sin(this.time * 0.8) * p.turnRate;
          accelX = Math.cos(this.wanderAngle) * 0.003;
          accelY = Math.sin(this.wanderAngle) * 0.0025 + Math.sin(this.time * p.wingFreq) * p.wingAmpY;

        } else if (p.type === "sparkle-wander") {
          // Personality 1: Curious, delicate wandering
          if (this.subTimer % 28 === 0) {
            this.wanderAngle += (Math.random() - 0.5) * p.turnRate * 2.0;
          }
          accelX = Math.cos(this.wanderAngle) * 0.006 + (Math.random() - 0.5) * p.wingAmpX;
          accelY = Math.sin(this.wanderAngle) * 0.005 + Math.sin(this.time * p.wingFreq * 2.0) * p.wingAmpY;

        } else if (p.type === "spiral") {
          // Personality 2: Circular orbital swirling & graceful loops
          this.wanderAngle += p.turnRate * 0.8;
          const spiralX = Math.cos(this.time * 1.5) * 0.004;
          const spiralY = Math.sin(this.time * 1.5) * 0.004;
          accelX = Math.cos(this.wanderAngle) * 0.004 + spiralX;
          accelY = Math.sin(this.wanderAngle) * 0.004 + spiralY;

        } else if (p.type === "hover-bob") {
          // Personality 3: Curious pauses & gentle vertical hover-bobbing
          if (this.subTimer % p.hoverCycle < 55) {
            // Hover in place with gentle vertical bob
            accelX = 0;
            accelY = Math.sin(this.time * p.wingFreq * 2.5) * 0.004;
          } else {
            // Drift to next pocket
            this.wanderAngle += (Math.random() - 0.5) * p.turnRate;
            accelX = Math.cos(this.wanderAngle) * 0.004;
            accelY = Math.sin(this.wanderAngle) * 0.0035 + Math.sin(this.time * p.wingFreq) * 0.003;
          }

        } else if (p.type === "climber") {
          // Personality 4: Upward thermal floater (warm rising air)
          this.wanderAngle += (Math.random() - 0.5) * p.turnRate;
          accelX = Math.cos(this.wanderAngle) * 0.004;
          accelY = Math.sin(this.wanderAngle) * 0.003 + p.climbBias + Math.sin(this.time * p.wingFreq) * 0.003;

        } else if (p.type === "zigzag") {
          // Personality 5: Crisp, alternating diagonal sweeping
          if (this.subTimer % p.sweepInterval === 0) {
            this.zigzagDir *= -1;
            this.wanderAngle += this.zigzagDir * 0.65;
          }
          accelX = Math.cos(this.wanderAngle) * 0.005;
          accelY = Math.sin(this.wanderAngle) * 0.004 + Math.sin(this.time * p.wingFreq) * 0.003;

        } else if (p.type === "deep-float") {
          // Personality 6: Deep, slow, hypnotic ambient drifting
          this.wanderAngle += Math.cos(this.time * 0.5) * p.turnRate;
          accelX = Math.cos(this.wanderAngle) * 0.002 + Math.cos(this.time * p.wingFreq) * p.wingAmpX;
          accelY = Math.sin(this.wanderAngle) * 0.0018 + Math.sin(this.time * p.wingFreq) * p.wingAmpY;

        } else if (p.type === "burst-glide") {
          // Personality 7: Flutter-burst followed by still glide
          const isBurst = (this.subTimer % p.burstCycle) < 45;
          if (isBurst) {
            this.wanderAngle += (Math.random() - 0.5) * p.turnRate * 1.2;
            accelX = Math.cos(this.wanderAngle) * 0.006;
            accelY = Math.sin(this.wanderAngle) * 0.005 + Math.sin(this.time * p.wingFreq * 1.5) * 0.004;
          } else {
            // Smooth glide
            accelX = Math.cos(this.wanderAngle) * 0.002;
            accelY = Math.sin(this.wanderAngle) * 0.0015;
          }
        }

        this.vx += accelX;
        this.vy += accelY;
        this.vx *= 0.98;
        this.vy *= 0.98;

        // Wide outer airspace boundary (keeps them floating in the expansive sky around the lantern)
        const distFromCenter = Math.hypot(this.x - this.cfg.homeSpot.x, this.y - this.cfg.homeSpot.y);
        if (distFromCenter > this.hoverRadius) {
          const steerAngle = Math.atan2(this.cfg.homeSpot.y - this.y, this.cfg.homeSpot.x - this.x);
          this.vx += Math.cos(steerAngle) * 0.005;
          this.vy += Math.sin(steerAngle) * 0.005;
        }

        // Limit cruising speed strictly based on this firefly's personality
        const spd = Math.hypot(this.vx, this.vy);
        if (spd > p.speed) {
          this.vx = (this.vx / spd) * p.speed;
          this.vy = (this.vy / spd) * p.speed;
        }

        this.x += this.vx;
        this.y += this.vy;

      } else if (this.state === "landing") {
        // Individualized graceful ultra-slow homing glide from far away back to silk spot
        const dx = spot.x - this.x;
        const dy = spot.y - this.y;
        const dist = Math.hypot(dx, dy);

        const homingAngle = Math.atan2(dy, dx);
        this.wanderAngle += (Math.random() - 0.5) * (this.persona.turnRate || 0.05);

        const wingVibeY = Math.sin(this.time * this.persona.wingFreq * 1.5) * 0.003;
        const wingVibeX = Math.cos(this.time * this.persona.wingFreq * 1.2) * 0.002;

        this.vx += Math.cos(homingAngle) * 0.005 + Math.cos(this.wanderAngle) * 0.002 + wingVibeX;
        this.vy += Math.sin(homingAngle) * 0.0045 + Math.sin(this.wanderAngle) * 0.002 + wingVibeY;
        this.vx *= 0.98;
        this.vy *= 0.98;

        const maxLandingSpeed = dist > 40 ? (this.persona.speed * 0.9) : Math.max(0.04, dist * 0.006);
        const spd = Math.hypot(this.vx, this.vy);
        if (spd > maxLandingSpeed) {
          this.vx = (this.vx / spd) * maxLandingSpeed;
          this.vy = (this.vy / spd) * maxLandingSpeed;
        }

        this.x += this.vx;
        this.y += this.vy;

        if (dist < 1.0) {
          this.state = "perched";
          this.x = spot.x;
          this.y = spot.y;
          this.vx = 0;
          this.vy = 0;

          const allPerched = fireflies.every(f => f.state === "perched");
          if (allPerched) {
            isFlockInFlight = false;
          }
        }
      } else if (this.state === "perched") {
        // Strictly anchored to the lantern silk position (swaying with host)
        this.x = spot.x;
        this.y = spot.y;
        this.vx = 0;
        this.vy = 0;
      }
    }

    render() {
      this.el.style.opacity = this.currentAlpha.toFixed(3);
      const scale = this.cfg.scale * (1.0 + (this.isFlashing ? 0.32 : 0));
      this.el.style.transform = `translate3d(${this.x.toFixed(1)}px, ${this.y.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
    }
  }

  const fireflies = fireflyConfigs.map((cfg, idx) => new RealLanternFirefly(cfg, idx));

  // --- Natural Flock Startle, Hover & Organic Clustered Return Engine ---
  let isFlockInFlight = false;
  let isUserCurrentlyScrolling = false;
  let isUserHoveringLantern = false;
  let scrollIdleTimer = null;
  let hoverIdleTimer = null;

  // Startle ALL fireflies into flight (ONLY if currently perched on the lantern)
  function triggerFlockScatter(force = 0.8) {
    const perchedFireflies = fireflies.filter(f => f.state === "perched");
    // If no fireflies are sitting on the lantern, do nothing
    if (perchedFireflies.length === 0) return;

    isFlockInFlight = true;

    perchedFireflies.forEach((f, idx) => {
      // Natural organic launch stagger across gentle micro-waves
      const wave = idx % 3;
      const stagger = wave * 60 + Math.random() * 40;
      setTimeout(() => {
        if (f.state === "perched") {
          f.scatter(force);
        }
      }, stagger);
    });
  }

  // When scrolling stops, unhovered, or after dimming: return naturally in slow, organic clusters
  function scheduleFlockReturn() {
    const indices = [0, 1, 2, 3, 4, 5, 6, 7].sort(() => Math.random() - 0.5);

    indices.forEach((fIdx, rank) => {
      const f = fireflies[fIdx];
      let delayMs = 600;
      if (rank < 3) {
        // First small cluster begins lazy homing after ~0.6s - 1.4s
        delayMs = 600 + Math.random() * 800;
      } else if (rank < 6) {
        // Second cluster wanders a bit longer and begins homing after ~2.0s - 3.2s
        delayMs = 2000 + Math.random() * 1200;
      } else {
        // Last 2 fireflies take a scenic slow loop and return after ~3.8s - 5.2s
        delayMs = 3800 + Math.random() * 1400;
      }

      setTimeout(() => {
        if (!isUserCurrentlyScrolling && !isUserHoveringLantern && (f.state === "flutter" || f.state === "startled")) {
          f.initiateLanding();
        }
      }, delayMs);
    });
  }

  // --- Hover Interaction: Hovering on lantern scatters fireflies far into the air ---
  function handleLanternHoverEnter() {
    isUserHoveringLantern = true;
    clearTimeout(hoverIdleTimer);
    clearTimeout(scrollIdleTimer);

    const hasPerched = fireflies.some(f => f.state === "perched");
    if (hasPerched) {
      triggerFlockScatter(0.8);
    }
  }

  function handleLanternHoverLeave() {
    isUserHoveringLantern = false;
    clearTimeout(hoverIdleTimer);
    hoverIdleTimer = setTimeout(() => {
      if (!isUserCurrentlyScrolling && !isUserHoveringLantern) {
        scheduleFlockReturn();
      }
    }, 2200);
  }

  stage.addEventListener("mouseenter", handleLanternHoverEnter);
  stage.addEventListener("mouseleave", handleLanternHoverLeave);

  const lanternPods = stage.querySelectorAll(".lantern-pod");
  lanternPods.forEach(pod => {
    pod.addEventListener("mouseenter", handleLanternHoverEnter);
    pod.addEventListener("mouseleave", handleLanternHoverLeave);
  });

  // Global scatter trigger (called on lantern click / dimming off / theme toggle)
  window.scatterLanternFireflies = function (force = 0.8) {
    const hasPerched = fireflies.some(f => f.state === "perched");
    if (!hasPerched) return; // Strictly check if fireflies are on the lantern!

    isUserCurrentlyScrolling = true;
    triggerFlockScatter(force);
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      isUserCurrentlyScrolling = false;
      if (!isUserHoveringLantern) {
        scheduleFlockReturn();
      }
    }, 2200);
  };

  // Direct click trigger on lantern stage
  stage.addEventListener("click", () => {
    window.scatterLanternFireflies(0.8);
  });

  // Scroll listener: Checks if fireflies are on the lantern, then only on first scroll they scatter away
  let lastScrollPos = window.pageYOffset || document.documentElement.scrollTop || 0;
  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop || 0;
    const delta = Math.abs(currentScroll - lastScrollPos);
    lastScrollPos = currentScroll;

    if (delta > 1.2) {
      const hasPerched = fireflies.some(f => f.state === "perched");

      // Strictly trigger only if fireflies are on the lantern and this is the start of scrolling
      if (hasPerched && !isUserCurrentlyScrolling) {
        isUserCurrentlyScrolling = true;
        triggerFlockScatter(0.8);
      } else if (isFlockInFlight) {
        isUserCurrentlyScrolling = true;
      }

      clearTimeout(scrollIdleTimer);
      // When scroll stops for 2.2 seconds:
      scrollIdleTimer = setTimeout(() => {
        isUserCurrentlyScrolling = false;
        if (!isUserHoveringLantern) {
          scheduleFlockReturn();
        }
      }, 2200);
    }
  }, { passive: true });

  // Dedicated 60fps update loop (active & sparkling in both Light and Dark modes)
  function tick() {
    fireflies.forEach(f => {
      f.update();
      f.render();
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

// ==========================================================================
// INTERACTIVE ARCHITECTURAL CONTOUR WAVY LINES (HOVER LIGHT-UP ENGINE)
// - 11 Diagonal organic bezier ribbons with zero-intersection guarantee
// - Dynamic cursor proximity detection with luminous radial spotlight glow
// - Hyper-responsive 60fps/120fps hardware-accelerated canvas Path2D rendering
// - Ambient multi-layer illumination (Halo bloom + Hyper-bright core trace)
// ==========================================================================

function initInteractiveContourWaves() {
  const canvas = document.getElementById("contourWavesCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const rawPathData = [
    { d: "M -200 -139 C -114.1 -90.5, -28.1 -29.5, 57.8 6.5 C 143.7 42.5, 229.6 48.3, 315.6 77.1 C 401.5 105.9, 487.4 149.4, 573.3 179.6 C 659.3 209.8, 745.2 247.6, 831.1 258.3 C 917 268.9, 1003 242.2, 1088.9 243.5 C 1174.8 244.8, 1260.7 226.5, 1346.7 266 C 1432.6 305.5, 1518.5 394.6, 1604.4 480.4 C 1690.4 566.3, 1776.3 705.2, 1862.2 781.2 C 1948.1 857.2, 2034.1 884.7, 2120 936.4", width: 1.1, opacity: 0.85 },
    { d: "M -200 -29 C -114.1 31.2, -28.1 118, 57.8 151.5 C 143.7 185, 229.6 140.8, 315.6 172.1 C 401.5 203.4, 487.4 308.6, 573.3 339.6 C 659.3 370.6, 745.2 349.3, 831.1 358.3 C 917 367.2, 1003 393.9, 1088.9 393.5 C 1174.8 393.1, 1260.7 318.2, 1346.7 356 C 1432.6 393.8, 1518.5 532.1, 1604.4 620.4 C 1690.4 708.8, 1776.3 811.9, 1862.2 886.2 C 1948.1 960.5, 2034.1 1006.3, 2120 1066.4", width: 0.65, opacity: 0.45 },
    { d: "M -200 101 C -114.1 149.5, -28.1 208.8, 57.8 246.5 C 143.7 284.2, 229.6 296.6, 315.6 327.1 C 401.5 357.6, 487.4 400.2, 573.3 429.6 C 659.3 459, 745.2 491.8, 831.1 503.3 C 917 514.7, 1003 495.6, 1088.9 498.5 C 1174.8 501.5, 1260.7 482.4, 1346.7 521 C 1432.6 559.7, 1518.5 646.2, 1604.4 730.4 C 1690.4 814.6, 1776.3 953.6, 1862.2 1026.2 C 1948.1 1098.9, 2034.1 1119.7, 2120 1166.4", width: 0.85, opacity: 0.65 },
    { d: "M -200 196 C -114.1 262.8, -28.1 357.2, 57.8 396.5 C 143.7 435.9, 229.6 403.3, 315.6 432.1 C 401.5 460.9, 487.4 542.7, 573.3 569.6 C 659.3 596.5, 745.2 578.4, 831.1 593.3 C 917 608.1, 1003 653.9, 1088.9 658.5 C 1174.8 663.1, 1260.7 584.9, 1346.7 621 C 1432.6 657.2, 1518.5 792.1, 1604.4 875.4 C 1690.4 958.8, 1776.3 1047.7, 1862.2 1121.2 C 1948.1 1194.7, 2034.1 1251.3, 2120 1316.4", width: 1.1, opacity: 0.85 },
    { d: "M -200 336 C -114.1 389.5, -28.1 453.8, 57.8 496.5 C 143.7 539.2, 229.6 562.4, 315.6 592.1 C 401.5 621.8, 487.4 649.4, 573.3 674.6 C 659.3 699.8, 745.2 730.1, 831.1 743.3 C 917 756.4, 1003 750.6, 1088.9 753.5 C 1174.8 756.5, 1260.7 721.5, 1346.7 761 C 1432.6 800.5, 1518.5 904.6, 1604.4 990.4 C 1690.4 1076.3, 1776.3 1203.6, 1862.2 1276.2 C 1948.1 1348.9, 2034.1 1376.3, 2120 1426.4", width: 0.85, opacity: 0.65 },
    { d: "M -200 441 C -114.1 507.8, -28.1 600.5, 57.8 641.5 C 143.7 682.5, 229.6 655.8, 315.6 687.1 C 401.5 718.4, 487.4 802.7, 573.3 829.6 C 659.3 856.5, 745.2 836.8, 831.1 848.3 C 917 859.7, 1003 896.4, 1088.9 898.5 C 1174.8 900.6, 1260.7 819, 1346.7 861 C 1432.6 903, 1518.5 1062.9, 1604.4 1150.4 C 1690.4 1238, 1776.3 1316.9, 1862.2 1386.2 C 1948.1 1455.5, 2034.1 1506.3, 2120 1566.4", width: 0.65, opacity: 0.45 },
    { d: "M -200 591 C -114.1 641.2, -28.1 702.2, 57.8 741.5 C 143.7 780.9, 229.6 794.1, 315.6 827.1 C 401.5 860.1, 487.4 909.4, 573.3 939.6 C 659.3 969.8, 745.2 999.3, 831.1 1008.3 C 917 1017.2, 1003 993.9, 1088.9 993.5 C 1174.8 993.1, 1260.7 962.4, 1346.7 1006 C 1432.6 1049.7, 1518.5 1169.6, 1604.4 1255.4 C 1690.4 1341.3, 1776.3 1450.2, 1862.2 1521.2 C 1948.1 1592.2, 2034.1 1628, 2120 1681.4", width: 1.1, opacity: 0.85 },
    { d: "M -200 691 C -114.1 759.5, -28.1 856.3, 57.8 896.5 C 143.7 936.7, 229.6 900.8, 315.6 932.1 C 401.5 963.4, 487.4 1056.1, 573.3 1084.6 C 659.3 1113.1, 745.2 1092.6, 831.1 1103.3 C 917 1113.9, 1003 1146.4, 1088.9 1148.5 C 1174.8 1150.6, 1260.7 1074.9, 1346.7 1116 C 1432.6 1157.2, 1518.5 1311.2, 1604.4 1395.4 C 1690.4 1479.6, 1776.3 1548.6, 1862.2 1621.2 C 1948.1 1693.9, 2034.1 1761.3, 2120 1831.4", width: 0.65, opacity: 0.45 },
    { d: "M -200 836 C -114.1 887.8, -28.1 948.8, 57.8 991.5 C 143.7 1034.2, 229.6 1059.9, 315.6 1092.1 C 401.5 1124.3, 487.4 1157.7, 573.3 1184.6 C 659.3 1211.5, 745.2 1241.8, 831.1 1253.3 C 917 1264.7, 1003 1250.6, 1088.9 1253.5 C 1174.8 1256.5, 1260.7 1228.2, 1346.7 1271 C 1432.6 1313.8, 1518.5 1427.9, 1604.4 1510.4 C 1690.4 1593, 1776.3 1695.2, 1862.2 1766.2 C 1948.1 1837.2, 2034.1 1879.7, 2120 1936.4", width: 0.85, opacity: 0.65 },
    { d: "M -200 946 C -114.1 1011.2, -28.1 1100.5, 57.8 1141.5 C 143.7 1182.5, 229.6 1159.1, 315.6 1192.1 C 401.5 1225.1, 487.4 1311.9, 573.3 1339.6 C 659.3 1367.3, 745.2 1349.3, 831.1 1358.3 C 917 1367.2, 1003 1391.4, 1088.9 1393.5 C 1174.8 1395.6, 1260.7 1324.9, 1346.7 1371 C 1432.6 1417.2, 1518.5 1586.2, 1604.4 1670.4 C 1690.4 1754.6, 1776.3 1809.4, 1862.2 1876.2 C 1948.1 1943, 2034.1 2006.3, 2120 2071.4", width: 1.1, opacity: 0.85 },
    { d: "M -200 1101 C -114.1 1149.5, -28.1 1207.2, 57.8 1246.5 C 143.7 1285.9, 229.6 1305.8, 315.6 1337.1 C 401.5 1368.4, 487.4 1404.4, 573.3 1434.6 C 659.3 1464.8, 745.2 1508.4, 831.1 1518.3 C 917 1528.1, 1003 1493.1, 1088.9 1493.5 C 1174.8 1494, 1260.7 1473.2, 1346.7 1521 C 1432.6 1568.8, 1518.5 1697.9, 1604.4 1780.4 C 1690.4 1863, 1776.3 1947.7, 1862.2 2016.2 C 1948.1 2084.7, 2034.1 2133, 2120 2191.4", width: 0.85, opacity: 0.65 }
  ];

  const paths = rawPathData.map(p => ({
    path2d: new Path2D(p.d),
    width: p.width,
    opacity: p.opacity
  }));

  let width = 0, height = 0, dpr = 1;
  let targetX = -1000, targetY = -1000;
  let currentX = -1000, currentY = -1000;
  let isHovered = false;
  let glowIntensity = 0;
  let animId = null;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    render();
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();

  window.addEventListener("pointermove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    isHovered = true;
    if (targetX < 0 || targetX > width || targetY < 0 || targetY > height) {
      isHovered = false;
    }
    if (!animId) {
      animId = requestAnimationFrame(loop);
    }
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    isHovered = false;
    if (!animId) animId = requestAnimationFrame(loop);
  }, { passive: true });

  window.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches[0]) {
      targetX = e.touches[0].clientX;
      targetY = e.touches[0].clientY;
      isHovered = true;
      if (!animId) animId = requestAnimationFrame(loop);
    }
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      targetX = e.touches[0].clientX;
      targetY = e.touches[0].clientY;
      isHovered = true;
      if (!animId) animId = requestAnimationFrame(loop);
    }
  }, { passive: true });

  window.addEventListener("touchend", () => {
    isHovered = false;
    if (!animId) animId = requestAnimationFrame(loop);
  }, { passive: true });

  // Watch for theme toggles to instantly update colors
  const themeObserver = new MutationObserver(() => {
    render();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });

  function loop() {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;

    const targetIntensity = isHovered ? 1.0 : 0.0;
    glowIntensity += (targetIntensity - glowIntensity) * 0.09;

    render();

    if (glowIntensity > 0.005 || isHovered || Math.abs(currentX - targetX) > 0.5 || Math.abs(currentY - targetY) > 0.5) {
      animId = requestAnimationFrame(loop);
    } else {
      glowIntensity = 0;
      animId = null;
      render();
    }
  }

  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.scale(dpr, dpr);

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    const scale = Math.max(width / 1920, height / 1080);
    const offsetX = (width - 1920 * scale) / 2;
    const offsetY = (height - 1080 * scale) / 2;

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    // 1. BASE PASS: Ultra-fine, hair-thin ambient architectural contour lines
    paths.forEach(p => {
      ctx.save();
      ctx.lineWidth = p.width;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (isDark) {
        ctx.strokeStyle = `rgba(79, 134, 190, ${p.opacity * 0.22})`;
      } else {
        ctx.strokeStyle = `rgba(36, 80, 125, ${p.opacity * 0.16})`;
      }
      ctx.stroke(p.path2d);
      ctx.restore();
    });

    // 2. ULTRA-FINE, SUBTLE HOVER ILLUMINATION PASS (Thinner light trace)
    if (glowIntensity > 0.005) {
      const vMouseX = (currentX - offsetX) / scale;
      const vMouseY = (currentY - offsetY) / scale;
      const radius = 180;

      paths.forEach(p => {
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        const glowGrad = ctx.createRadialGradient(vMouseX, vMouseY, 0, vMouseX, vMouseY, radius);
        if (isDark) {
          glowGrad.addColorStop(0, `rgba(186, 230, 253, ${0.42 * glowIntensity})`);
          glowGrad.addColorStop(0.45, `rgba(56, 189, 248, ${0.16 * glowIntensity})`);
          glowGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.shadowColor = `rgba(56, 189, 248, ${0.35 * glowIntensity})`;
          ctx.shadowBlur = 4 * glowIntensity;
        } else {
          glowGrad.addColorStop(0, `rgba(37, 99, 235, ${0.32 * glowIntensity})`);
          glowGrad.addColorStop(0.45, `rgba(59, 130, 246, ${0.12 * glowIntensity})`);
          glowGrad.addColorStop(1, "rgba(37, 99, 235, 0)");
          ctx.shadowColor = `rgba(37, 99, 235, ${0.25 * glowIntensity})`;
          ctx.shadowBlur = 3 * glowIntensity;
        }

        ctx.lineWidth = p.width * (1.0 + 0.15 * glowIntensity);
        ctx.strokeStyle = glowGrad;
        ctx.stroke(p.path2d);
        ctx.restore();
      });
    }

    ctx.restore();
  }
}

// ==========================================================================
// AMBIENT BACKGROUND FIREFLIES (DARK MODE SKY PARTICLES)
// ==========================================================================

function initRoamingFireflies() {
  const canvas = document.getElementById("firefliesCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const mouse = { x: -1000, y: -1000 };
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  const ambientCount = 3;
  const ambientFireflies = [];

  class AmbientSpeck {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = initial ? Math.random() * width : (Math.random() < 0.5 ? -10 : width + 10);
      this.y = Math.random() * height;
      this.radius = 0.5 + Math.random() * 0.3;
      this.baseSpeed = 0.025 + Math.random() * 0.035;
      this.angle = Math.random() * Math.PI * 2;
      this.angleSpeed = (Math.random() - 0.5) * 0.002;
      this.vx = Math.cos(this.angle) * this.baseSpeed;
      this.vy = Math.sin(this.angle) * this.baseSpeed;
      this.blinkSpeed = 0.006 + Math.random() * 0.006;
      this.blinkPhase = Math.random() * Math.PI * 2;
    }

    update() {
      this.angle += (Math.random() - 0.5) * 0.008 + this.angleSpeed;
      this.vx += Math.cos(this.angle) * 0.0015;
      this.vy += Math.sin(this.angle) * 0.0015;
      this.vx *= 0.995;
      this.vy *= 0.995;

      const spd = Math.hypot(this.vx, this.vy);
      if (spd > 0.09) {
        this.vx = (this.vx / spd) * 0.09;
        this.vy = (this.vy / spd) * 0.09;
      }

      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 90 && dist > 0) {
        const force = (1 - dist / 90) * 0.12;
        this.vx += (dx / dist) * force;
        this.vy += (dy / dist) * force;
      }

      this.x += this.vx;
      this.y += this.vy;

      if (this.x < -20) this.x = width + 15;
      if (this.x > width + 20) this.x = -15;
      if (this.y < -20) this.y = height + 15;
      if (this.y > height + 20) this.y = -15;

      this.blinkPhase += this.blinkSpeed;
    }

    draw() {
      ctx.save();
      const rawWave = Math.sin(this.blinkPhase);
      const blink = Math.pow(Math.max(0, rawWave), 2.0);
      const alpha = Math.max(0.05, Math.min(1, 0.06 + blink * 0.85));

      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 2.8);
      grad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.9})`);
      grad.addColorStop(0.4, `rgba(200, 223, 219, ${alpha * 0.5})`);
      grad.addColorStop(1, "rgba(51, 104, 160, 0)");

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius * 2.8, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius * 0.7, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.95})`;
      ctx.shadowColor = "#c8dfdb";
      ctx.shadowBlur = 2.5;
      ctx.fill();

      ctx.restore();
    }
  }

  for (let i = 0; i < ambientCount; i++) {
    ambientFireflies.push(new AmbientSpeck());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (!isDark) {
      requestAnimationFrame(animate);
      return;
    }

    ambientFireflies.forEach(f => {
      f.update();
      f.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

// ==========================================================================
// CHEONGSACHORONG SILK LANTERNS PARALLAX & INERTIAL SCROLL ENGINE
// - 3-Tier Multi-Plane Depth Layers (Foreground, Midground, Background)
// - Inertial scroll pendulum tilt based on instantaneous scroll velocity
// - Liquid 60fps/120fps RAF interpolation with smooth lerping
// - Ambient Dark Mode Glow Field dynamic tracking
// ==========================================================================

function initLanternParallax() {
  const stage = document.querySelector(".lanterns-depth-stage");
  if (!stage) return;

  const podPrimary = stage.querySelector(".lantern-pod.pod-primary");
  const podMid = stage.querySelector(".lantern-pod.pod-midground");
  const podBg = stage.querySelector(".lantern-pod.pod-background");
  const glowField = stage.querySelector(".lantern-radiant-glow-field");

  if (!podPrimary && !podMid && !podBg) return;

  // Parallax configuration for each depth layer (Foreground, Midground, Background)
  const layers = [
    { el: podPrimary, factorY: 0.32 },
    { el: podMid, factorY: 0.18 },
    { el: podBg, factorY: 0.07 }
  ];

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  let targetScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
  let currentScrollY = targetScrollY;

  window.addEventListener("scroll", () => {
    targetScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
  }, { passive: true });

  function renderParallax() {
    // Smooth lerp scroll interpolation for buttery glide
    currentScrollY += (targetScrollY - currentScrollY) * 0.1;

    const heroSection = document.getElementById("hero");
    const heroHeight = heroSection ? heroSection.offsetHeight + 500 : 1400;

    // Render when within reasonable scroll range of hero
    if (currentScrollY <= heroHeight || targetScrollY <= heroHeight) {
      layers.forEach(({ el, factorY }) => {
        if (!el) return;
        const translateY = currentScrollY * factorY;
        el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      });

      if (glowField) {
        const glowTranslateY = currentScrollY * 0.22;
        glowField.style.transform = `translate(-50%, calc(-50% + ${glowTranslateY.toFixed(2)}px))`;
      }
    }

    requestAnimationFrame(renderParallax);
  }

  requestAnimationFrame(renderParallax);
}

// --- Initialize Everything ---
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initFilterTabs();
  loadPortfolioData();
  initProjectCarouselControls();
  initScrollReveal();
  initLanternSilkFireflies();
  initInteractiveContourWaves();
  initRoamingFireflies();
  initLanternParallax();

  if (window.lucide) {
    lucide.createIcons();
  }
});
