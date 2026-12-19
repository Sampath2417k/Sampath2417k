// Repository data injected from repo_data.json
const REPOS = [
  {
    "name": "cromaleta",
    "description": "Color-code Windows 11 folders, add custom icons and cover art, and undo a whole batch. Free, open source and portable. Works offline.",
    "stars": 130,
    "language": "C#",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/sleepyyhctrr/cromaleta"
  },
  {
    "name": "WinPaletter",
    "description": "Advanced Windows Appearance Editor",
    "stars": 1934,
    "language": "C#",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Abdelrhman-AK/WinPaletter"
  },
  {
    "name": "quick-lookup-ptrun",
    "description": "Quick Lookup Plugin for PowerToys Run (Wox)",
    "stars": 176,
    "language": "C#",
    "category": "Windows & Productivity",
    "url": "https://github.com/GTGalaxi/quick-lookup-ptrun"
  },
  {
    "name": "Netmirror",
    "description": "Ad-free, privacy-hardened NetMirror Android APK by smartworldarafath — Redesigned Liquid Glass UI, 120Hz VRR, tablet support, automated ad bypass & zero-tracker security.",
    "stars": 19,
    "language": "Smali",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/smartworldarafath/Netmirror"
  },
  {
    "name": "use_my_llm",
    "description": "Let users attach their own models to your AI application",
    "stars": 11,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/Entangld/use_my_llm"
  },
  {
    "name": "magic-pointer",
    "description": "Select anything on your Windows screen and ask Gemini, recognize text, translate, or search with Google Lens.",
    "stars": 29,
    "language": "C++",
    "category": "AI & LLM Tools",
    "url": "https://github.com/rono-zeroseven/magic-pointer"
  },
  {
    "name": "FreeGent",
    "description": null,
    "stars": 20,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/anttttti/FreeGent"
  },
  {
    "name": "Flow.Launcher",
    "description": ":mag: Quick file search & app launcher for Windows with community-made plugins",
    "stars": 16357,
    "language": "C#",
    "category": "Windows & Productivity",
    "url": "https://github.com/Flow-Launcher/Flow.Launcher"
  },
  {
    "name": "glazewm",
    "description": "GlazeWM is a tiling window manager for macOS and Windows inspired by i3wm.",
    "stars": 13134,
    "language": "Rust",
    "category": "Windows & Productivity",
    "url": "https://github.com/glzr-io/glazewm"
  },
  {
    "name": "offidia",
    "description": "A complete note-taking app in a single HTML file. No server, no install, no account, no subscription",
    "stars": 391,
    "language": "JavaScript",
    "category": "Other",
    "url": "https://github.com/cr545l/offidia"
  },
  {
    "name": "CanvasAnvil",
    "description": "CanvasAnvil is an open source AI diagram maker and flowchart generator - an infinite-canvas diagram editor and self-hosted drawio alternative that writes editable .drawio files. Text to diagram, then fix nodes, layout and labels in place. Also AI presentations, interior design CAD/BOM, posters and infographics. ",
    "stars": 1130,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/CodingFeng101/CanvasAnvil"
  },
  {
    "name": "agent-knowledge-base",
    "description": null,
    "stars": 1,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/Sampath2417k/agent-knowledge-base"
  },
  {
    "name": "skills",
    "description": "Skills for Real Engineers. Straight from my .agents directory.",
    "stars": 352093,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/mattpocock/skills"
  },
  {
    "name": "agent_skills",
    "description": "Agent skills",
    "stars": 20556,
    "language": null,
    "category": "Other",
    "url": "https://github.com/janestreet/agent_skills"
  },
  {
    "name": "xdm",
    "description": "Fast, reliable download accelerator and video downloader since 2013",
    "stars": 9298,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/subhra74/xdm"
  },
  {
    "name": "openset-llm",
    "description": "Fast local LLM inference on plain CPUs. No GPU, 8 GB of RAM. OpenAI-compatible server.",
    "stars": 1912,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/opensetlabs/openset-llm"
  },
  {
    "name": "CLI-Anything",
    "description": "\"CLI-Anything: Making ALL Software Agent-Native\" -- CLI-Hub: https://clianything.cc/",
    "stars": 74627,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/HKUDS/CLI-Anything"
  },
  {
    "name": "omniroute",
    "description": "OmniRoute is an AI gateway for multi-provider LLMs: an OpenAI-compatible endpoint with smart routing, load balancing, retries, and fallbacks. Add policies, rate limits, caching, and observability for reliable, cost-aware inference.",
    "stars": 1698,
    "language": null,
    "category": "AI & LLM Tools",
    "url": "https://github.com/ChrisCompton/omniroute"
  },
  {
    "name": "caveman",
    "description": "why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.",
    "stars": 127513,
    "language": "Go",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/JuliusBrussee/caveman"
  },
  {
    "name": "orca",
    "description": "Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, mobile and remote runtime.",
    "stars": 194577,
    "language": "TypeScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/stablyai/orca"
  },
  {
    "name": "academic-research-skills",
    "description": "Academic Research Skills for Claude Code: research → write → review → revise → finalize",
    "stars": 61119,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Imbad0202/academic-research-skills"
  },
  {
    "name": "awesome-free-llm-apis",
    "description": "List of Permanent Free LLM APIs  (API Keys)",
    "stars": 15471,
    "language": "JavaScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/mnfst/awesome-free-llm-apis"
  },
  {
    "name": "craft-anything",
    "description": "Craft Anything: understand how any software works, and craft your own.",
    "stars": 53924,
    "language": "Rust",
    "category": "Other",
    "url": "https://github.com/storytold/craft-anything"
  },
  {
    "name": "readest",
    "description": "Readest is a modern, feature-rich ebook reader designed for avid readers offering seamless cross-platform access, powerful tools, and an intuitive interface to elevate your reading experience.",
    "stars": 27466,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/readest/readest"
  },
  {
    "name": "OmniRoute",
    "description": "~11.8B free tokens a month. 516 providers, 78 with free access. 304 free models. One OpenAI-compatible endpoint. Smart routing, quota-aware fallback, caching, token compression, encrypted keys. Free and open source (MIT). Works with Claude Code, Codex, Cursor, Cline and Copilot.",
    "stars": 94881,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/cheaper-inference/OmniRoute"
  },
  {
    "name": "free-claude-code",
    "description": "Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)",
    "stars": 80989,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Alishahryar1/free-claude-code"
  },
  {
    "name": "freellmapi",
    "description": "10.1 billion tokens per month. 87 free LLM providers. 1,313 free model endpoints. All behind one /v1 endpoint, plus any custom OpenAI-compatible endpoint. Smart routing, automatic failover, encrypted keys. Personal experimentation only.",
    "stars": 66867,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/tashfeenahmed/freellmapi"
  },
  {
    "name": "paper-orchestra",
    "description": "PaperOrchestra is a multi-agent framework for automated AI research paper writing.",
    "stars": 7889,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/google-research/paper-orchestra"
  },
  {
    "name": "voicebox",
    "description": "The open-source AI voice studio. Clone, dictate, create.",
    "stars": 63152,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/jamiepine/voicebox"
  },
  {
    "name": "Deep-Live-Cam",
    "description": "real time face swap and one-click video deepfake with only a single image",
    "stars": 99653,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/hacksider/Deep-Live-Cam"
  },
  {
    "name": "starwire",
    "description": "Open source repos worth a look, gathered from across the web and refreshed every two days",
    "stars": 292,
    "language": "JavaScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/boffti/starwire"
  },
  {
    "name": "cleanyourtv",
    "description": "Debloat any Android or Google TV over Wi-Fi and get an Apple TV-style home.",
    "stars": 65383,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Gathin23/cleanyourtv"
  },
  {
    "name": "telltaledns",
    "description": "A small, fast DNS resolver and ad blocker that explains every answer. Per-device rules, encrypted DNS, and clustering across a Raspberry Pi and Kubernetes.",
    "stars": 701,
    "language": "Rust",
    "category": "AI & LLM Tools",
    "url": "https://github.com/paimonsoror/telltaledns"
  },
  {
    "name": "pocket-dots",
    "description": "My Arch Linux dotfiles, ready to install on a fresh system.",
    "stars": 407,
    "language": "QML",
    "category": "Other",
    "url": "https://github.com/diegoMalagrida/pocket-dots"
  },
  {
    "name": "dopamine",
    "description": "The audio player that keeps it simple",
    "stars": 2493,
    "language": "TypeScript",
    "category": "Windows & Productivity",
    "url": "https://github.com/digimezzo/dopamine"
  },
  {
    "name": "Bergamota",
    "description": "iOS on Beryllium, lets fucking go",
    "stars": 158,
    "language": "C",
    "category": "Other",
    "url": "https://github.com/ry-diffusion/Bergamota"
  },
  {
    "name": "Files",
    "description": "A modern file manager that helps users organize their files and folders.",
    "stars": 47354,
    "language": "C#",
    "category": "Windows & Productivity",
    "url": "https://github.com/files-community/Files"
  },
  {
    "name": "pocket-cloud",
    "description": "Turn any Android phone into a full self-hosted Private Cloud & Media Server using Termux, FileBrowser, Jellyfin, and Syncthing.",
    "stars": 112,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/huzefdev/pocket-cloud"
  },
  {
    "name": "GoogleUnlimited",
    "description": "Unlimited Google Photos auto-sync on Windows with Pixel original quality spoofing,native, portable, and zero-quota.",
    "stars": 447,
    "language": "PowerShell",
    "category": "Windows & Productivity",
    "url": "https://github.com/shishir0x/GoogleUnlimited"
  },
  {
    "name": "UniGetUI",
    "description": "UniGetUI: The Graphical Interface for your package managers. Could be terribly described as a package manager manager to manage your package managers",
    "stars": 27854,
    "language": "C#",
    "category": "Windows & Productivity",
    "url": "https://github.com/Devolutions/UniGetUI"
  },
  {
    "name": "OpenAPPA",
    "description": "Deterministic guardrails that don't break agents",
    "stars": 1694,
    "language": "Rust",
    "category": "AI & LLM Tools",
    "url": "https://github.com/archestra-ai/OpenAPPA"
  },
  {
    "name": "nptel-assignment-answers",
    "description": "Browse Nptel Assignment Answers and Solutions 2026 (July-Dec). Get Answers of Week 1 2 3 4 5 6 7 8 8 10 11 12 for all courses. This guide offers clear and accurate answers for your all assignments across various Nptel courses. Click below link to browse more courses.",
    "stars": 127,
    "language": "HTML",
    "category": "Development & Programming",
    "url": "https://github.com/progiez/nptel-assignment-answers"
  },
  {
    "name": "awesome-oss-alternatives",
    "description": "Awesome list of open-source startup alternatives to well-known SaaS products 🚀",
    "stars": 19960,
    "language": "Python",
    "category": "Development & Programming",
    "url": "https://github.com/RunaCapital/awesome-oss-alternatives"
  },
  {
    "name": "bulk-add-tasks-plugin",
    "description": "Superproductivity plugin for add bulktask with subtask and project",
    "stars": 6,
    "language": "HTML",
    "category": "Other",
    "url": "https://github.com/InitialCrow/bulk-add-tasks-plugin"
  },
  {
    "name": "Programming-Books-Livros-de-programacao",
    "description": "(PT-Br) Livros de programação/computação ",
    "stars": 272,
    "language": null,
    "category": "Other",
    "url": "https://github.com/silviomancilha/Programming-Books-Livros-de-programacao"
  },
  {
    "name": "suppl.ai",
    "description": null,
    "stars": 3,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/asmhwang/suppl.ai"
  },
  {
    "name": "SAMPath",
    "description": "Repository for \"SAM-Path: A Segment Anything Model for Semantic Segmentation in Digital Pathology\" (MedAGI2023, MICCAI2023 workshop) ",
    "stars": 56,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/cvlab-stonybrook/SAMPath"
  },
  {
    "name": "Sefirah",
    "description": "Phone Link / KDE Connect alternative",
    "stars": 3176,
    "language": "C#",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/shrimqy/Sefirah"
  },
  {
    "name": "MemOS",
    "description": "Self-evolving memory OS for LLM & AI Agents: ultra-persistent memory, hybrid-retrieval, and cross-task skill reuse, with 35.24% token savings and DeepSeek Harness support.",
    "stars": 12671,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/MemTensor/MemOS"
  },
  {
    "name": "distilly",
    "description": "Distilly — Distill how they think into reusable Skills for any Agent or Bot. Formerly Colleague Skill（原同事 Skill）.",
    "stars": 27234,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/titanwings/distilly"
  },
  {
    "name": "PicGo",
    "description": ":rocket: The Ultimate Image Uploader for Efficient Creators. Supports Obsidian, Typora, VS Code etc. and 60+ image hosting services  (S3, GitHub, Cloudflare R2, Imgur, Aliyun OSS...). Paste, upload, done.",
    "stars": 27577,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/Molunerfinn/PicGo"
  },
  {
    "name": "archify",
    "description": "Turn any idea, plan, or codebase into an interactive diagram or one-page answer: 10 diagram types, Architecture Diagnosis, Story video and PR walkthroughs. An Agent Skill for Claude Code, Codex, Cursor and more.",
    "stars": 112172,
    "language": "JavaScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/tt-a1i/archify"
  },
  {
    "name": "DeepSeek-Reasonix",
    "description": "A reliable coding agent for complex software engineering tasks.",
    "stars": 35927,
    "language": "Go",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/esengine/DeepSeek-Reasonix"
  },
  {
    "name": "reactive-resume",
    "description": "A one-of-a-kind resume builder that keeps your privacy in mind. Completely secure, customizable, portable, open-source and free forever. Try it out today!",
    "stars": 46713,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/reactive-resume/reactive-resume"
  },
  {
    "name": "open-design",
    "description": "The 1st Collaborative AI Design Agent Workspace. Local-first and open source. Create motion, prototypes, websites, apps, dashboards, presentations, images, and videos with your team and AI agents. Share work, exchange feedback, and iterate together in one workspace.",
    "stars": 112735,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/nexu-io/open-design"
  },
  {
    "name": "deepseek-harness",
    "description": "DeepSeek Harness: Everything is a Plugin.",
    "stars": 297252,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/deepseek-ai/deepseek-harness"
  },
  {
    "name": "glances",
    "description": "Glances an Eye on your system. A top/htop alternative for GNU/Linux, BSD, macOS and Windows operating systems.",
    "stars": 34116,
    "language": "Python",
    "category": "Windows & Productivity",
    "url": "https://github.com/nicolargo/glances"
  },
  {
    "name": "glance",
    "description": "A self-hosted dashboard that puts all your feeds in one place",
    "stars": 38712,
    "language": "Go",
    "category": "Other",
    "url": "https://github.com/glanceapp/glance"
  },
  {
    "name": "AppFlowy",
    "description": "Bring projects, wikis, and teams together with AI. AppFlowy is the AI collaborative workspace where you achieve more without losing control of your data. The leading open source Notion alternative.",
    "stars": 80633,
    "language": "Dart",
    "category": "AI & LLM Tools",
    "url": "https://github.com/AppFlowy-IO/AppFlowy"
  },
  {
    "name": "Adb-Device-Manager",
    "description": "Dual-control Android management for Windows — ADB Mode (scrcpy GUI mirroring & control) and App Mode (calls, media, notifications, Audio Cast).",
    "stars": 681,
    "language": "HTML",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Shrey113/Adb-Device-Manager"
  },
  {
    "name": "openworker",
    "description": null,
    "stars": 23945,
    "language": "Rust",
    "category": "Other",
    "url": "https://github.com/andrewyng/openworker"
  },
  {
    "name": "ai-website-cloner-template",
    "description": "Clone any website with one command using AI coding agents",
    "stars": 41307,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/JCodesMore/ai-website-cloner-template"
  },
  {
    "name": "portmaster",
    "description": "🏔 Love Freedom - ❌ Block Mass Surveillance",
    "stars": 14492,
    "language": "Go",
    "category": "Other",
    "url": "https://github.com/safing/portmaster"
  },
  {
    "name": "uBlock",
    "description": "uBlock Origin - An efficient blocker for Chromium and Firefox. Fast and lean.",
    "stars": 70354,
    "language": "JavaScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/gorhill/uBlock"
  },
  {
    "name": "open_deep_research",
    "description": null,
    "stars": 12669,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/langchain-ai/open_deep_research"
  },
  {
    "name": "deep_research_from_scratch",
    "description": null,
    "stars": 821,
    "language": "Jupyter Notebook",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/langchain-ai/deep_research_from_scratch"
  },
  {
    "name": "awesome-matlab-students",
    "description": "An awesome list of helpful resources for students learning MATLAB & Simulink. List includes tips & tricks, tutorials, videos, cheat sheets, and opportunities to learn MATLAB & Simulink.",
    "stars": 791,
    "language": "MATLAB",
    "category": "Other",
    "url": "https://github.com/mathworks/awesome-matlab-students"
  },
  {
    "name": "droidian-beryllium-guide",
    "description": "A collection of tips to install and use Droidian on the Pocophone F1 (beryllium)",
    "stars": 6,
    "language": null,
    "category": "Other",
    "url": "https://github.com/Unofficial-droidian-for-pocof1/droidian-beryllium-guide"
  },
  {
    "name": "cline",
    "description": "Autonomous coding agent as an SDK, IDE extension, or CLI assistant.",
    "stars": 72242,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/cline/cline"
  },
  {
    "name": "AmogOS",
    "description": "ඞ Among-us themed OS.",
    "stars": 1828,
    "language": null,
    "category": "Windows & Productivity",
    "url": "https://github.com/Amog-OS/AmogOS"
  },
  {
    "name": "Awesome-CustomROM",
    "description": "Awesome-CustomROM: Explore the World of Custom Android Experiences! Dive into a collection of the best Custom ROMs, featuring cutting-edge features, enhanced performance, and a vibrant developer community. Elevate your Android experience beyond the ordinary! 🌐🚀 #CustomROMs #AndroidDev #OpenSource #XiaomiEU #HyperOS #OriginOS",
    "stars": 282,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ImKKingshuk/Awesome-CustomROM"
  },
  {
    "name": "KernelSUGrantToast",
    "description": "Make KernelSU show a root granted toast like Magisk.",
    "stars": 71,
    "language": "TypeScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/NativeStar/KernelSUGrantToast"
  },
  {
    "name": "VBMetaDisguiser",
    "description": "A Magisk module to disguise the props of vbmeta / 一个用于伪装 VBMeta 属性的 Magisk 模块",
    "stars": 104,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/Astoritin/VBMetaDisguiser"
  },
  {
    "name": "SMbootFX",
    "description": "Custom boot and shutdown animations for Samsung Galaxy devices via distinct Magisk modules.",
    "stars": 104,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/John0n1/SMbootFX"
  },
  {
    "name": "PlayIntegrityFork",
    "description": "Fix Play Integrity verdicts, allowing custom fields and props",
    "stars": 4809,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/osm0sis/PlayIntegrityFork"
  },
  {
    "name": "Komodo-Build-Prop",
    "description": "Magisk and KernelSU module that spoofs your Android device as Google Pixel 9 Pro XL.",
    "stars": 41,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Elcapitanoe/Komodo-Build-Prop"
  },
  {
    "name": "play-integrity-checker-app",
    "description": "Get info about your Device Integrity through the Play Intergrity API",
    "stars": 895,
    "language": "Java",
    "category": "Other",
    "url": "https://github.com/1nikolas/play-integrity-checker-app"
  },
  {
    "name": "playIntegrityFixDetector",
    "description": "playIntegrityFixDetector is a native app designed to detect modifications, bypasses, or \"fixes\" applied to the Google Play Integrity API.",
    "stars": 93,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/IR0NBYTE/playIntegrityFixDetector"
  },
  {
    "name": "Android-Native-Root-Detector",
    "description": "A tool to detect root on android",
    "stars": 1452,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/reveny/Android-Native-Root-Detector"
  },
  {
    "name": "AshLooper",
    "description": "A module designed to prevent boot loops caused by problematic modules installed via KernelSU or Magisk on Android devices.",
    "stars": 232,
    "language": "JavaScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/RipperHybrid/AshLooper"
  },
  {
    "name": "TelephonySpoofer",
    "description": "An all-in-one Lsposed module to spoof all things networking (including eSIM compatibility)!",
    "stars": 54,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/brianwalczak/TelephonySpoofer"
  },
  {
    "name": "MACsposed",
    "description": "MACsposed - Add support for MAC Address spoofing to Android 12 through 17!",
    "stars": 162,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/DavidBerdik/MACsposed"
  },
  {
    "name": "device_faker",
    "description": "自定义配置Zygisk机型伪装",
    "stars": 968,
    "language": "Rust",
    "category": "Other",
    "url": "https://github.com/Seyud/device_faker"
  },
  {
    "name": "deviceidchanger",
    "description": "A simple WebUI Module to change SSAID/DeviceID on Rooted Android Devices with Apatch, KSU (And its forks), or Magisk.",
    "stars": 295,
    "language": "HTML",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/sidex15/deviceidchanger"
  },
  {
    "name": "androoster",
    "description": "Source code for Androoster (Tweaking Toolbox)",
    "stars": 163,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/cioccarellia/androoster"
  },
  {
    "name": "MagicNet",
    "description": "Rooted Android networking and traffic routing with sing-box, per-app rules, DNS and Tailscale. Supports Magisk, KernelSU and APatch.",
    "stars": 253,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/LIghtJUNction/MagicNet"
  },
  {
    "name": "DriFiCrack",
    "description": "Brute Force Tool to Crack Wi-Fi Passwords (Android Rooted Only)",
    "stars": 224,
    "language": "JavaScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ZeltNamizake/DriFiCrack"
  },
  {
    "name": "JustTrustMePro",
    "description": "An xposed module that disables SSL certificate checking for the purposes of auditing an app with cert pinning, but better",
    "stars": 195,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/hang666/JustTrustMePro"
  },
  {
    "name": "box_for_magisk",
    "description": "Transparent Proxy for Android(root) ",
    "stars": 2550,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/taamarin/box_for_magisk"
  },
  {
    "name": "box4magisk",
    "description": "Use sing-box, clash, v2ray, xray tunnel proxy on Android devices.",
    "stars": 1924,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/CHIZI-0618/box4magisk"
  },
  {
    "name": "NoVPNDetect",
    "description": "Fork of https://bitbucket.org/yuri-project/novpndetect with additional hooks to bypass vpn detection",
    "stars": 87,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/RuslanUC/NoVPNDetect"
  },
  {
    "name": "personaldnsfilter",
    "description": "See http://www.zenz-solutions.de/personaldnsfilter for details",
    "stars": 974,
    "language": "Java",
    "category": "AI & LLM Tools",
    "url": "https://github.com/IngoZenz/personaldnsfilter"
  },
  {
    "name": "android-gps-setter",
    "description": "A GPS setter based on the Xposed framework",
    "stars": 299,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/jqssun/android-gps-setter"
  },
  {
    "name": "HideMockLocation",
    "description": "Xposed Module to Hide Mock Location Settings",
    "stars": 405,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/auag0/HideMockLocation"
  },
  {
    "name": "iUnlockerGL",
    "description": "iUnlocker GLTool is a Magisk module designed to spoof GPU information, allowing users to modify GPU informations for unlocking graphics in games and testing.",
    "stars": 115,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/i-Taylo/iUnlockerGL"
  },
  {
    "name": "Uperf-Game-Turbo",
    "description": "Userspace performance controller for android",
    "stars": 1634,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/yinwanxi/Uperf-Game-Turbo"
  },
  {
    "name": "AnExplorer",
    "description": "📁 Another Android Explorer ( File Manager ) is an All-in-One Open source file manager. AnExplorer File Manager (File Explorer) is designed for all android devices including Phones, Phablets, Tablets, Chromecast, Wear OS, Android TV and Chromebooks. It's a fully designed with Material guidelines by Google.",
    "stars": 2080,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/1hakr/AnExplorer"
  },
  {
    "name": "selinux_permissive",
    "description": "Magisk Module that switches SELinux to permissive mode",
    "stars": 277,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/evdenis/selinux_permissive"
  },
  {
    "name": "dockerd",
    "description": "Magisk Docker",
    "stars": 129,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/mgksu/dockerd"
  },
  {
    "name": "IAmNotADeveloper",
    "description": "A Xposed module for hiding Android developer-related switches status.",
    "stars": 662,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/xfqwdsj/IAmNotADeveloper"
  },
  {
    "name": "BluetoothHook",
    "description": "BluetoothHook - 向 Android 系统蓝牙扫描结果中注入虚拟 BLE 设备",
    "stars": 61,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/jingyu233/BluetoothHook"
  },
  {
    "name": "chroot-distro",
    "description": "Install Gnu/Linux distributions on Android ",
    "stars": 517,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Magisk-Modules-Alt-Repo/chroot-distro"
  },
  {
    "name": "Shizuku",
    "description": "Using system APIs directly with adb/root privileges from normal apps through a Java process started with app_process.",
    "stars": 37129,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/RikkaApps/Shizuku"
  },
  {
    "name": "Cleaner-Royall",
    "description": "🚀 𝗔 𝗠𝗼𝘀𝘁 𝗔𝗱𝘃𝗮𝗻𝗰𝗲 𝗖𝗹𝗲𝗮𝗻𝗲𝗿 𝗙𝗼𝗿 𝗔𝗻𝗱𝗿𝗼𝗶𝗱 [Root]",
    "stars": 260,
    "language": "HTML",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/AraafRoyall/Cleaner-Royall"
  },
  {
    "name": "OnyxTweaks",
    "description": "Xposed module for Onyx Boox e-Ink devices with Android 12. Tested with Onyx Boox Go Color 7 (1st gen)",
    "stars": 69,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/timschneeb/OnyxTweaks"
  },
  {
    "name": "magisk-samsung-dex-standalone-mode",
    "description": "A Magisk module to systemlessly enable Samsung DeX standalone mode",
    "stars": 80,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/supermarsx/magisk-samsung-dex-standalone-mode"
  },
  {
    "name": "qyz.onedesign",
    "description": "OneDesign: Samsung OneUI",
    "stars": 49,
    "language": null,
    "category": "Other",
    "url": "https://github.com/Xposed-Modules-Repo/qyz.onedesign"
  },
  {
    "name": "HyperIsland",
    "description": "HyperOS  Dynamic  Island Enhancer",
    "stars": 734,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/1812z/HyperIsland"
  },
  {
    "name": "XiaomiHelper",
    "description": "No description or website provided.",
    "stars": 393,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/HowieHChen/XiaomiHelper"
  },
  {
    "name": "Hyper5GSwitch",
    "description": "在移动网络面板中添加 5G 开关，仅适用于支持5G网络并搭载 HyperOS 的设备",
    "stars": 39,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/buffcow/Hyper5GSwitch"
  },
  {
    "name": "fingerprint-cataloge",
    "description": "Модуль для управления пользовательскими иконками и анимациями отпечатка пальца",
    "stars": 39,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/custombeta/fingerprint-cataloge"
  },
  {
    "name": "HyperCeiler",
    "description": "HyperOS enhancement module - Make HyperOS Great Again!",
    "stars": 6001,
    "language": "Java",
    "category": "AI & LLM Tools",
    "url": "https://github.com/ReChronoRain/HyperCeiler"
  },
  {
    "name": "ColorFeatureEnhance",
    "description": "ColorFeatureEnhance",
    "stars": 67,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/Itosang/ColorFeatureEnhance"
  },
  {
    "name": "com.niki914.zafiro",
    "description": "Zafiro AI Agent | 换源小布 · Phone/Browser-Use · Xposed Patching · Shell · SSH · Python · Web Search. Supports Skills & MCP, built with M3E, runs via Shizuku.",
    "stars": 174,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Xposed-Modules-Repo/com.niki914.zafiro"
  },
  {
    "name": "PixelUpdater",
    "description": "Android A/B OTA updater app for rooted Pixels",
    "stars": 242,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/PixelUpdater/PixelUpdater"
  },
  {
    "name": "Pixelify-Next",
    "description": "Magisk /KSU module to enables pixel exclusive features up to android 17",
    "stars": 351,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/BasGame1/Pixelify-Next"
  },
  {
    "name": "PixelXpert",
    "description": "mixed Xposed+Magisk module for customization of Google Pixel rom of Android 12+",
    "stars": 2448,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/siavash79/PixelXpert"
  },
  {
    "name": "DPIS",
    "description": "独立调节应用 DPI 与字体缩放 | Per-app DPI and font scaling",
    "stars": 127,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/Kwensiu/DPIS"
  },
  {
    "name": "punch-hole-download-progress",
    "description": "Xposed module that shows download progress as a ring around the camera cutout.",
    "stars": 295,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/hxreborn/punch-hole-download-progress"
  },
  {
    "name": "io.github.howard20181.notificationiconfix",
    "description": "Notification Icon Fix / 通知图标修复",
    "stars": 80,
    "language": null,
    "category": "Other",
    "url": "https://github.com/Xposed-Modules-Repo/io.github.howard20181.notificationiconfix"
  },
  {
    "name": "qs-boundless-tiles",
    "description": "Xposed module that raises the stock concurrent binding cap for third-party Quick Settings tiles on Android 13+",
    "stars": 38,
    "language": "YAML",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/hxreborn/qs-boundless-tiles"
  },
  {
    "name": "NovaInstaller",
    "description": "Installs the Nova Launcher to ``/system/app/`` on Android. Requires Magisk root!",
    "stars": 57,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Minionguyjpro/NovaInstaller"
  },
  {
    "name": "ActivityManager",
    "description": "Launch any application activity",
    "stars": 1465,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/sdex/ActivityManager"
  },
  {
    "name": "Monetify",
    "description": "Customize third-party apps seamlessly to match your device style.",
    "stars": 47,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/KaeruShi/Monetify"
  },
  {
    "name": "Magisk-Minecraft-Font",
    "description": "A Magisk Module that changes your default font to the Minecraft font",
    "stars": 7,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/DethByte64/Magisk-Minecraft-Font"
  },
  {
    "name": "jetbrains-font-magisk-module",
    "description": "Make your phone prettier with jetbrains mono and magisk",
    "stars": 9,
    "language": "Shell",
    "category": "AI & LLM Tools",
    "url": "https://github.com/Mars-Wave/jetbrains-font-magisk-module"
  },
  {
    "name": "GhostGMS",
    "description": "GhostGMS is a Magisk module designed to disable unnecessary Google Mobile Services (GMS) background processes, reducing active drain to as low as 6-7% while maintaining essential functionality.",
    "stars": 180,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/kaushikieeee/GhostGMS"
  },
  {
    "name": "Fastcharge-next",
    "description": "⚡ Magisk Module to boost charging speed with smart tweaks.",
    "stars": 56,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Dev97633/Fastcharge-next"
  },
  {
    "name": "BatteryHoney",
    "description": "A Magisk module to Optimize Battery Saving without interrupting Performance ",
    "stars": 31,
    "language": "JavaScript",
    "category": "Other",
    "url": "https://github.com/kaminarich/BatteryHoney"
  },
  {
    "name": "RboardThemeManagerV3",
    "description": null,
    "stars": 539,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/DerTyp7214/RboardThemeManagerV3"
  },
  {
    "name": "amznkiller",
    "description": "Xposed module that hides sponsored content and ads in the Amazon Shopping app.",
    "stars": 104,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/hxreborn/amznkiller"
  },
  {
    "name": "XSpoofSignatures",
    "description": "Android Xposed module to spoof package signatures.",
    "stars": 90,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/rushiiMachine/XSpoofSignatures"
  },
  {
    "name": "CorePatch",
    "description": "Disable signature verification For Android",
    "stars": 3720,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/LSPosed/CorePatch"
  },
  {
    "name": "PlayVersionSpoofer",
    "description": "An Xposed module that prevents the Google Play Store from automatically updating itself.",
    "stars": 174,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/byemaxx/PlayVersionSpoofer"
  },
  {
    "name": "Thanox",
    "description": "I am thanos! 😈 👌",
    "stars": 3413,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Tornaco/Thanox"
  },
  {
    "name": "KernelSU",
    "description": "A Kernel based root solution for Android",
    "stars": 22234,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/tiann/KernelSU"
  },
  {
    "name": "net-switch",
    "description": "Magisk Module to isolate any app from Internet access",
    "stars": 367,
    "language": "JavaScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Rem01Gaming/net-switch"
  },
  {
    "name": "Securify",
    "description": "Yet another root checker and Play Integrity app for Android.",
    "stars": 173,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/RabehX/Securify"
  },
  {
    "name": "Highlighters-for-Logseq",
    "description": "More highlight colors in Logseq",
    "stars": 44,
    "language": "JavaScript",
    "category": "Other",
    "url": "https://github.com/DenaroCF/Highlighters-for-Logseq"
  },
  {
    "name": "awesome-piracy",
    "description": "A curated list of awesome warez and piracy links",
    "stars": 26917,
    "language": "HTML",
    "category": "Other",
    "url": "https://github.com/Igglybuff/awesome-piracy"
  },
  {
    "name": "pano-scrobbler",
    "description": "Feature rich scrobbler for Windows, Linux & Android. Supports Last.fm, ListenBrainz, Libre.fm, Teal.fm & Pleroma. With regex edits, charts & Discord Rich Presence.",
    "stars": 2431,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/kawaiiDango/pano-scrobbler"
  },
  {
    "name": "SeekerAndroid",
    "description": "Android client for the Soulseek peer-to-peer network",
    "stars": 778,
    "language": "C#",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/jackBonadies/SeekerAndroid"
  },
  {
    "name": "Sealplus",
    "description": "Seal Plus - Your go-to Android app for downloading videos & audio from YouTube, Instagram, TikTok, and 1000+ platforms! Features stunning Gradient Dark theme, auto-updates, and modern Material Design 3. Powered by yt-dlp. 100% free & open-source!",
    "stars": 1773,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/MaheshTechnicals/Sealplus"
  },
  {
    "name": "linuxdeploy",
    "description": "Install and run GNU/Linux on Android",
    "stars": 5989,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/meefik/linuxdeploy"
  },
  {
    "name": "WSABuilds",
    "description": "Run Windows Subsystem For Android on your Windows 10 and Windows 11 PC using prebuilt binaries with Google Play Store (MindTheGapps) and/or Magisk or KernelSU (root solutions) built in. ",
    "stars": 19394,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/MustardChef/WSABuilds"
  },
  {
    "name": "Pdf_Tools",
    "description": "Privacy-first, offline PDF editor for Android. Merge, split, compress, convert and annotate PDFs — 100% on-device, no internet required.",
    "stars": 754,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Karna14314/Pdf_Tools"
  },
  {
    "name": "Sapio",
    "description": "Android apps that respect you",
    "stars": 263,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/jonathanklee/Sapio"
  },
  {
    "name": "LibChecker",
    "description": "An app to view libraries used in apps in your device.",
    "stars": 7436,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/LibChecker/LibChecker"
  },
  {
    "name": "android_rom_list",
    "description": "List of all Android ROMs",
    "stars": 644,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/musabcel/android_rom_list"
  },
  {
    "name": "Revanced-And-Revanced-Extended-Non-Root",
    "description": "Real-time repository build Morphe, Revanced and Revanced Extended about 10 minutes after patch release",
    "stars": 2907,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/FiorenMas/Revanced-And-Revanced-Extended-Non-Root"
  },
  {
    "name": "android-foss",
    "description": "A list of Free and Open Source Software (FOSS) for Android – saving Freedom and Privacy.",
    "stars": 11941,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/offa/android-foss"
  },
  {
    "name": "windows-application",
    "description": null,
    "stars": 1,
    "language": null,
    "category": "Windows & Productivity",
    "url": "https://github.com/Sampath2417k/windows-application"
  },
  {
    "name": "One-UI-Home-31-Magisk-Module",
    "description": null,
    "stars": 63,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/reiryuki/One-UI-Home-31-Magisk-Module"
  },
  {
    "name": "engineering-blogs",
    "description": "A curated list of engineering blogs",
    "stars": 39142,
    "language": "Ruby",
    "category": "Other",
    "url": "https://github.com/kilimchoi/engineering-blogs"
  },
  {
    "name": "computer-science",
    "description": "🎓 Path to a free self-taught education in Computer Science!",
    "stars": 213705,
    "language": "HTML",
    "category": "Other",
    "url": "https://github.com/ossu/computer-science"
  },
  {
    "name": "free-for-dev",
    "description": "A list of SaaS, PaaS and IaaS offerings that have free tiers of interest to devops and infradev",
    "stars": 145919,
    "language": "HTML",
    "category": "Other",
    "url": "https://github.com/ripienaar/free-for-dev"
  },
  {
    "name": "public-apis",
    "description": "A collective list of free APIs",
    "stars": 505417,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/public-apis/public-apis"
  },
  {
    "name": "developer-roadmap",
    "description": "Interactive roadmaps, guides and other educational content to help developers grow in their careers.",
    "stars": 374084,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/nilbuild/developer-roadmap"
  },
  {
    "name": "open-source-alternatives",
    "description": "List of open-source alternatives to everyday SaaS products.",
    "stars": 9154,
    "language": null,
    "category": "Other",
    "url": "https://github.com/btw-so/open-source-alternatives"
  },
  {
    "name": "github-cheat-sheet",
    "description": "A list of cool features of Git and GitHub.",
    "stars": 61063,
    "language": null,
    "category": "Other",
    "url": "https://github.com/tiimgreen/github-cheat-sheet"
  },
  {
    "name": "awesome-courses",
    "description": ":books: List of awesome university courses for learning Computer Science!",
    "stars": 73744,
    "language": null,
    "category": "Other",
    "url": "https://github.com/prakhar1989/awesome-courses"
  },
  {
    "name": "awesome-scalability",
    "description": "The Patterns of Scalable, Reliable, and Performant Large-Scale Systems",
    "stars": 76603,
    "language": null,
    "category": "Other",
    "url": "https://github.com/binhnguyennus/awesome-scalability"
  },
  {
    "name": "RuView",
    "description": "π RuView turns commodity WiFi signals into real-time spatial intelligence, vital sign monitoring, and presence detection — all without a single pixel of video.",
    "stars": 107728,
    "language": "Rust",
    "category": "Development & Programming",
    "url": "https://github.com/ruvnet/RuView"
  },
  {
    "name": "awesome-interview-questions",
    "description": ":octocat: A curated awesome list of lists of interview questions. Feel free to contribute! :mortar_board: ",
    "stars": 86076,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/DopplerHQ/awesome-interview-questions"
  },
  {
    "name": "Awesome-Hacking",
    "description": "A collection of various awesome lists for hackers, pentesters and security researchers",
    "stars": 128593,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Hack-with-Github/Awesome-Hacking"
  },
  {
    "name": "the-book-of-secret-knowledge",
    "description": "A collection of inspiring lists, manuals, cheatsheets, blogs, hacks, one-liners, cli/web tools and more.",
    "stars": 267032,
    "language": null,
    "category": "Other",
    "url": "https://github.com/trimstray/the-book-of-secret-knowledge"
  },
  {
    "name": "awesome-python",
    "description": "The definitive list that answers \"I want to do X in Python, which tool should I use?\"",
    "stars": 340911,
    "language": "Python",
    "category": "Development & Programming",
    "url": "https://github.com/vinta/awesome-python"
  },
  {
    "name": "awesome",
    "description": "😎 Awesome lists about all kinds of interesting topics [NOTE: Pull requests are temporarily disabled until I have a chance to catch up with the existing ones]",
    "stars": 554816,
    "language": null,
    "category": "Other",
    "url": "https://github.com/sindresorhus/awesome"
  },
  {
    "name": "CloakBrowser",
    "description": "Stealth Chromium that passes every bot detection test. Drop-in Playwright replacement with source-level fingerprint patches. 50+ tests passed.",
    "stars": 36135,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/CloakHQ/CloakBrowser"
  },
  {
    "name": "turbovec",
    "description": "A vector index built on TurboQuant, written in Rust with Python bindings",
    "stars": 17602,
    "language": "Rust",
    "category": "AI & LLM Tools",
    "url": "https://github.com/RyanCodrai/turbovec"
  },
  {
    "name": "virtual-graph-pro",
    "description": null,
    "stars": 1,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/Sampath2417k/virtual-graph-pro"
  },
  {
    "name": "auto-router",
    "description": "Open-source LLM routing you can self-host.",
    "stars": 2,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/OpenSayad/auto-router"
  },
  {
    "name": "awesome-ai",
    "description": "A curated list of awesome AI tools, frameworks, api, software and resources.",
    "stars": 613,
    "language": null,
    "category": "AI & LLM Tools",
    "url": "https://github.com/openbestof/awesome-ai"
  },
  {
    "name": "no-cost-ai",
    "description": "80+ free AI services for chat, image, video, voice & APIs (may sometimes include access to lead gen ai models for free)",
    "stars": 2493,
    "language": null,
    "category": "AI & LLM Tools",
    "url": "https://github.com/zebbern/no-cost-ai"
  },
  {
    "name": "n8n-whatsapp-telegram",
    "description": "n8n with railway that forwardes messagea from whatapp to telegram",
    "stars": 1,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Sampath2417k/n8n-whatsapp-telegram"
  },
  {
    "name": "Scrcpy-GUI",
    "description": "An unofficial beginner-friendly user interface for the Scrcpy Project",
    "stars": 514,
    "language": "Dart",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/GeorgeEnglezos/Scrcpy-GUI"
  },
  {
    "name": "android-desktop-mode",
    "description": "A shell script to run android desktop mode on PC",
    "stars": 2,
    "language": "Batchfile",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/fox0001/android-desktop-mode"
  },
  {
    "name": "Win10BloatRemover",
    "description": "Configurable CLI tool to easily and aggressively debloat and tweak Windows 10 by removing preinstalled UWP apps, services and more. Originally based on the W10 de-botnet guide made by @adolfintel.",
    "stars": 401,
    "language": "C#",
    "category": "Windows & Productivity",
    "url": "https://github.com/Fs00/Win10BloatRemover"
  },
  {
    "name": "DebloaterTool",
    "description": "Optimize Windows by removing bloatware and disabling unwanted services. ⚙️✨",
    "stars": 11,
    "language": "C#",
    "category": "Windows & Productivity",
    "url": "https://github.com/megsystem/DebloaterTool"
  },
  {
    "name": "Win11-Debloat-And-Privacy",
    "description": "My easy 2-click solution to Windows' bloatware, resource hogging, and telemetry. Works best with Windows 11 Enterprise, pretty good with Pro, and OK with Home.",
    "stars": 50,
    "language": "PowerShell",
    "category": "Windows & Productivity",
    "url": "https://github.com/bRootForceSec/Win11-Debloat-And-Privacy"
  },
  {
    "name": "InstallerX-Revived",
    "description": "More Expressive InstallerX !",
    "stars": 8086,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/wxxsfxyzm/InstallerX-Revived"
  },
  {
    "name": "BezierClock",
    "description": "Simple Android Live Wallpaper based on http://jackf.net/bezier-clock/ Bezier animation",
    "stars": 9,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/0legg/BezierClock"
  },
  {
    "name": "scrcpy-gui",
    "description": "A modern, high-performance GUI for the scrcpy",
    "stars": 1527,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/kil0bit-kb/scrcpy-gui"
  },
  {
    "name": "open-webui",
    "description": "User-friendly AI Interface (Supports Ollama, OpenAI API, ...)",
    "stars": 161456,
    "language": "Svelte",
    "category": "AI & LLM Tools",
    "url": "https://github.com/open-webui/open-webui"
  },
  {
    "name": "githubster",
    "description": "Track your GitHub followers, unfollowers, and following relationships",
    "stars": 22,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/madeburo/githubster"
  },
  {
    "name": "mcptools",
    "description": "A command-line interface for interacting with MCP (Model Context Protocol) servers using both stdio and HTTP transport.",
    "stars": 1639,
    "language": "Go",
    "category": "AI & LLM Tools",
    "url": "https://github.com/f/mcptools"
  },
  {
    "name": "agentlytics",
    "description": "Comprehensive analytics dashboard for AI coding agents — Cursor, Windsurf, Claude Code, VS Code Copilot, Zed, Antigravity, OpenCode, Command Code",
    "stars": 601,
    "language": "JavaScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/f/agentlytics"
  },
  {
    "name": "netron",
    "description": "Visualizer for neural network, deep learning and machine learning models",
    "stars": 33803,
    "language": "JavaScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/lutzroeder/netron"
  },
  {
    "name": "opencode",
    "description": "The open source coding agent.",
    "stars": 234262,
    "language": "Rust",
    "category": "Other",
    "url": "https://github.com/anomalyco/opencode"
  },
  {
    "name": "design.md",
    "description": "A format specification for describing a visual identity to coding agents. DESIGN.md gives agents a persistent, structured understanding of a design system.",
    "stars": 30087,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/google-labs-code/design.md"
  },
  {
    "name": "hermes-agent",
    "description": "The agent that grows with you",
    "stars": 1,
    "language": null,
    "category": "Other",
    "url": "https://github.com/Sampath2417k/hermes-agent"
  },
  {
    "name": "hermes-agent",
    "description": "The agent that grows with you",
    "stars": 274285,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/NousResearch/hermes-agent"
  },
  {
    "name": "scrcpy",
    "description": "Display and control your Android device",
    "stars": 158509,
    "language": "C",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Genymobile/scrcpy"
  },
  {
    "name": "neohtop",
    "description": "💪🏻 Blazing-fast system monitoring for your desktop (built with Rust, Tauri & Svelte)",
    "stars": 9645,
    "language": "Svelte",
    "category": "Windows & Productivity",
    "url": "https://github.com/Abdenasser/neohtop"
  },
  {
    "name": "Sunshine",
    "description": "Self-hosted game stream host for Moonlight.",
    "stars": 45081,
    "language": "C++",
    "category": "Windows & Productivity",
    "url": "https://github.com/SunshineStream/Sunshine"
  },
  {
    "name": "moonlight-qt",
    "description": "GameStream client for PCs (Windows, Mac, Linux, and Steam Link)",
    "stars": 20317,
    "language": "C++",
    "category": "Windows & Productivity",
    "url": "https://github.com/moonlight-stream/moonlight-qt"
  },
  {
    "name": "STranslate",
    "description": "A ready-to-go translation ocr tool developed with WPF/WPF 开发的一款即用即走的翻译、OCR工具",
    "stars": 8960,
    "language": "C#",
    "category": "Other",
    "url": "https://github.com/STranslate/STranslate"
  },
  {
    "name": "oculante",
    "description": "A fast and simple image viewer / editor for many operating systems",
    "stars": 1788,
    "language": "Rust",
    "category": "Windows & Productivity",
    "url": "https://github.com/woelper/oculante"
  },
  {
    "name": "yasb-themes",
    "description": "🎨 Theme repository for YASB.",
    "stars": 473,
    "language": "CSS",
    "category": "Windows & Productivity",
    "url": "https://github.com/amnweb/yasb-themes"
  },
  {
    "name": "yasb",
    "description": "A highly configurable Windows status bar written in Python. ",
    "stars": 5950,
    "language": "Python",
    "category": "Windows & Productivity",
    "url": "https://github.com/amnweb/yasb"
  },
  {
    "name": "yt-dlp",
    "description": "A feature-rich command-line audio/video downloader",
    "stars": 216553,
    "language": "Python",
    "category": "Development & Programming",
    "url": "https://github.com/yt-dlp/yt-dlp"
  },
  {
    "name": "Scoop",
    "description": "A command-line installer for Windows.",
    "stars": 24909,
    "language": "PowerShell",
    "category": "Windows & Productivity",
    "url": "https://github.com/ScoopInstaller/Scoop"
  },
  {
    "name": "games",
    "description": "Archived — A list of games, add-ons, maps, etc. hosted on GitHub. Any genre. Any platform. Any engine.",
    "stars": 25035,
    "language": null,
    "category": "Other",
    "url": "https://github.com/leereilly/games"
  },
  {
    "name": "UN1CA",
    "description": "Work-in-progress custom firmware for Samsung Galaxy devices.",
    "stars": 1099,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/salvogiangri/UN1CA"
  },
  {
    "name": "ResumeAI",
    "description": "Generate a polished, professional resume in just a few clicks with this AI-powered resume builder.",
    "stars": 147,
    "language": "TypeScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/Mahmud0808/ResumeAI"
  },
  {
    "name": "haven",
    "description": "Haven is for people who need a way to protect their personal spaces and possessions without compromising their own privacy, through an Android app and on-device sensors",
    "stars": 6838,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/guardianproject/haven"
  },
  {
    "name": "coloured-material-button-sample",
    "description": "Sample app showing how to use styles to colour buttons using AppCompat",
    "stars": 6,
    "language": "Java",
    "category": "Other",
    "url": "https://github.com/intrications/coloured-material-button-sample"
  },
  {
    "name": "PixelPlayer",
    "description": "privacy-first Android music player built with Material 3 Expressive. Play offline, sync lyrics, fine-tune with equalizer presets, and cast to your devices.",
    "stars": 7137,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/PixelPlayerHQ/PixelPlayer"
  },
  {
    "name": "IdeaPad-S540-Hackintosh",
    "description": "OpenCore EFI files for IdeaPad S540 Hackintosh.",
    "stars": 3,
    "language": "ASL",
    "category": "Other",
    "url": "https://github.com/ayush5harma/IdeaPad-S540-Hackintosh"
  },
  {
    "name": "QS-Background-Heder-images",
    "description": "This repository  contains assets of  images and jif for heder images in QS panel , heder images in qs panel is a custimazation feature in custom romes , by which we can add any images and jif to our quick settings panel. ",
    "stars": 1,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Sampath2417k/QS-Background-Heder-images"
  },
  {
    "name": "copilot-sdk",
    "description": "Multi-platform SDK for integrating GitHub Copilot Agent into apps and services",
    "stars": 1,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/AmirulAndalib/copilot-sdk"
  },
  {
    "name": "COPG",
    "description": "Advanced per-app device / CPU / GPU spoofer for rooted Android — device profiles, per-app CPU models, prop & Android-ID spoofing, all driven by a full on-device WebUI. Zygisk module for KernelSU / Magisk / APatch.",
    "stars": 454,
    "language": "JavaScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/AlirezaParsi/COPG"
  },
  {
    "name": "Sampath2417k",
    "description": "Config files for my GitHub profile.",
    "stars": 1,
    "language": null,
    "category": "Other",
    "url": "https://github.com/Sampath2417k/Sampath2417k"
  },
  {
    "name": "OpenClaude-Portable",
    "description": "Run Claude Code from a USB drive on any PC — no installation required.",
    "stars": 1,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Sampath2417k/OpenClaude-Portable"
  },
  {
    "name": "Telegram-bot",
    "description": null,
    "stars": 1,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/Sampath2417k/Telegram-bot"
  },
  {
    "name": "register",
    "description": "Grab your own sweet-looking '.is-a.dev' subdomain.",
    "stars": 1,
    "language": "JavaScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/Sampath2417k/register"
  },
  {
    "name": "register",
    "description": "Grab your own sweet-looking '.is-a.dev' subdomain.",
    "stars": 12171,
    "language": "JavaScript",
    "category": "AI & LLM Tools",
    "url": "https://github.com/is-a-dev/register"
  },
  {
    "name": "sampath2417k.github.io",
    "description": null,
    "stars": 1,
    "language": "HTML",
    "category": "Other",
    "url": "https://github.com/Sampath2417k/sampath2417k.github.io"
  },
  {
    "name": "yurikey",
    "description": "A systemless module to get strong integrity easily",
    "stars": 2011,
    "language": "JavaScript",
    "category": "Other",
    "url": "https://github.com/Yurii0307/yurikey"
  },
  {
    "name": "ksu_toolkit",
    "description": "for testing and debug purposes",
    "stars": 13,
    "language": "JavaScript",
    "category": "Other",
    "url": "https://github.com/rifsxd/ksu_toolkit"
  },
  {
    "name": "trick-box",
    "description": "This is where I am collecting options for building a \"palm top\" computer to carry for writing and hacking instead of doom scrolling.",
    "stars": 3,
    "language": null,
    "category": "Other",
    "url": "https://github.com/moore/trick-box"
  },
  {
    "name": "ZygiskNext",
    "description": "Standalone implementation of Zygisk",
    "stars": 11569,
    "language": "C",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Dr-TSNG/ZygiskNext"
  },
  {
    "name": "Integrity-Box",
    "description": "A toolkit for managing Play Integrity & System Environment",
    "stars": 2966,
    "language": "HTML",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/MeowDump/Integrity-Box"
  },
  {
    "name": "ReZygisk",
    "description": "Transparent implementation of Zygisk.",
    "stars": 4246,
    "language": "C",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/PerformanC/ReZygisk"
  },
  {
    "name": "TEESimulator",
    "description": "Software simulation for Android hardware-backed key pairs with key attestation",
    "stars": 2912,
    "language": "C++",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/JingMatrix/TEESimulator"
  },
  {
    "name": "TrickyStore",
    "description": null,
    "stars": 6562,
    "language": null,
    "category": "Other",
    "url": "https://github.com/5ec1cff/TrickyStore"
  },
  {
    "name": "susfs4ksu-module",
    "description": "An addon root hiding service for KernelSU",
    "stars": 2866,
    "language": "HTML",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/sidex15/susfs4ksu-module"
  },
  {
    "name": "GKI_KernelSU_SUSFS",
    "description": "GKI2 5.10+ Kernels built with KernelSU & SUSFS",
    "stars": 1834,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/WildKernels/GKI_KernelSU_SUSFS"
  },
  {
    "name": "sdm845-419",
    "description": "Linux Kernel 4.19 for Xiaomi SM8250 | SDM845 - Poco F1 (Beryllium)",
    "stars": 5,
    "language": "C",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/diphons/sdm845-419"
  },
  {
    "name": "blokada",
    "description": "The official repo for Blokada apps.",
    "stars": 3272,
    "language": "Dart",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/blokadaorg/blokada"
  },
  {
    "name": "blockads-android",
    "description": "Block ads system-wide on Android using local VPN-based DNS filtering. No root needed. No data collection.",
    "stars": 3080,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/pass-with-high-score/blockads-android"
  },
  {
    "name": "mFSTRIM",
    "description": "A real, non-root fstrim utility for Android",
    "stars": 55,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/tytydraco/mFSTRIM"
  },
  {
    "name": "Scene7_ExtremeGT",
    "description": null,
    "stars": 15,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/AmirulAndalib/Scene7_ExtremeGT"
  },
  {
    "name": "scene",
    "description": "Android Single Activity Framework compatible with Fragment.",
    "stars": 2569,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/bytedance/scene"
  },
  {
    "name": "Unlimited-Photos-Storage",
    "description": "[DISCONTINUED] This feature is now merged with IntegrityBox",
    "stars": 63,
    "language": "C++",
    "category": "Other",
    "url": "https://github.com/MeowDump/Unlimited-Photos-Storage"
  },
  {
    "name": "PlayIntegrityFix",
    "description": "Fix Play Integrity verdicts.",
    "stars": 4344,
    "language": "C++",
    "category": "Other",
    "url": "https://github.com/KOWX712/PlayIntegrityFix"
  },
  {
    "name": "KsuWebUIStandalone",
    "description": null,
    "stars": 798,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/5ec1cff/KsuWebUIStandalone"
  },
  {
    "name": "PixelFeatureDrops",
    "description": "Magisk Module for Pixel Feature Drops that adds the system files for the same and spoof using the latest device fingerprint from Google Pixel .",
    "stars": 349,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ayush5harma/PixelFeatureDrops"
  },
  {
    "name": "open-claude-code-termux",
    "description": "An automated 1-click installer to run the open-source Claude Code leak natively on Android (Termux) and Windows using 100% free OpenRouter AI models.",
    "stars": 144,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/techjarves/open-claude-code-termux"
  },
  {
    "name": "LibreraReader",
    "description": "Book Reader for Android",
    "stars": 5168,
    "language": "C",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/foobnix/LibreraReader"
  },
  {
    "name": "Game-Hub",
    "description": "A simple launcher with material 3 expressive ui for all your games.",
    "stars": 164,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/FeDeveloper95/Game-Hub"
  },
  {
    "name": "Morphe-AutoBuilds",
    "description": "Config-driven CI pipeline that automates Android app builds daily. Educational purposes.",
    "stars": 1267,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/RookieEnough/Morphe-AutoBuilds"
  },
  {
    "name": "intent-intercept",
    "description": "Intent Intercept Android app",
    "stars": 399,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/intrications/intent-intercept"
  },
  {
    "name": "WDAnimationcxair",
    "description": "Boot and Shut animation switcher Magisk Module for any supported android device",
    "stars": 44,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Magisk-Modules-Repo/WDAnimationcxair"
  },
  {
    "name": "Cuts-2-Bootanimation-for-Magisk",
    "description": "Systemless Cuts 2 Bootanimation for any device running Android 5.1 or later.",
    "stars": 14,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/dhruvkrishnavaid/Cuts-2-Bootanimation-for-Magisk"
  },
  {
    "name": "liveboot",
    "description": "Sources for the LiveBoot app for rooted Android devices",
    "stars": 300,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Chainfire/liveboot"
  },
  {
    "name": "livebootmodule",
    "description": "A Magisk, KernelSU and APatch module that enables unix-style (verbose) boot animation for Android devices",
    "stars": 476,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/symbuzzer/livebootmodule"
  },
  {
    "name": "video-to-bootanimation",
    "description": "A Magisk Module Which Can Set Videos as Android Device BootAnimation",
    "stars": 137,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Magisk-Modules-Alt-Repo/video-to-bootanimation"
  },
  {
    "name": "Pixel-Launcher-Extended",
    "description": "Pixel Launcher Extended is a Magisk module by TeamFiles with many cool features.",
    "stars": 1011,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/saitamasahil/Pixel-Launcher-Extended"
  },
  {
    "name": "thunderbird-android",
    "description": "Thunderbird for Android – Open Source Email App for Android (fka K-9 Mail)",
    "stars": 14418,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/thunderbird/thunderbird-android"
  },
  {
    "name": "GPhotosUnlimited",
    "description": "Unlimited Google Photos Magisk Module works with Zygisk",
    "stars": 504,
    "language": "C++",
    "category": "Other",
    "url": "https://github.com/Rev4N1/GPhotosUnlimited"
  },
  {
    "name": "PlayIntegrityFix-NEXT",
    "description": "PIF Fork. This module provides experimental implementations to ensure valid attestation under the new PlayIntegrity rules.",
    "stars": 665,
    "language": "C++",
    "category": "Other",
    "url": "https://github.com/EricInacio01/PlayIntegrityFix-NEXT"
  },
  {
    "name": "GeneratePIF",
    "description": "GeneratePIF - Generate Custom pif.json from build.prop and vendor-build.prop and bypass Google Play Integrity Check",
    "stars": 58,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/x1337cn/GeneratePIF"
  },
  {
    "name": "cs-repos",
    "description": "Cloudstream plugin repositories",
    "stars": 570,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/recloudstream/cs-repos"
  },
  {
    "name": "revenge-manager",
    "description": "🤖 Application to use Revenge on Android",
    "stars": 766,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/revenge-mod/revenge-manager"
  },
  {
    "name": "URLCheck",
    "description": "Android app by TrianguloY: URLCheck",
    "stars": 2195,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/TrianguloY/URLCheck"
  },
  {
    "name": "uni-apks",
    "description": "📦 Pre-built APKs from various patch sources",
    "stars": 692,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/krvstek/uni-apks"
  },
  {
    "name": "orbot-android",
    "description": "The Github home of Orbot: Tor on Android (Also available on gitlab!)",
    "stars": 3795,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/guardianproject/orbot-android"
  },
  {
    "name": "logseq",
    "description": "A privacy-first, open-source platform for knowledge management and collaboration. Download link:  http://github.com/logseq/logseq/releases. roadmap: https://logseq.io/p/NX4mc_ggEV",
    "stars": 45940,
    "language": "Clojure",
    "category": "Other",
    "url": "https://github.com/logseq/logseq"
  },
  {
    "name": "Lemuroid",
    "description": "All in one emulator on Android!",
    "stars": 4617,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Swordfish90/Lemuroid"
  },
  {
    "name": "essentials",
    "description": "Essential tools and mods for Android nerds",
    "stars": 4281,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/sameerasw/essentials"
  },
  {
    "name": "android_vendor_OOS",
    "description": "Collection of applications oneplus port for prebuilt apk",
    "stars": 17,
    "language": "Makefile",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/officialputuid/android_vendor_OOS"
  },
  {
    "name": "Launcher3",
    "description": "The Launcher3 fork known as \"Rootless Pixel Launcher\"",
    "stars": 3906,
    "language": "Java",
    "category": "Windows & Productivity",
    "url": "https://github.com/amirzaidi/Launcher3"
  },
  {
    "name": "PixelLauncherEnhanced",
    "description": "An Xposed module to unleash the full potential of your launcher!",
    "stars": 665,
    "language": "Kotlin",
    "category": "Windows & Productivity",
    "url": "https://github.com/Mahmud0808/PixelLauncherEnhanced"
  },
  {
    "name": "com.hhvvg.launcher3customizer",
    "description": "Utilities for Launcher3 customization",
    "stars": 10,
    "language": null,
    "category": "Windows & Productivity",
    "url": "https://github.com/Xposed-Modules-Repo/com.hhvvg.launcher3customizer"
  },
  {
    "name": "OneUIAppsPort",
    "description": "Apps Port from OneUI for all compatible ROMs",
    "stars": 173,
    "language": "Smali",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/AyraHikari/OneUIAppsPort"
  },
  {
    "name": "coloros_port",
    "description": "OxygenOS/ColorOS 14-16 and RealmeUI porting project, with OnePlus 9 Pro patches",
    "stars": 2,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/tqmane/coloros_port"
  },
  {
    "name": "HyperOS_Ports",
    "description": "A repository where I publish my upcoming HyperOS Ports for  RedmiNote10Pro",
    "stars": 6,
    "language": null,
    "category": "Other",
    "url": "https://github.com/saadbinyousaf1/HyperOS_Ports"
  },
  {
    "name": "DeviceSpoofLab-Hooks",
    "description": "LSPosed module for Android device spoofing. Spoofs device fingerprints and identifiers.",
    "stars": 147,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/yubunus/DeviceSpoofLab-Hooks"
  },
  {
    "name": "DeviceSpoofLab-Magisk",
    "description": "Magisk module for spoofing Android device properties on rooted devices.",
    "stars": 161,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/yubunus/DeviceSpoofLab-Magisk"
  },
  {
    "name": "KernelSU-Next",
    "description": "An advanced Kernel based root solution for Android",
    "stars": 5253,
    "language": "C",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/KernelSU-Next/KernelSU-Next"
  },
  {
    "name": "Daijishou",
    "description": "Daijishō is a retro launcher that manages your retro games libraries. This repo is for assets and served as a main page.",
    "stars": 2028,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/TapiocaFox/Daijishou"
  },
  {
    "name": "netflix",
    "description": "An Android application for streaming movies (*free)",
    "stars": 56,
    "language": "Dart",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/qolbudr/netflix"
  },
  {
    "name": "wifi_extender",
    "description": "This Magisk Module Enables WiFi and Hotspot in Xiaomi/Redmi Phones at same time.",
    "stars": 11,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/gursewak10/wifi_extender"
  },
  {
    "name": "cloudstream",
    "description": "Android app for streaming and downloading media.",
    "stars": 11663,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/recloudstream/cloudstream"
  },
  {
    "name": "revanced-manager",
    "description": "💊 Application to use ReVanced on Android ",
    "stars": 30492,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ReVanced/revanced-manager"
  },
  {
    "name": "WeatherGlanceWidget",
    "description": "Demo application that uses jetpack glance to present weather info. #glance #jetpackGlance",
    "stars": 40,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/PiotrPrus/WeatherGlanceWidget"
  },
  {
    "name": "airsync-android",
    "description": "Android app for AirSync  - Bring the forbidden mac continuity to Android",
    "stars": 303,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/sameerasw/airsync-android"
  },
  {
    "name": "Apktool",
    "description": "A tool for reverse engineering Android apk files",
    "stars": 27649,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/iBotPeaches/Apktool"
  },
  {
    "name": "busybox",
    "description": "BusyBox for Android",
    "stars": 1750,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/meefik/busybox"
  },
  {
    "name": "SmartPack-Kernel-Manager",
    "description": "Source code of SmartPack-Kernel Manager, the Ultimate Tool to Manage your Kernel",
    "stars": 777,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/SmartPack/SmartPack-Kernel-Manager"
  },
  {
    "name": "Smart-Pack-Kernel-Manager-Systemless",
    "description": "Installs Smart Pack Kernel Manager https://github.com/SmartPack/SmartPack-Kernel-Manager as a systemless app.",
    "stars": 13,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/g7755726/Smart-Pack-Kernel-Manager-Systemless"
  },
  {
    "name": "chromium",
    "description": "The official GitHub mirror of the Chromium source",
    "stars": 25602,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/chromium/chromium"
  },
  {
    "name": "SCR-Screen-Recorder",
    "description": null,
    "stars": 7,
    "language": "Java",
    "category": "Other",
    "url": "https://github.com/Ankcy/SCR-Screen-Recorder"
  },
  {
    "name": "ScreenCam",
    "description": "Screen Cam is a free and simple screen recorder for Android",
    "stars": 14,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Aditya-gupta99/ScreenCam"
  },
  {
    "name": "ScreenCam",
    "description": "A simple android app that captures video of the phone's screen (ie. screencast app) and records the external audio.",
    "stars": 30,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/DevipriyaSarkar/ScreenCam"
  },
  {
    "name": "YASNAC",
    "description": "Yet Another SafetyNet Attestation Checker",
    "stars": 643,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/RikkaW/YASNAC"
  },
  {
    "name": "ADBKeyBoard",
    "description": "Android Virtual Keyboard Input via ADB (Useful for Test Automation)",
    "stars": 2017,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/senzhk/ADBKeyBoard"
  },
  {
    "name": "DexKit",
    "description": "An easy-to-use, high-performance dex deobfuscation library.",
    "stars": 1119,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/LuckyPray/DexKit"
  },
  {
    "name": "HookTool",
    "description": "简易的 Hook 工具，旨在降低 Hook 编写复杂度",
    "stars": 84,
    "language": "Java",
    "category": "Other",
    "url": "https://github.com/HChenX/HookTool"
  },
  {
    "name": "LSPosed",
    "description": "LSPosed Framework",
    "stars": 26104,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/LSPosed/LSPosed"
  },
  {
    "name": "Google-Shortcuts-Launcher",
    "description": "Easily access essential Google apps features directly from your launcher app drawer.",
    "stars": 744,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/WSTxda/Google-Shortcuts-Launcher"
  },
  {
    "name": "ActivityLauncher",
    "description": "Activity launcher creates shortcuts for any installed app and hidden activities to launch them with ease",
    "stars": 2177,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ActivityLauncher/ActivityLauncher"
  },
  {
    "name": "Miui-Gallery-Magisk-Module",
    "description": null,
    "stars": 105,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/reiryuki/Miui-Gallery-Magisk-Module"
  },
  {
    "name": "plexify",
    "description": "A command line tool to rename and move tv shows to Plex folder structure.",
    "stars": 5,
    "language": "JavaScript",
    "category": "Other",
    "url": "https://github.com/rueckstiess/plexify"
  },
  {
    "name": "Seal",
    "description": "🦭 Video/Audio Downloader for Android, based on yt-dlp",
    "stars": 31742,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/JunkFood02/Seal"
  },
  {
    "name": "AdAway",
    "description": "AdAway is a free and open source ad blocker for Android. ",
    "stars": 9758,
    "language": "C",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/AdAway/AdAway"
  },
  {
    "name": "Magisk-OneUI",
    "description": "OneUI themed Magisk version",
    "stars": 16,
    "language": "C++",
    "category": "Other",
    "url": "https://github.com/Yanndroid/Magisk-OneUI"
  },
  {
    "name": "One-UI-Home-34-Magisk-Module",
    "description": null,
    "stars": 31,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/reiryuki/One-UI-Home-34-Magisk-Module"
  },
  {
    "name": "One-UI-Core-Magisk-Module",
    "description": null,
    "stars": 55,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/reiryuki/One-UI-Core-Magisk-Module"
  },
  {
    "name": "tesseract",
    "description": "Tesseract Open Source OCR Engine (main repository)",
    "stars": 77970,
    "language": "C++",
    "category": "AI & LLM Tools",
    "url": "https://github.com/tesseract-ocr/tesseract"
  },
  {
    "name": "Vector",
    "description": "Modern Xposed Framework",
    "stars": 13634,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/JingMatrix/Vector"
  },
  {
    "name": "circle-to-search",
    "description": "Get Google's Circle to Search feature on your device!",
    "stars": 143,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/fillwithjoy1/circle-to-search"
  },
  {
    "name": "galaxy_a55_customizer",
    "description": "Little Magisk Module to Modify your current OneUI6.1 - For Galaxy A55x",
    "stars": 6,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/kevios12/galaxy_a55_customizer"
  },
  {
    "name": "terminal_systemizer",
    "description": "terminal_systemizer",
    "stars": 468,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/Magisk-Modules-Repo/terminal_systemizer"
  },
  {
    "name": "One-UI-Home-35-Magisk-Module",
    "description": null,
    "stars": 43,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/reiryuki/One-UI-Home-35-Magisk-Module"
  },
  {
    "name": "Iconify",
    "description": "Iconify lets you customize your Android 12+ device easily. Change icons, colors, shapes, and even the notification panel for a personalized look that suits your style.",
    "stars": 3324,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Mahmud0808/Iconify"
  },
  {
    "name": "KnoxPatch",
    "description": "LSPosed module to get Samsung apps/features working again in your rooted Galaxy device.",
    "stars": 1566,
    "language": "Kotlin",
    "category": "AI & LLM Tools",
    "url": "https://github.com/salvogiangri/KnoxPatch"
  },
  {
    "name": "APatch",
    "description": "The patching of Android kernel and Android system",
    "stars": 8376,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/bmax121/APatch"
  },
  {
    "name": "iconify",
    "description": "Universal icon framework. One syntax for FontAwesome, Material Design Icons, DashIcons, Feather Icons, EmojiOne, Noto Emoji and many other open source icon sets (over 200 icon sets and ~300k icons). SVG framework, React, Vue and Svelte components!",
    "stars": 6452,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/iconify/iconify"
  },
  {
    "name": "substratum",
    "description": "An advanced theming manager designed to be used with RRO, OMS and Dynamic Overlays",
    "stars": 530,
    "language": "Java",
    "category": "Other",
    "url": "https://github.com/substratum/substratum"
  },
  {
    "name": "freedium-app",
    "description": "Medium Unlocker (now Freedium App) is an android app designed to access Medium, NYT, Bloomberg, Washington Post, Financial Times, Reuters, The Economist articles without any paywalls. ",
    "stars": 1983,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/inulute/freedium-app"
  },
  {
    "name": "BuiltIn-BusyBox",
    "description": "Systemless Magisk module that installs and symlinks BusyBox with its applets to the Magisk built-in busybox binary",
    "stars": 295,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/Magisk-Modules-Alt-Repo/BuiltIn-BusyBox"
  },
  {
    "name": "ndk-busybox",
    "description": "BusyBox building with command ndk-build",
    "stars": 290,
    "language": "C",
    "category": "Other",
    "url": "https://github.com/topjohnwu/ndk-busybox"
  },
  {
    "name": "Magisk_Manager_Recovery_Tool",
    "description": "A Magisk Manager tool that can be used in Recovery mode base Aroma Installer.",
    "stars": 456,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Pzqqt/Magisk_Manager_Recovery_Tool"
  },
  {
    "name": "HideNavBar",
    "description": null,
    "stars": 523,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/Magisk-Modules-Repo/HideNavBar"
  },
  {
    "name": "CloudflareDNS4Magisk",
    "description": "CloudflareDNS4Magisk",
    "stars": 141,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/Magisk-Modules-Repo/CloudflareDNS4Magisk"
  },
  {
    "name": "APKEditor",
    "description": "Powerful android apk editor - aapt/aapt2 independent",
    "stars": 2490,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/REAndroid/APKEditor"
  },
  {
    "name": "ARSCLib",
    "description": "Android binary resources read/write library",
    "stars": 422,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/REAndroid/ARSCLib"
  },
  {
    "name": "afwall",
    "description": "AFWall+ (Android Firewall +) - iptables based firewall for Android ",
    "stars": 3572,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ukanth/afwall"
  },
  {
    "name": "MagiskHidePropsConf",
    "description": "This tool is now dead...",
    "stars": 2227,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/Magisk-Modules-Repo/MagiskHidePropsConf"
  },
  {
    "name": "naptime",
    "description": "Making REST APIs so easy, you can build them in your sleep!",
    "stars": 140,
    "language": "Scala",
    "category": "Other",
    "url": "https://github.com/coursera/naptime"
  },
  {
    "name": "Rooting-Samsung-Devices",
    "description": "A tutorial on how to Root all Samsung devices with the OEM Unlock option.",
    "stars": 161,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/RobThePCGuy/Rooting-Samsung-Devices"
  },
  {
    "name": "Prism",
    "description": "Prism is an open-source Flutter wallpapers and home screen setups app for Android and iOS, with community uploads, curated collections, and AI wallpaper generation.",
    "stars": 684,
    "language": "Dart",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Hash-Studios/Prism"
  },
  {
    "name": "universal-android-debloater-next-generation",
    "description": "Cross-platform GUI written in Rust using ADB to debloat non-rooted Android devices. Improve your privacy, the security and battery life of your device.",
    "stars": 10822,
    "language": "Rust",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Universal-Debloater-Alliance/universal-android-debloater-next-generation"
  },
  {
    "name": "Canta",
    "description": "Uninstall any Android app without root (with power of Shizuku). Debloat your device as you wish, with Android app or even from your browser!",
    "stars": 8636,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/samolego/Canta"
  },
  {
    "name": "LSPatch",
    "description": "LSPatch: A non-root Xposed framework extending from LSPosed",
    "stars": 9543,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/LSPosed/LSPatch"
  },
  {
    "name": "revanced-gphotos-build",
    "description": "Revanced Gphotos Builds",
    "stars": 623,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/Unofficial-Life/revanced-gphotos-build"
  },
  {
    "name": "appteka-android",
    "description": "💊 Appteka is an alternative store for Android",
    "stars": 1533,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/solkin/appteka-android"
  },
  {
    "name": "CarrierVanityName",
    "description": null,
    "stars": 699,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/nullbytepl/CarrierVanityName"
  },
  {
    "name": "Tweaker",
    "description": null,
    "stars": 1806,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/zacharee/Tweaker"
  },
  {
    "name": "sing-box",
    "description": "The universal proxy platform",
    "stars": 41048,
    "language": "Go",
    "category": "Other",
    "url": "https://github.com/SagerNet/sing-box"
  },
  {
    "name": "Android-Enhancer",
    "description": "Enhances your Android to run smoother and last longer.",
    "stars": 353,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/iamlooper/Android-Enhancer"
  },
  {
    "name": "ThemeEngine",
    "description": "Material Design 3 Theme Engine for Android",
    "stars": 83,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/prathameshmm02/ThemeEngine"
  },
  {
    "name": "KWGT-Widgets",
    "description": "Free KWGT Widget Collection [Unlocked]",
    "stars": 589,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/AumGupta/KWGT-Widgets"
  },
  {
    "name": "Sucrose",
    "description": "Sucrose is a versatile wallpaper engine that brings life to your desktop with a wide range of interactive wallpapers.",
    "stars": 1667,
    "language": "C#",
    "category": "Windows & Productivity",
    "url": "https://github.com/Taiizor/Sucrose"
  },
  {
    "name": "Open-Shell-Menu",
    "description": "Classic Shell Reborn.",
    "stars": 9555,
    "language": "C++",
    "category": "Windows & Productivity",
    "url": "https://github.com/Open-Shell/Open-Shell-Menu"
  },
  {
    "name": "awesome-windows",
    "description": "An awesome & curated list of tools and apps for Windows 10/11.",
    "stars": 3293,
    "language": null,
    "category": "Windows & Productivity",
    "url": "https://github.com/0PandaDEV/awesome-windows"
  },
  {
    "name": "gallery",
    "description": "A gallery that showcases on-device ML/GenAI use cases and allows people to try and use models locally.",
    "stars": 25802,
    "language": "Kotlin",
    "category": "AI & LLM Tools",
    "url": "https://github.com/google-ai-edge/gallery"
  },
  {
    "name": "Fold_Switcher",
    "description": "折叠屏切换器 | Switch between various folding states on foldable devices",
    "stars": 130,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/eiyooooo/Fold_Switcher"
  },
  {
    "name": "mobile-helper-tool",
    "description": "Easily setup a fully-functional Android Emulator and iOS Simulator environment.",
    "stars": 14,
    "language": "TypeScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/nightwatchjs/mobile-helper-tool"
  },
  {
    "name": "awesome-android-root",
    "description": "Discover best root apps, Magisk, KernelSu & LSPosed(xposed) modules & rooting guides",
    "stars": 6913,
    "language": "TypeScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/awesome-android-root/awesome-android-root"
  },
  {
    "name": "SMTShell",
    "description": "Run commands as system (uid 1000) on Samsung devices! Includes API for privileged access!",
    "stars": 253,
    "language": "Java",
    "category": "Other",
    "url": "https://github.com/BLuFeNiX/SMTShell"
  },
  {
    "name": "SBatteryTweaks",
    "description": "A simple app to enable or disable fast charging mode on Samsung device when battery temperature reaches a certain point",
    "stars": 164,
    "language": "Java",
    "category": "AI & LLM Tools",
    "url": "https://github.com/pascua28/SBatteryTweaks"
  },
  {
    "name": "Hostman",
    "description": "A simple Android app that can preview/edit /etc/hosts file in a GUI manner. Shizuku required.",
    "stars": 60,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/LinZong/Hostman"
  },
  {
    "name": "CellReader",
    "description": "Playing around with reading cell stuff on Android",
    "stars": 91,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/zacharee/CellReader"
  },
  {
    "name": "dualapp-mediastore-compatibility",
    "description": "安卓双开/分身 MediaStore 兼容性测试。Tuning of Android MediaStore & File IO compatibility issues between HostProfile App and WorkProfile/DualApp/MultiApp.",
    "stars": 57,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/kaedea/dualapp-mediastore-compatibility"
  },
  {
    "name": "OwnDroid",
    "description": "使用安卓Device owner特权管理你的设备。Use Android Device owner privilege to manage your device.",
    "stars": 1566,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/BinTianqi/OwnDroid"
  },
  {
    "name": "RootActivityLauncher",
    "description": null,
    "stars": 304,
    "language": "Kotlin",
    "category": "Windows & Productivity",
    "url": "https://github.com/zacharee/RootActivityLauncher"
  },
  {
    "name": "Geto",
    "description": "Apply device settings to your apps.",
    "stars": 1431,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/T31n/Geto"
  },
  {
    "name": "AmbientMusicMod",
    "description": "Port of Now Playing from Pixels to other Android devices",
    "stars": 2559,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/KieronQuinn/AmbientMusicMod"
  },
  {
    "name": "FastbootEnhance",
    "description": "A user-friendly Fastboot ToolBox & Payload Dumper for Windows",
    "stars": 1359,
    "language": "C#",
    "category": "Windows & Productivity",
    "url": "https://github.com/libxzr/FastbootEnhance"
  },
  {
    "name": "adb-enhanced",
    "description": "🔪Swiss-army knife for Android testing and development 🔪 ⛺",
    "stars": 1409,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ashishb/adb-enhanced"
  },
  {
    "name": "ru.bluecat.android.xposed.mods.appsettings",
    "description": "App Settings Reborn",
    "stars": 61,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Xposed-Modules-Repo/ru.bluecat.android.xposed.mods.appsettings"
  },
  {
    "name": "Xposed-Disable-FLAG_SECURE",
    "description": "Xposed Module to Disable FLAG_SECURE, enabling screenshots, screen sharing and recording in apps that normally wouldn't allow it.",
    "stars": 830,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/VarunS2002/Xposed-Disable-FLAG_SECURE"
  },
  {
    "name": "XPrivacyLua",
    "description": "Really simple to use privacy manager for Android 6.0 Marshmallow and later",
    "stars": 559,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/M66B/XPrivacyLua"
  },
  {
    "name": "ClassicPowerMenu",
    "description": "Power Menu Replacement for Android",
    "stars": 782,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/KieronQuinn/ClassicPowerMenu"
  },
  {
    "name": "AntiWebView",
    "description": "LSPosed/LSPatch module hooking WebViews and allowing the user to open the link in their browser",
    "stars": 57,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/1fexd/AntiWebView"
  },
  {
    "name": "MiuiHome",
    "description": "[Xposed] Hook For Miui Launcher / 针对 Miui 桌面的自定义扩展",
    "stars": 30,
    "language": "Kotlin",
    "category": "Windows & Productivity",
    "url": "https://github.com/qqlittleice/MiuiHome"
  },
  {
    "name": "com.lt2333.simplicitytools",
    "description": "WooBox For MIUI",
    "stars": 94,
    "language": null,
    "category": "Other",
    "url": "https://github.com/Xposed-Modules-Repo/com.lt2333.simplicitytools"
  },
  {
    "name": "WooBoxForMIUI",
    "description": "一个基于 MIUI13+(Android 12+) 适配的自定义工具 // A system extension Xposed module based on MIUI13+ (Android12+)",
    "stars": 484,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Simplicity-Team/WooBoxForMIUI"
  },
  {
    "name": "AndroidLowLevelDetector",
    "description": "Detect Treble, GSI, Mainline, APEX, system-as-root(SAR), A/B, etc.",
    "stars": 485,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/imknown/AndroidLowLevelDetector"
  },
  {
    "name": "NetGuard",
    "description": "A simple way to block access to the internet per app",
    "stars": 4091,
    "language": "Java",
    "category": "Other",
    "url": "https://github.com/M66B/NetGuard"
  },
  {
    "name": "MiCTS",
    "description": "Trigger Circle to Search on any Android 9–16 device",
    "stars": 1746,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/parallelcc/MiCTS"
  },
  {
    "name": "Bifrost",
    "description": "Cross-platform tool for downloading Samsung mobile device firmware.",
    "stars": 1711,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/zacharee/Bifrost"
  },
  {
    "name": "RootActivityLauncher",
    "description": "Launch all hidden, restricted and unexported activities in Android via Root",
    "stars": 51,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/timschneeb/RootActivityLauncher"
  },
  {
    "name": "wtfpython",
    "description": "What the f*ck Python? 😱",
    "stars": 37172,
    "language": "Python",
    "category": "Development & Programming",
    "url": "https://github.com/satwikkansal/wtfpython"
  },
  {
    "name": "prompts.chat",
    "description": "f.k.a. Awesome ChatGPT Prompts. Share, discover, and collect prompts from the community. Free and open source — self-host for your organization with complete privacy.",
    "stars": 180333,
    "language": "MDX",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/f/prompts.chat"
  },
  {
    "name": "techniques",
    "description": "Techniques for deep learning with satellite & aerial imagery",
    "stars": 10329,
    "language": null,
    "category": "Development & Programming",
    "url": "https://github.com/satellite-image-deep-learning/techniques"
  },
  {
    "name": "fauxpilot",
    "description": "FauxPilot - an open-source alternative to GitHub Copilot server",
    "stars": 14624,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/fauxpilot/fauxpilot"
  },
  {
    "name": "final-semester-project-archive",
    "description": "Final semester project in electrical engineering",
    "stars": 11,
    "language": "C++",
    "category": "Development & Programming",
    "url": "https://github.com/neelabalan/final-semester-project-archive"
  },
  {
    "name": "EE-Resources",
    "description": "A list of resources I've found useful as an electrical engineer.",
    "stars": 101,
    "language": null,
    "category": "Other",
    "url": "https://github.com/dfieschko/EE-Resources"
  },
  {
    "name": "awesome-electronics",
    "description": "A curated list of awesome resources for Electronic Engineers and hobbyists",
    "stars": 8479,
    "language": null,
    "category": "Other",
    "url": "https://github.com/kitspace/awesome-electronics"
  },
  {
    "name": "pandapower",
    "description": "Convenient Power System Modelling and Analysis based on PYPOWER and pandas",
    "stars": 1352,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/e2nIEE/pandapower"
  },
  {
    "name": "pvlib-python",
    "description": "A set of documented functions for simulating the performance of photovoltaic energy systems.",
    "stars": 1758,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/pvlib/pvlib-python"
  },
  {
    "name": "termux-monet",
    "description": "Termux Monet - a (unmaintained) terminal emulator application for Android 8+ OS extendible by variety of packages, with Monet support and experimental features.",
    "stars": 231,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Termux-Monet/termux-monet"
  },
  {
    "name": "aShellYou",
    "description": "A material you designed app for your ADB needs",
    "stars": 2809,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/DP-Hridayan/aShellYou"
  },
  {
    "name": "Inure",
    "description": "An elegant and beautiful premium Android app manager with Root and Shizuku support, a built-in terminal, analytics, virustotal, debloat, stats and various other features with a custom theme engine, developed with purely custom UI design and reproducible build.",
    "stars": 2044,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Hamza417/Inure"
  },
  {
    "name": "MotorolaAppsPorts",
    "description": "Moto Apps Port for all devices",
    "stars": 103,
    "language": "Smali",
    "category": "Other",
    "url": "https://github.com/AyraHikari/MotorolaAppsPorts"
  },
  {
    "name": "Peristyle",
    "description": "Advance wallpaper manager app for Android with cool glassmorphic UI, tags, auto wallpaper, custom effects and multiple folder support and a native live wallpaper picker.",
    "stars": 761,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Hamza417/Peristyle"
  },
  {
    "name": "SDAI-KMP",
    "description": "Stable Diffusion AI client app for Android and iOS",
    "stars": 1315,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ShiftHackZ/SDAI-KMP"
  },
  {
    "name": "ImageCraft-Android",
    "description": "Effortlessly edit images with batch compression, scaling, cropping, rotation, and format conversion. Convert PDFs to images, create PDFs from images, package images, and more. Explore EXIF data, preview material themes, and pick colors from images.",
    "stars": 79,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/YangDai2003/ImageCraft-Android"
  },
  {
    "name": "android12-extensions",
    "description": "Enable and customize hidden features on Android 12.",
    "stars": 444,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/kdrag0n/android12-extensions"
  },
  {
    "name": "HeliBoard",
    "description": "Customizable and privacy-conscious open-source keyboard",
    "stars": 6847,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/HeliBorg/HeliBoard"
  },
  {
    "name": "PodAura",
    "description": "All-in-on podcast app for RSS, media dl & play. MVI arch, Material You style. ⭐️ Star to support!",
    "stars": 1286,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/SkyD666/PodAura"
  },
  {
    "name": "SeriesGuide",
    "description": "Track your favorite TV shows and movies with this Android app",
    "stars": 2170,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/UweTrottmann/SeriesGuide"
  },
  {
    "name": "Muzza",
    "description": "A Material 3 YouTube Music client for Android",
    "stars": 724,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Maloy-Android/Muzza"
  },
  {
    "name": "namida",
    "description": "A Beautiful and Feature-rich Music & Video Player with Youtube Support, Built in Flutter",
    "stars": 7163,
    "language": "Dart",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/namidaco/namida"
  },
  {
    "name": "clipious",
    "description": "Invidious client for android",
    "stars": 1259,
    "language": "Dart",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/lamarios/clipious"
  },
  {
    "name": "LibreTube",
    "description": "An alternative frontend for YouTube, for Android.",
    "stars": 13201,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/libre-tube/LibreTube"
  },
  {
    "name": "mpvKt",
    "description": "A media player for android, based on mpv-android and built with Jetpack Compose.",
    "stars": 1335,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/abdallahmehiz/mpvKt"
  },
  {
    "name": "AndroidIDE",
    "description": "AndroidIDE is an IDE for Android to develop full featured Android apps.",
    "stars": 3573,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/AndroidIDEOfficial/AndroidIDE"
  },
  {
    "name": "Hide-My-Applist",
    "description": "An Xposed module to intercept applist detections",
    "stars": 5766,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Dr-TSNG/Hide-My-Applist"
  },
  {
    "name": "PixelLauncherMods",
    "description": "A root app that enables you to add a number of features to the stock Pixel Launcher, without needing Xposed",
    "stars": 1308,
    "language": "Kotlin",
    "category": "Windows & Productivity",
    "url": "https://github.com/KieronQuinn/PixelLauncherMods"
  },
  {
    "name": "DiscoverKiller",
    "description": "Xposed module to replace the Google Discover page with whatever you like",
    "stars": 435,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/KieronQuinn/DiscoverKiller"
  },
  {
    "name": "Kvaesitso",
    "description": "A search-focused Android launcher",
    "stars": 5529,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/MM2-0/Kvaesitso"
  },
  {
    "name": "NeverTooManyBooks",
    "description": "A book collection app for Android",
    "stars": 181,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/tfonteyn/NeverTooManyBooks"
  },
  {
    "name": "openreads",
    "description": "A mobile books tracker written in Flutter that respects your privacy.",
    "stars": 1727,
    "language": "Dart",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/mateusz-bak/openreads"
  },
  {
    "name": "WaEnhancer",
    "description": "WhatsApp tools for Android",
    "stars": 1989,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Waenhancer-Dev/WaEnhancer"
  },
  {
    "name": "ImageToolbox",
    "description": "🖼️ Image Toolbox is a powerful app for advanced image manipulation. It offers dozens of features, from basic tools like crop and draw to filters, OCR, and a wide range of image processing options",
    "stars": 16137,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/T8RIN/ImageToolbox"
  },
  {
    "name": "nextplayer",
    "description": "An Android native video player",
    "stars": 4938,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/anilbeesetti/nextplayer"
  },
  {
    "name": "keyguard-app",
    "description": "Autofill passwords, sign in with passkeys, authenticate over SSH, and sign Git commits. Works with Bitwarden and KeePass. ",
    "stars": 3800,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/AChep/keyguard-app"
  },
  {
    "name": "ReFra",
    "description": "Media Gallery app for Android made with Jetpack Compose",
    "stars": 3136,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/IacobIonut01/ReFra"
  },
  {
    "name": "ReadYou",
    "description": "An Android RSS reader presented in Material You style.",
    "stars": 7796,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ReadYouApp/ReadYou"
  },
  {
    "name": "MaterialFiles",
    "description": "Material Design file manager for Android",
    "stars": 9812,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/zhanghai/MaterialFiles"
  },
  {
    "name": "Rays-Android",
    "description": "🥰 A tool to record, search and manage stickers / meme on your phone. ⭐️ Star to support our work!",
    "stars": 328,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/SkyD666/Rays-Android"
  },
  {
    "name": "stack",
    "description": "An Android app for browsing Stack Overflow and other Stack Exchange sites.",
    "stars": 576,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/tylerbwong/stack"
  },
  {
    "name": "LiPari-Android",
    "description": "Mobile client for the LiPari social network, which allows you to view and create bets with friends.",
    "stars": 11,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Stamir36/LiPari-Android"
  },
  {
    "name": "Kaiteki",
    "description": "The comfy SNS client for everything, everywhere",
    "stars": 470,
    "language": "Dart",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Kaiteki-Fedi/Kaiteki"
  },
  {
    "name": "CookHelper",
    "description": "🍕CookHelper, a Food Social Network App in Jetpack Compose and Hilt based on modern Android tech-stacks, MVVM+ clean architecture and Material You design system.",
    "stars": 194,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/T8RIN/CookHelper"
  },
  {
    "name": "Material-You-app-list",
    "description": "🍦 A well organized & frequently updated collection of apps that support material you design.",
    "stars": 5352,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/nyas1/Material-You-app-list"
  },
  {
    "name": "lawnchair",
    "description": "No clever tagline needed.",
    "stars": 14220,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/LawnchairLauncher/lawnchair"
  },
  {
    "name": "VolumeManager",
    "description": "Control each app's volume independently.",
    "stars": 639,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/yume-chan/VolumeManager"
  },
  {
    "name": "LocalAI",
    "description": "LocalAI is the open-source AI engine. Run any model - LLMs, vision, voice, image, video - on any hardware. No GPU required.",
    "stars": 50955,
    "language": "Go",
    "category": "AI & LLM Tools",
    "url": "https://github.com/mudler/LocalAI"
  },
  {
    "name": "localGPT",
    "description": "Chat with your documents on your local device using GPT models. No data leaves your device and 100% private. ",
    "stars": 22178,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/PromtEngineer/localGPT"
  },
  {
    "name": "GPTSwift",
    "description": "An OpenAI GPT interface written in Swift",
    "stars": 55,
    "language": "Swift",
    "category": "AI & LLM Tools",
    "url": "https://github.com/SwiftedMind/GPTSwift"
  },
  {
    "name": "wan",
    "description": null,
    "stars": 53,
    "language": "JavaScript",
    "category": "Other",
    "url": "https://github.com/pinokiofactory/wan"
  },
  {
    "name": "Xpatch",
    "description": "This is a tool to repackage apk file, then the apk can load any xposed modules installed in the device. It is another way to hook an app without root device.",
    "stars": 3072,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/WindySha/Xpatch"
  },
  {
    "name": "AmbuRouteAI",
    "description": " AmbuRouteAI is an AI-powered traffic management system that detects ambulances in real-time and dynamically controls traffic signals to provide a clear path for emergency vehicles.",
    "stars": 9,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/mantreshkhurana/AmbuRouteAI"
  },
  {
    "name": "OpenManus",
    "description": "No fortress, purely open ground.  OpenManus is Coming.",
    "stars": 59116,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/FoundationAgents/OpenManus"
  },
  {
    "name": "ViperFX-RE-Releases",
    "description": "ViPER4Android FX with Material 3 Expressive design and improvements.",
    "stars": 1281,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/WSTxda/ViperFX-RE-Releases"
  },
  {
    "name": "Shizuku-Plugin",
    "description": "A flutter Plugin that gives access to shizuku api",
    "stars": 45,
    "language": "HTML",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/santhosh-D-subramani/Shizuku-Plugin"
  },
  {
    "name": "blocker",
    "description": "Utilize an integrated firewall to manage application components.",
    "stars": 2564,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/lihenggui/blocker"
  },
  {
    "name": "Extendroid",
    "description": "Android Multi-Tasking Manager with desktop-like multi window and remote access support.",
    "stars": 751,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/legendsayantan/Extendroid"
  },
  {
    "name": "dev-manager-desktop",
    "description": "Device/DevMode Manager for webOS TV",
    "stars": 3074,
    "language": "TypeScript",
    "category": "Windows & Productivity",
    "url": "https://github.com/webosbrew/dev-manager-desktop"
  },
  {
    "name": "LSPosed.github.io",
    "description": null,
    "stars": 6386,
    "language": "HTML",
    "category": "Other",
    "url": "https://github.com/LSPosed/LSPosed.github.io"
  },
  {
    "name": "Shizuku-API",
    "description": "The API and the developer guide for Shizuku and Sui.",
    "stars": 2959,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/RikkaApps/Shizuku-API"
  },
  {
    "name": "LSPatch",
    "description": "A rootless Xposed framework that embeds Vector into an app by patching its APK — no root, no Zygisk.",
    "stars": 4580,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/JingMatrix/LSPatch"
  },
  {
    "name": "XtMapper",
    "description": "Keyboard and mouse input mapper",
    "stars": 479,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Xtr126/XtMapper"
  },
  {
    "name": "keysync",
    "description": "Play games using mouse and keyboard on Android device",
    "stars": 172,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/aka-munan/keysync"
  },
  {
    "name": "C9",
    "description": "Efficient grid cursor and customizable standard cursor with support for Android 7.0+ dumbphones and TVs.",
    "stars": 96,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/austinauyeung/C9"
  },
  {
    "name": "Android-Show-Taps",
    "description": "Show customized taps upon touches. Shizuku required.",
    "stars": 46,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/k3x1n/Android-Show-Taps"
  },
  {
    "name": "translatefgo",
    "description": "FGO Translation Project",
    "stars": 342,
    "language": "C#",
    "category": "Other",
    "url": "https://github.com/rayshift/translatefgo"
  },
  {
    "name": "LOModInstaller",
    "description": null,
    "stars": 83,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/anyabot/LOModInstaller"
  },
  {
    "name": "HandheldExp",
    "description": "An in game menu for ES-DE on Android",
    "stars": 49,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Teppichseite/HandheldExp"
  },
  {
    "name": "Grayscaler",
    "description": "Keep your phone mostly monochrome, but allow apps like camera to be in color.",
    "stars": 176,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/C10udburst/Grayscaler"
  },
  {
    "name": "get_event",
    "description": "read /dev/input/event*",
    "stars": 42,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/lalakii/get_event"
  },
  {
    "name": "Android-Screener",
    "description": "A Shizuku/ROOT tool for easily adjusting screen resolution and frame rate",
    "stars": 279,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/jiesou/Android-Screener"
  },
  {
    "name": "Dhizuku",
    "description": "A tool that can share DeviceOwner permissions to other application.",
    "stars": 5155,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/iamr0s/Dhizuku"
  },
  {
    "name": "wireless-adb-switch",
    "description": "An app that allows you to switch Android's Wireless Debugging feature on and off quickly. It provides several widgets and a quick settings tile to do this.",
    "stars": 696,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Smooth-E/wireless-adb-switch"
  },
  {
    "name": "Logra",
    "description": "Material You logcat viewer for Android",
    "stars": 132,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/wingio/Logra"
  },
  {
    "name": "MultiLocale",
    "description": "A simple app that enables you to add additional (or \"unsupported\") languages to your device's locale settings, if the OEM (ahem Xiaomi) doesn't let you.",
    "stars": 77,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/Nightdavisao/MultiLocale"
  },
  {
    "name": "ColorBlendr",
    "description": "An Android app for customizing Material You colors on devices with Android 12+. It lets you tweak accent colors, background saturation, and more for a personalized look.",
    "stars": 2714,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Mahmud0808/ColorBlendr"
  },
  {
    "name": "PhoneProfilesPlus",
    "description": "Profile manager for Android - event triggered",
    "stars": 672,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/henrichg/PhoneProfilesPlus"
  },
  {
    "name": "catsmoker-app",
    "description": "Catsmoker app - Game FPS Unlocker, Gaming Booster.",
    "stars": 174,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/catsmoker/catsmoker-app"
  },
  {
    "name": "PowerAct",
    "description": "An Android library that can manipulate power-related actions with just few lines of code.",
    "stars": 45,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ryuunoakaihitomi/PowerAct"
  },
  {
    "name": "NavigationSwitcher",
    "description": "🎚️ Enable 3-button navigation in rhythm games for MIUI / HyperOS",
    "stars": 7,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/chiyuki0325/NavigationSwitcher"
  },
  {
    "name": "MixFlipTool",
    "description": "Root-free one-click configuration for Mix Flip's outer screen: Add and use any apps & Restore system apps to default style",
    "stars": 88,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/parallelcc/MixFlipTool"
  },
  {
    "name": "FxxkMIUIAd",
    "description": "Turn off MIUI/HyperOS ads with minimal cost",
    "stars": 196,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/qhy040404/FxxkMIUIAd"
  },
  {
    "name": "rebootmenu",
    "description": "一个Android电源菜单应用。",
    "stars": 134,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ryuunoakaihitomi/rebootmenu"
  },
  {
    "name": "SystemUITunerSystemSettings",
    "description": null,
    "stars": 384,
    "language": "Kotlin",
    "category": "Other",
    "url": "https://github.com/zacharee/SystemUITunerSystemSettings"
  },
  {
    "name": "security-samples",
    "description": "Multiple samples showing the best practices in security APIs on Android.",
    "stars": 1056,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/android/security-samples"
  },
  {
    "name": "PrivacyStreams",
    "description": "Access and process various types of personal data in Android with a set of easy, uniform, and privacy-friendly APIs.",
    "stars": 280,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/PrivacyStreams/PrivacyStreams"
  },
  {
    "name": "usertour",
    "description": "Usertour is an open-source user onboarding platform. It allows you to create in-app product tours, checklists, and surveys in minutes—effortlessly and with full control.The open-source alternative to Userflow and Appcues",
    "stars": 2348,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/usertour/usertour"
  },
  {
    "name": "mlc-llm",
    "description": "Universal LLM Deployment Engine with ML Compilation",
    "stars": 23517,
    "language": "Python",
    "category": "AI & LLM Tools",
    "url": "https://github.com/mlc-ai/mlc-llm"
  },
  {
    "name": "calcure",
    "description": "Modern TUI calendar and task manager with minimal and customizable UI.",
    "stars": 2415,
    "language": "Python",
    "category": "Development & Programming",
    "url": "https://github.com/anufrievroman/calcure"
  },
  {
    "name": "TinyTroupe",
    "description": "LLM-powered multiagent persona simulation for imagination enhancement and business insights.",
    "stars": 7778,
    "language": "Jupyter Notebook",
    "category": "AI & LLM Tools",
    "url": "https://github.com/microsoft/TinyTroupe"
  },
  {
    "name": "termux-app",
    "description": "Termux - a terminal emulator application for Android OS extendible by variety of packages.",
    "stars": 67354,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/termux/termux-app"
  },
  {
    "name": "modded-ubuntu",
    "description": "Run Ubuntu GUI on your termux with much features.",
    "stars": 1258,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/modded-ubuntu/modded-ubuntu"
  },
  {
    "name": "wireguard-docs",
    "description": "📖 Unofficial WireGuard Documentation: Setup, Usage, Configuration, and full example setups for VPNs supporting both servers & roaming clients.",
    "stars": 5066,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/pirate/wireguard-docs"
  },
  {
    "name": "RetroMusicPlayer",
    "description": "Best Material You Design music player for Android",
    "stars": 5448,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/RetroMusicPlayer/RetroMusicPlayer"
  },
  {
    "name": "Stirling-PDF",
    "description": "#1 PDF Application on GitHub that lets you edit PDFs on any device anywhere",
    "stars": 99155,
    "language": "TypeScript",
    "category": "Other",
    "url": "https://github.com/Stirling-Tools/Stirling-PDF"
  },
  {
    "name": "lightpanda-browser",
    "description": "The open-source browser made for headless usage",
    "stars": 23,
    "language": "Zig",
    "category": "Other",
    "url": "https://github.com/MeshkatShB/lightpanda-browser"
  },
  {
    "name": "waveterm",
    "description": "An open-source, AI-integrated, cross-platform terminal for seamless workflows",
    "stars": 22847,
    "language": "Go",
    "category": "AI & LLM Tools",
    "url": "https://github.com/wavetermdev/waveterm"
  },
  {
    "name": "yami",
    "description": "An open-source music player with simple UI",
    "stars": 263,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/DevER-M/yami"
  },
  {
    "name": "awesome-cheatsheet",
    "description": ":beers: awesome cheatsheet",
    "stars": 8736,
    "language": "Python",
    "category": "Other",
    "url": "https://github.com/detailyang/awesome-cheatsheet"
  },
  {
    "name": "pilet",
    "description": "3D files, schematics, and documentation for Pilet—an open-source, modular, and portable mini-computer.",
    "stars": 816,
    "language": "HTML",
    "category": "Other",
    "url": "https://github.com/soulscircuit/pilet"
  },
  {
    "name": "exteraGram",
    "description": "Telegram client based on Android sources with new features",
    "stars": 2060,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/exteraSquad/exteraGram"
  },
  {
    "name": "Comatose",
    "description": "Put your Android device into a deep sleep",
    "stars": 144,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/tytydraco/Comatose"
  },
  {
    "name": "flut-renamer",
    "description": "Flut Renamer - A bulk file renamer written in flutter (dart). Available on Linux, Windows, Android, iOS and macOS.",
    "stars": 835,
    "language": "Dart",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/sun-jiao/flut-renamer"
  },
  {
    "name": "komikku",
    "description": "Free and open source manga reader for Android",
    "stars": 5187,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/komikku-app/komikku"
  },
  {
    "name": "MMRL",
    "description": "A app for managing, sharing, and exploring Magisk modules across repositories",
    "stars": 2315,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/MMRLApp/MMRL"
  },
  {
    "name": "materialgram",
    "description": "Telegram Desktop fork with material icons and some improvements",
    "stars": 1226,
    "language": "C++",
    "category": "Windows & Productivity",
    "url": "https://github.com/kukuruzka165/materialgram"
  },
  {
    "name": "aya",
    "description": "Android ADB desktop app",
    "stars": 5626,
    "language": "TypeScript",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/liriliri/aya"
  },
  {
    "name": "VMOSPro_ROM",
    "description": "ROMs ported from VMOS Pro server, including GEEK and LITE. Added some changes and removed Chinese keyboard!",
    "stars": 81,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/CrackerCat/VMOSPro_ROM"
  },
  {
    "name": "ViMusic",
    "description": "An Android application for streaming music from YouTube Music",
    "stars": 9466,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/vfsfitvnm/ViMusic"
  },
  {
    "name": "OpenNoteScanner",
    "description": "Android application for scanning and manipulating handwritten notes and documents.",
    "stars": 1549,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/allgood/OpenNoteScanner"
  },
  {
    "name": "tess-two",
    "description": "Fork of Tesseract Tools for Android",
    "stars": 3752,
    "language": "C",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/rmtheis/tess-two"
  },
  {
    "name": "BrainStation",
    "description": "This repository is a collection of the exercises and projects I have done on @BrainStationTO Web Development Bootcamp. ",
    "stars": 1,
    "language": "CSS",
    "category": "AI & LLM Tools",
    "url": "https://github.com/aramatsolrac/BrainStation"
  },
  {
    "name": "AppManager",
    "description": "A full-featured package manager and viewer for Android",
    "stars": 9995,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/MuntashirAkon/AppManager"
  },
  {
    "name": "Battery-Pack-Model-Simscape",
    "description": "Battery pack model for thermal management tasks, with modules of cells in series and parallel.",
    "stars": 131,
    "language": "MATLAB",
    "category": "AI & LLM Tools",
    "url": "https://github.com/mathworks/Battery-Pack-Model-Simscape"
  },
  {
    "name": "anemo-aer",
    "description": "Private (secondary) storage for Android",
    "stars": 275,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/nain-F49FF806/anemo-aer"
  },
  {
    "name": "gpt_mobile",
    "description": "Chat app for Android that supports answers from multiple LLMs at once. Bring your own API key AI client. Supports OpenAI, Anthropic, Google, and Ollama. Designed with Material3 & Compose.",
    "stars": 1293,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Taewan-P/gpt_mobile"
  },
  {
    "name": "Linkora",
    "description": "Local-first multiplatform link organizer with optional self-hosted sync.",
    "stars": 961,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/LinkoraApp/Linkora"
  },
  {
    "name": "battarang-notifier-android",
    "description": "Get notified on another device when your android's battery is low or full",
    "stars": 203,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/ni554n/battarang-notifier-android"
  },
  {
    "name": "wifi_qs",
    "description": null,
    "stars": 162,
    "language": "Java",
    "category": "Other",
    "url": "https://github.com/rostopira/wifi_qs"
  },
  {
    "name": "Android-DataBackup",
    "description": "DataBackup for Android 7.0+",
    "stars": 7721,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/XayahSuSuSu/Android-DataBackup"
  },
  {
    "name": "Paperize",
    "description": "Android wallpaper changer: rotate your own albums on the home and lock screen on a schedule, with blur, dim and vignette effects",
    "stars": 1313,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/Anthonyy232/Paperize"
  },
  {
    "name": "build-your-own-x",
    "description": "Master programming by recreating your favorite technologies from scratch.",
    "stars": 569932,
    "language": "Markdown",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/codecrafters-io/build-your-own-x"
  },
  {
    "name": "Termux-Games",
    "description": "All the Working Games That you can play in Termux by Installing this Simple Script.",
    "stars": 204,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/khansaad1275/Termux-Games"
  },
  {
    "name": "Termux-Desktops",
    "description": "Collection of scripts to launch Desktops with audio in Termux X11 and how to use hardware acceleration",
    "stars": 2263,
    "language": "Shell",
    "category": "Windows & Productivity",
    "url": "https://github.com/LinuxDroidMaster/Termux-Desktops"
  },
  {
    "name": "debian-on-termux",
    "description": "HOWTO install plain Debian 10 (buster) on your non-rooted Android smartphone",
    "stars": 490,
    "language": "Shell",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/sp4rkie/debian-on-termux"
  },
  {
    "name": "termux-ubuntu",
    "description": "Ubuntu chroot on termux",
    "stars": 973,
    "language": "Shell",
    "category": "Other",
    "url": "https://github.com/Neo-Oli/termux-ubuntu"
  },
  {
    "name": "Gcam-Services-Provider",
    "description": "App faking only the absolute necessary Apis to use Gcam without Play Services",
    "stars": 1175,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/lukaspieper/Gcam-Services-Provider"
  },
  {
    "name": "ShizuTools",
    "description": "Contains many tools to control android system via shizuku.",
    "stars": 2739,
    "language": "Kotlin",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/legendsayantan/ShizuTools"
  },
  {
    "name": "RetrofitBetterLock",
    "description": "BetterLock Android Client",
    "stars": 4,
    "language": "Java",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/avipars/RetrofitBetterLock"
  },
  {
    "name": "BetterLock",
    "description": "Module Launcher for Samsung's Good Lock",
    "stars": 6,
    "language": null,
    "category": "Windows & Productivity",
    "url": "https://github.com/avipars/BetterLock"
  },
  {
    "name": "SMTShell-API",
    "description": "Execute shell commands and load shared objects as the system user (UID 1000) on devices running SMTShell.",
    "stars": 46,
    "language": "Java",
    "category": "Other",
    "url": "https://github.com/BLuFeNiX/SMTShell-API"
  },
  {
    "name": "dracula-one-ui-hex",
    "description": "All the Galaxy smart phones running \"Official Android Pie and 10\" are supported. Simple and Easy. No root required for both OneUI/OneUI 2.0.",
    "stars": 6,
    "language": null,
    "category": "Android & Mobile Modding",
    "url": "https://github.com/aravindps/dracula-one-ui-hex"
  },
  {
    "name": "awesome-shizuku",
    "description": "Curated list of awesome Android apps making use of Shizuku",
    "stars": 11314,
    "language": "Python",
    "category": "Android & Mobile Modding",
    "url": "https://github.com/timschneeb/awesome-shizuku"
  }
];

// DOM Elements
const repoGrid = document.getElementById('repoGrid');
const categoryChips = document.querySelectorAll('.chip');
const searchInput = document.getElementById('searchInput');

// Render repository cards
function renderRepos(reposToRender) {
    if (!reposToRender || reposToRender.length === 0) {
        repoGrid.innerHTML = '<p style="color: var(--muted); padding: 3rem; text-align: center;">No repositories found matching your criteria.</p>';
        return;
    }
    
    repoGrid.innerHTML = reposToRender.map(renderRepoCard).join('');
}

function renderRepoCard(r) {
    const escapedName = r.name.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;');
    const escapedDesc = r.description.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;');
    const escapedLang = r.language ? r.language.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') : 'N/A';
    const escapedCat = r.category.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;');
    
    return `<article class="repo-card" data-category="${escapedCat}">
        <div class="repo-preview">
            <a href="${r.url}" target="_blank" class="repo-link">
                <h3 class="repo-name" title="${escapedName}">${escapedName}</h3>
                <p class="repo-desc">${escapedDesc.substring(0, 150)}${r.description.length > 150 ? '...' : ''}</p>
                <div class="repo-meta">
                    <span class="repo-lang">${escapedLang}</span>
                    <span class="repo-stars"><i class="fas fa-star"></i> ${r.stars:,}</span>
                </div>
            </a>
        </div>
    </article>`;
}

// Initialize with all repos
let filteredRepos = [...REPOS];
renderRepos(filteredRepos);

// Category chip filtering
categoryChips.forEach(chip => {
    chip.addEventListener('click', function() {
        categoryChips.forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        const cat = this.getAttribute('data-cat');
        
        if (cat === 'all') {
            filteredRepos = [...REPOS];
        } else {
            filteredRepos = REPOS.filter(r => r.category === cat || (cat === 'Other' && r.category === 'Other'));
        }
        renderRepos(filteredRepos);
    });
});

// Search functionality
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    
    if (!term) {
        renderRepos(filteredRepos);
        return;
    }
    
    const matches = REPOS.filter(r => {
        const nameMatch = r.name.toLowerCase().includes(term);
        const descMatch = r.description.toLowerCase().includes(term);
        const langMatch = r.language ? r.language.toLowerCase().includes(term) : false;
        const catMatch = r.category.toLowerCase().includes(term);
        return nameMatch || descMatch || langMatch || catMatch;
    });
    
    renderRepos(matches);
});

// Reveal on scroll
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Counter animation
function animateCounter(element, target) {
    const duration = 2000;
    const start = parseInt(element.textContent.replace(',', '')) || 0;
    const startTime = performance.now();
    
    function updateCounter() {
        const elapsed = performance.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(start + (target - start) * progress);
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Set initial opacity for reveal
    document.querySelectorAll('.repo-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.4s ease ' + (i * 0.05) + 's, transform 0.4s ease ' + (i * 0.05) + 's';
    });
    
    // Animate counters after a brief delay
    setTimeout(() => {
        const statPill = document.querySelector('.stat-pill span');
        if (statPill) {
            const target = REPOS.length;
            animateCounter(statPill, target);
        }
    }, 300);
});

// Performance monitoring
function logPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
}

// Error handling
function initErrorHandling() {
    window.addEventListener('error', (e) => {
        console.error('Application error:', e.error);
    });
    
    window.addEventListener('unhandledrejection', (e) => {
        console.error('Unhandled promise rejection:', e.reason);
    });
}

// Initialize everything
logPerformance();
initErrorHandling();
