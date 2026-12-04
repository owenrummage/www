export type Project = {
  name: string;
  slug: string;
  summary: string;
  detail?: string;
  stack: string;
  year: string;
  status?: string;
  url?: string;
};

export const projects: Project[] = [
  {
    name: "aiTerm",
    slug: "aiterm",
    summary: "A native macOS terminal with Claude built in.",
    detail:
      "Every command lands in its own block, full-screen programs included, so output stays readable and re-wraps when the window resizes. Ask Claude from the prompt bar and the answer renders inline next to your shell. Saved SSH targets read straight from ~/.ssh/config, inline images work over the iTerm2, kitty, and sixel protocols, and the prompt is built by dragging parts into place with per-part colors.",
    stack: "Swift, AppKit",
    year: "2026",
    status: "v0.1, macOS 14+",
  },
  {
    name: "fossbench",
    slug: "fossbench",
    summary: "An open-source CPU benchmark in the spirit of PassMark. Alpha, tested on roughly 50 machines.",
    stack: "C",
    year: "2026",
    url: "https://github.com/owenrummage/fossbench",
  },
  {
    name: "passctl",
    slug: "passctl",
    summary: "A command-line lookup for CPU and GPU scores from PassMark's benchmark database.",
    stack: "Go",
    year: "2026",
    url: "https://github.com/owenrummage/passctl",
  },
  {
    name: "wayviewer",
    slug: "wayviewer",
    summary: "A small, lightweight VNC viewer made for Wayland.",
    stack: "C++, SDL2, libvncclient",
    year: "2026",
    url: "https://github.com/owenrummage/wayviewer",
  },
  {
    name: "OpenSignage",
    slug: "opensignage",
    summary: "Self-hosted digital signage for homes and small businesses. Calls local applications on signage devices remotely.",
    stack: "PHP",
    year: "2026",
    url: "https://github.com/owenrummage/opensignage",
  },
  {
    name: "BarBuddy",
    slug: "barbuddy",
    summary: "A little guy who lives in the macOS menu bar and shows system stats.",
    stack: "Swift",
    year: "2026",
    url: "https://github.com/owenrummage/BarBuddy",
  },
  {
    name: "archsetup",
    slug: "archsetup",
    summary: "An interactive, single-file Arch Linux installer for the official live ISO. Run it from rummage.cc/archsetup.sh.",
    stack: "Bash",
    year: "2026",
    url: "/archsetup.sh",
  },
  {
    name: "dotfiles",
    slug: "dotfiles",
    summary: "Desktop and Asahi Linux laptop configurations, kept in version control.",
    stack: "Shell",
    year: "2026",
    url: "https://github.com/owenrummage/dotfiles",
  },
  {
    name: "rummage.cc",
    slug: "rummage-cc",
    summary: "This site. Also answers curl with a terminal version of the resume.",
    stack: "Astro, TypeScript",
    year: "2026",
    url: "https://github.com/owenrummage/www",
  },
  {
    name: "xtctrl",
    slug: "xtctrl",
    summary: "Drive a Behringer X-Touch control surface over MIDI from Node.js.",
    stack: "TypeScript",
    year: "2025",
    url: "https://github.com/owenrummage/xtctrl",
  },
  {
    name: "ipinfo",
    slug: "ipinfo",
    summary: "A command-line tool that returns IP address information.",
    stack: "Go",
    year: "2025",
    url: "https://github.com/owenrummage/ipinfo",
  },
  {
    name: "svidentity",
    slug: "svidentity",
    summary: "A simple identity provider with callback support, built to drop into other apps.",
    stack: "TypeScript, Svelte",
    year: "2025",
    url: "https://github.com/owenrummage/svidentity",
  },
  {
    name: "PlaytimeRewards",
    slug: "playtimerewards",
    summary: "Tracks player playtime and rewards the people who play actively.",
    stack: "Java",
    year: "2020",
    url: "https://github.com/owenrummage/PlaytimeRewards",
  },
];
