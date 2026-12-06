export const profile = {
  name: "Saral Gupta",
  initials: "SG",
  title: "Software engineer & curious builder",
  intro:
    "I build dependable systems and thoughtful digital products, from distributed infrastructure to focused learning tools.",
  location: "India",
  email: "saral.guptaw@gmail.com",
  minimalPortfolio: "https://min.srlgpta.xyz",
};

// group: "serious" is load-bearing work; "personal" is tools built for my own use.
export const projects = [
  {
    index: "01",
    title: "gyoretsu",
    description: "A distributed task queue with leases, retries and workers.",
    stack: ["Go", "PostgreSQL", "Docker"],
    href: "https://github.com/saral-gupta7/gyoretsu",
    group: "serious",
  },
  {
    index: "02",
    title: "coordinate",
    description:
      "An agentic learning experience built for focused exploration.",
    stack: ["Next.js", "FastAPI", "Python"],
    href: "https://coordinate.srlgpta.xyz",
    group: "serious",
  },
  {
    index: "03",
    title: "recode",
    description: "Account-free image and video processing in the browser.",
    stack: ["Go", "Next.js", "FFmpeg"],
    href: "https://recode.srlgpta.xyz",
    group: "serious",
  },
  {
    index: "04",
    title: "opencabinet",
    description: "A curated library of resources, channels, videos and more.",
    stack: ["React", "TanStack Start", "Neon"],
    href: "https://opencabinet.space",
    group: "personal",
  },
  {
    index: "05",
    title: "vidlet",
    description:
      "YouTube from the terminal: metadata, thumbnails, transcripts and clips.",
    stack: ["Go", "Bubble Tea", "yt-dlp"],
    href: "https://vidlet.srlgpta.xyz",
    group: "personal",
  },
  {
    index: "06",
    title: "cue",
    description: "ffmpeg, minus the man page: a calm terminal UI for everyday media jobs.",
    stack: ["Go", "Bubble Tea", "FFmpeg"],
    href: "https://cue.srlgpta.xyz",
    group: "personal",
  },
  {
    index: "07",
    title: "pixel",
    description: "Images, sorted: web-ready exports, crops, compression and favicons from the terminal.",
    stack: ["Go", "Bubble Tea", "ImageMagick"],
    href: "https://pixel.srlgpta.xyz",
    group: "personal",
  },
  {
    index: "08",
    title: "ports",
    description: "What's on :3000? A calm, live view of every listening port and the project behind it.",
    stack: ["Go", "Bubble Tea", "gopsutil"],
    href: "https://ports.srlgpta.xyz",
    group: "personal",
  },
] as const;

export const socials = [
  {
    label: "GitHub",
    handle: "@saral-gupta7",
    href: "https://github.com/saral-gupta7",
  },
  {
    label: "LinkedIn",
    handle: "/in/saralgupta7",
    href: "https://www.linkedin.com/in/saralgupta7",
  },
  { label: "Twitter / X", handle: "@srlgpt_a", href: "https://x.com/srlgpt_a" },
  {
    label: "Instagram",
    handle: "@languages",
    href: "https://www.instagram.com/__marginsofmeaning",
  },
  {
    label: "Substack",
    handle: "newsletter",
    href: "https://substack.com/@srlgpta",
  },
  { label: "Email", handle: "say hello", href: `mailto:${profile.email}` },
] as const;

export const techStack = [
  "TypeScript",
  "Go",
  "PostgreSQL",
  "Python",
  "Java",
  "Rust",
] as const;

// Writing lives elsewhere (Substack, etc.). Add an entry here to list it:
// { title: "…", href: "https://…", date: "2027-01-15", blurb: "…" }
export const writing: { title: string; href: string; date: string; blurb?: string }[] = [];
