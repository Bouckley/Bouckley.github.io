// ============================================
// PORTFOLIO DATA - SINGLE SOURCE OF TRUTH
// Edit all your content here!
// ============================================

export const personalInfo = {
  name: "Jordan Santos-Bouckley",
  headline: "Software Engineer Intern @ CIBC | Computer Science @ Queen's University",
  subtext: "I love building software people actually use, from an encrypted home cloud for my family to AI voice agents at hackathons. I like owning work end to end, from design and code to testing and shipping.",
  email: "jordanbouckley@gmail.com",
  phone: "(905)-449-2188",
  github: "https://github.com/Bouckley",
  linkedin: "https://linkedin.com/in/jordan-bouckley",
  resumeUrl: "/resume.pdf",
  location: "Kingston, ON",
  expectedGrad: "2028",
};

export const quickStats = [
  { label: "Tests in Cloud Box CI", value: "600+" },
  { label: "Enterprise assets scored", value: "40K+" },
  { label: "Manual review time cut", value: "50%" },
];

export const aboutBio = {
  intro: `I'm a Computer Science student at Queen's University, graduating in ${personalInfo.expectedGrad}. I love building software people actually use, whether that's an end-to-end encrypted home cloud for my family or an AI voice agent that phones hotels at a hackathon. I enjoy owning work end to end, from design and code to testing and shipping, and I want to keep growing as a full-stack engineer on teams that ship often. Right now I'm a Software Engineer Intern on CIBC's Cyber Crime Tech team and at MetaHR.`,
  interests: [
    "Full-stack development, front to back",
    "Owning a feature from design through shipping",
    "Putting AI to work on real problems",
    "Security and encryption fundamentals",
    "Testing, and the bugs it catches early",
  ],
  hobbies: [
    "Playing competitive hockey 🏒",
    "Skiing, going on eight years now ⛷️",
    "Building side projects that start as a what-if",
    "Falling down systems and infrastructure rabbit holes",
  ],
  coursework: [
    "Data Structures & Algorithms",
    "Software Specifications",
    "System Level Programming",
    "Discrete Structures",
    "Operating Systems",
    "Software Quality Assurance",
    "Computer Networks",
  ],
};

export const linkedinPosts = [
  {
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:7418080578140536833?collapsed=1",
    height: 627,
  },
  {
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7418085486541361152?collapsed=1",
    height: 450,
  },
  {
    embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:7370224689153200128?collapsed=1",
    height: 500,
  },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: "software" | "data" | "security" | "ai-ml";
  techStack: string[];
  role: string;
  githubUrl?: string;
  /** Set when the repo is a write-up without source code, so the link isn't labelled "Code" */
  isOverviewRepo?: boolean;
  youtubeUrl?: string;
  liveUrl?: string;
  features?: string[];
  image?: string;
};

export const projects: Project[] = [
  {
    id: "7",
    title: "Cloud Box",
    description: "A self-hosted, end-to-end encrypted home cloud I'm building so my family can keep their files and photos on hardware we own.",
    longDescription: "Cloud Box is a self-hosted alternative to commercial cloud storage, built for my family. Files are encrypted on the device with libsodium before they ever reach the server, so the box at home only ever stores ciphertext. The backend is a Go server on SQLite and the front end is a React web app in TypeScript. I'm treating it like production software: the project runs 600+ tests in CI so changes to the crypto or the sync logic can't quietly break anything.",
    category: "security",
    techStack: ["Go", "TypeScript", "React", "SQLite", "libsodium"],
    role: "Solo Developer",
    githubUrl: "https://github.com/Bouckley/cloud-box-overview",
    isOverviewRepo: true,
    features: [
      "End-to-end encryption with libsodium, so the server only sees ciphertext",
      "Go server backed by SQLite",
      "React web app written in TypeScript",
      "600+ tests running in CI",
    ],
  },
  {
    id: "6",
    title: "Hotel Spot",
    description: "Type one prompt like \"cheapest hotel in Toronto tonight\" and an AI voice agent phones three hotels at once, then emails you the best live price with the call recording attached.",
    longDescription: "Hotel Spot was built by a team of four at the TechTO \"Fast & Frugal\" hackathon in October 2026, where judges scored on cost, so the LLM only runs when regex and structured data can't do the job. The team built the search, prompt parsing, email, and UI; I led the team and owned the voice and telephony layer. That meant the ElevenLabs agent, the Twilio number, and the webhook tool the agent calls mid-conversation to report availability and price. Test calls worked fine, but real hotels had phone menus, hold music, and staff who answered with a brand name. I pulled every call's transcript and turn-level metrics, sorted the failures into nine types, and fixed each one with a prompt rule, a turn-taking setting, or a \"listen first\" mode that waits for a human before speaking. It's a hackathon prototype, demoed live but not in production.",
    category: "ai-ml",
    techStack: ["Python", "ElevenLabs", "Twilio", "Pydantic", "httpx", "Streamlit", "SerpApi", "pytest", "ngrok"],
    role: "Team Lead & Voice/Telephony Owner",
    githubUrl: "https://github.com/Queens-Dev-Den/hotel-agent",
    features: [
      "Calls 3 hotels in parallel and never books anything",
      "Median agent reply latency of 0.77 s, profiled turn by turn",
      "Fixed 9 failure types found on live hotel calls",
      "Automated evaluation criteria grade every call",
      "Call recording in the email so the price can be checked",
      "262 offline tests with all HTTP mocked",
      "Git workflow that let 4 people land 179 commits with no lost work",
    ],
  },
  {
    id: "4",
    title: "Roamer",
    description: "A social app that pins your friends' posts to the spot they happened, so your feed turns into a map you can wander through instead of a list you scroll.",
    longDescription: "Roamer drops your friends' posts onto a live Mapbox map as landmarks you can explore. Supabase and PostGIS handle the geography underneath, with GIST indexes keeping proximity queries fast as the map fills up. The part I'm proudest of is the privacy model: location fuzzing and access rules live in the database itself through row-level security, so even a bug in the app can't hand out someone's exact coordinates.",
    category: "software",
    techStack: ["React Native", "TypeScript", "Mapbox GL", "Supabase", "PostGIS", "PostgreSQL"],
    role: "Full-Stack Developer",
    githubUrl: "https://github.com/Bouckley/roamer-showcase",
    isOverviewRepo: true,
    features: [
      "Friends' posts appear as landmarks on a live map",
      "PostGIS with GIST indexing keeps nearby-post lookups quick",
      "Privacy rules enforced in the database, not just the app",
      "Coordinates get fuzzed before they ever leave the server",
    ],
  },
  {
    id: "1",
    title: "Fleet Condition Index (FCI)",
    description: "A scoring model built on ten years of work orders that tells Durham Region Transit which buses are quietly costing them the most.",
    longDescription: "Durham Region Transit had a decade of work-order history and no straightforward way to compare one bus against another. I built a scoring model that weighs age, mileage, and mechanical history into a single number per vehicle. When we checked it against what the maintenance team already knew, it picked out the 15 best and 15 worst performers with 100% accuracy. It now feeds a Power BI dashboard the team uses for maintenance costs and retirement planning.",
    category: "data",
    techStack: ["Python", "Excel", "SQL", "PowerBI"],
    role: "Data Analyst",
    features: [
      "Ten years of work-order history behind every score",
      "Matched the maintenance team's own top and bottom 15 exactly",
      "Power BI dashboard for tracking fleet condition over time",
      "Maintenance costs broken out per vehicle and per service hour",
    ],
  },
  {
    id: "2",
    title: "PolicyProof",
    description: "Upload a policy PDF and get back the specific pages that fall short of GDPR, HIPAA, SOC 2, and a dozen other frameworks, in about five seconds.",
    longDescription: "Compliance reviews usually mean somebody reading a policy line by line against a framework. PolicyProof does that pass automatically. An Amazon Bedrock pipeline reads the document, checks it against more than 15 frameworks, and flags both the gaps and the sections that already hold up. Every finding cites the page it came from and suggests what to change, so the output is something you can act on rather than another report to read.",
    category: "software",
    techStack: ["React", "TypeScript", "Flask", "AWS Bedrock", "Python"],
    role: "Full-Stack Developer",
    githubUrl: "https://github.com/Queens-Dev-Den/PolicyProof",
    features: [
      "Checks a policy against more than 15 frameworks in one pass",
      "Runs on an Amazon Bedrock pipeline",
      "Flags the gaps and confirms the parts that already pass",
      "Every finding cites its page and suggests a fix",
      "Handles a 10-page document in under 5 seconds",
    ],
  },
  {
    id: "3",
    title: "Activize",
    description: "A fitness app that looks at the routine you're already running and tells you what to change, built over a weekend at QHacks.",
    longDescription: "Activize started at QHacks as a simple question: could an app give you the kind of feedback a trainer would, based on the routine you already follow? It takes your workout history and returns specific adjustments rather than a generic plan, using the OpenAI API to keep the advice tied to what you've actually been doing.",
    category: "software",
    techStack: ["React.js", "JavaScript", "SQL", "Python", "HTML/CSS"],
    role: "Full-Stack Developer",
    githubUrl: "https://github.com/Queens-Dev-Den/QHacks",
    features: [
      "Advice based on the routine you're already doing",
      "Built on the OpenAI API",
      "Suggests specific changes instead of a stock plan",
      "Full-stack build, front end through database",
    ],
  },
  {
    id: "5",
    title: "Asset Fuzzy Matching",
    description: "Catches the enterprise assets whose records have quietly drifted, the ones an exact-match check walks straight past.",
    longDescription: "Asset records go stale in small ways. A manufacturer renames itself, a version number shifts, a date gets entered differently. Exact matching misses all of it. This system uses string similarity to spot those near-misses across an inventory of more than 25,000 assets and flags them for audit, which turns a class of risk that used to be invisible into a list somebody can work through.",
    category: "data",
    techStack: ["Python", "SQL", "ServiceNow CMDB"],
    role: "Data Analyst",
    features: [
      "String similarity across more than 25,000 assets",
      "Catches renamed manufacturers and shifted version numbers",
      "Turns invisible record drift into an audit queue",
    ],
  },
];

export const skillCategories = [
  {
    name: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Go", "Java", "SQL", "HTML/CSS", "Bash", "C++", "C", "C#"],
  },
  {
    name: "Frameworks & Libraries",
    skills: ["React", "React Native", "Node.js", "Express", "Flask", "Tailwind CSS", "Pydantic", "Streamlit", "Pandas", "NumPy", "Playwright", "Pytest", "libsodium"],
  },
  {
    name: "Developer Tools",
    skills: ["Git", "GitHub", "Docker", "AWS (Bedrock)", "Databricks", "Supabase", "PostgreSQL/PostGIS", "SQLite", "ServiceNow", "Twilio", "ElevenLabs", "Mapbox", "Linux", "Postman", "Vite", "REST APIs", "Splunk", "Jupyter Notebooks", "PowerBI", "Excel"],
  },
];

export type Certificate = {
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
};

export const certificates: Certificate[] = [
  {
    name: "Mathematics for Machine Learning and Data Science Specialization",
    issuer: "DeepLearning.AI",
    date: "",
  },
  {
    name: "Filipino Most Outstanding Student Award",
    issuer: "Filipino Community Award",
    date: "Apr 2024",
  },
  {
    name: "Queen's University Bursary for Visible Minority/Racialized Students",
    issuer: "Queen's University",
    date: "Dec 2023",
  },
  {
    name: "Whitby Rotary Scholarship",
    issuer: "Whitby Rotary Club",
    date: "Jun 2023",
  },
  {
    name: "Schulich Leader Scholarship Nominee",
    issuer: "Schulich Foundation",
    date: "Jan 2023",
  },
  {
    name: "B1 DELF French Certification",
    issuer: "French Ministry of Education",
    date: "Mar 2023",
  },
  {
    name: "CPR Airway Management",
    issuer: "Certified Training Provider",
    date: "May 2021",
  },
  {
    name: "CPR-C and Standard First Aid",
    issuer: "Certified Training Provider",
    date: "Jan 2020",
  },
];

export type Experience = {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  techUsed: string[];
};

export const experiences: Experience[] = [
  {
    title: "Software Engineer Intern",
    company: "CIBC – Cyber Crime Tech",
    location: "Toronto, ON",
    startDate: "Dec 2026",
    endDate: "Present",
    description: [
      "Working on a full-stack team building Node.js, React, and TypeScript apps on data services in CIBC's EDGE Databricks platform",
      "Shipping through GitHub Cloud, ServiceNow, and security scanning as part of the team's delivery pipeline",
    ],
    techUsed: ["Node.js", "React", "TypeScript", "Databricks", "GitHub", "ServiceNow"],
  },
  {
    title: "Software Engineer Intern",
    company: "MetaHR",
    location: "Remote",
    startDate: "Aug 2026",
    endDate: "Present",
    description: [
      "Build and maintain features for a production React/Node.js web app, containerized with Docker",
      "Fix bugs, write unit tests, and take part in code reviews on an Agile team shipping on a regular release cycle",
    ],
    techUsed: ["React", "Node.js", "Docker", "Unit Testing", "Agile"],
  },
  {
    title: "AI & Data Analyst, Risk Asset Management",
    company: "CIBC",
    location: "Toronto, ON",
    startDate: "May 2026",
    endDate: "Dec 2026",
    description: [
      "Built algorithms to score and rank risk across 40,000+ enterprise assets so the team could fix the riskiest things first",
      "Automated remediation decisions with rules-based logic, replacing manual review and cutting review time by 50%",
      "Built an AI agent that validates CIBC asset lifecycle dates against dates published online",
    ],
    techUsed: ["Python", "SQL", "ServiceNow CMDB", "AI Agents"],
  },
  {
    title: "Data Analyst Intern",
    company: "Durham Region Transit",
    location: "Whitby, ON",
    startDate: "May 2025",
    endDate: "Aug 2025",
    description: [
      "Analyzed 20,000+ work orders across a 200+ vehicle fleet with SQL, Python (Pandas, NumPy), Maximo, and Excel",
      "Resolved the data-quality issues clogging the maintenance database, improving reporting efficiency by 50%",
      "Built Power BI dashboards that finally gave the team a clear read on fleet KPIs and cost per service hour",
      "Sat with maintenance and operations to turn those numbers into real scheduling and retirement calls",
    ],
    techUsed: ["SQL", "Python", "Pandas", "NumPy", "PowerBI", "Excel", "Maximo"],
  },
  {
    title: "Project Manager",
    company: "Queen's Sports Analytics Organization (QSAO)",
    location: "Kingston, ON",
    startDate: "Sept 2025",
    endDate: "Present",
    description: [
      "Lead a team of 5 analysts working through 10,000+ data points a season",
      "Publish articles and dashboards on player KPIs, lineup efficiency, and how teams trend over a year",
    ],
    techUsed: ["Data Analytics", "Dashboard Development", "Team Leadership"],
  },
  {
    title: "Lifeguard and Swim Instructor",
    company: "LifeTime Fitness",
    location: "Ajax, ON",
    startDate: "Mar 2021",
    endDate: "Aug 2025",
    description: [
      "Ran rescues and administered first aid and CPR while keeping the pool deck safe",
      "Taught swim lessons to everyone from infants to adults, mostly working on confidence in the water",
    ],
    techUsed: ["First Aid", "CPR", "Communication", "Teaching"],
  },
];

export type VolunteerExperience = {
  title: string;
  organization: string;
  startDate: string;
  endDate: string;
  description: string[];
  skills: string[];
};

export const volunteerExperiences: VolunteerExperience[] = [
  {
    title: "Socials Logistics Coordinator",
    organization: "Queen's Computing Students Association (COMPSA)",
    startDate: "Jun 2024",
    endDate: "Aug 2025",
    description: [
      "Planned and hosted events for over 1,500 computing students, which meant venues, budgets, and a lot of logistics across several faculties",
      "Worked on a socials team where the planning was genuinely collaborative, and better for it",
    ],
    skills: ["Event Planning", "Budget Management", "Logistics", "Team Collaboration"],
  },
  {
    title: "Faculty of Computing Group Leader",
    organization: "Queen's Computing Orientation",
    startDate: "Jun 2024",
    endDate: "Apr 2025",
    description: [
      "Led first-year computing students through Orientation Week, running icebreakers, faculty events, and a campus-wide festival",
      "Kept helping after the week ended, pointing students toward resources, study habits, and tutoring as they found their footing",
    ],
    skills: ["Leadership", "Mentoring", "Event Coordination", "Student Support"],
  },
  {
    title: "Data Analyst/Developer",
    organization: "Queen's Data Analytics Association",
    startDate: "Sept 2023",
    endDate: "Apr 2025",
    description: [
      "Built software alongside business and computing associates, which taught me a lot about writing code other people have to live with",
      "Ran project meetings, reviewed each other's work, and pitched what we had built to the wider group",
    ],
    skills: ["Software Development", "Data Analytics", "Team Collaboration", "Project Management"],
  },
  {
    title: "Project Manager",
    organization: "Queen's Sports Analytics Organization (QSAO)",
    startDate: "Sept 2025",
    endDate: "Present",
    description: [
      "Lead a team of 5 analysts working through 10,000+ data points a season",
      "Publish articles and dashboards on player KPIs, lineup efficiency, and how teams trend over a year",
    ],
    skills: ["Leadership", "Data Analytics", "Team Management", "Technical Writing"],
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Volunteer", href: "#volunteer" },
  { name: "Contact", href: "#contact" },
];
