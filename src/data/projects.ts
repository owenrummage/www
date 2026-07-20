export type Project = {
  name: string;
  url: string;
  type: string;
  description: string;
};

export const projects: Project[] = [
  {
    name: "FOSSbench",
    url: "https://fossbench.net",
    type: "Platform",
    description: "An open CPU benchmarking platform for submitting, searching, and comparing results across processors, operating systems, and compilers.",
  },
  {
    name: "Wayviewer",
    url: "https://github.com/owenrummage/wayviewer",
    type: "Open source",
    description: "A lightweight VNC viewer for Wayland, written in C++ with SDL2 and libvncclient. Includes command-line options and a graphical connection launcher.",
  },
  {
    name: "ipinfo",
    url: "https://github.com/owenrummage/ipinfo",
    type: "Open source",
    description: "A Go command-line application for looking up and displaying IP address information.",
  },
  {
    name: "Wii-Linux",
    url: "https://wii-linux.org",
    type: "Infrastructure",
    description: "Provide hosted compute and infrastructure sponsorship through NixLabs for the modern Wii-Linux project, with occasional contributions to project work.",
  },
];

export const websites: Project[] = [
  {
    name: "NixLabs Networks",
    url: "https://nixlabs.dev",
    type: "Website",
    description: "Designed and built the company website for NixLabs Networks, covering its managed IT, helpdesk, hosting, and infrastructure services.",
  },
  {
    name: "Simple Logic IT Solutions",
    url: "https://simplelogic.net",
    type: "Website",
    description: "Designed and built the service website for Simple Logic IT Solutions, including its managed IT, on-site support, service areas, and client portal access.",
  },
];
