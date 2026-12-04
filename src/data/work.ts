export type Role = {
  title: string;
  company: string;
  place?: string;
  years: string;
  current?: boolean;
  description: string;
};

export const work: Role[] = [
  {
    title: "IT Manager",
    company: "WEAuto Group",
    place: "Gallatin, Tennessee",
    years: "2025 - Present",
    current: true,
    description:
      "Run IT for the group. Rolled out AI tools across the business, handle end-user support day to day, and built out a large-scale VPN concentrator that ties the group's sites together.",
  },
  {
    title: "IT Support Helpdesk",
    company: "Schwartz Networks LLC",
    years: "Aug 2023 - Jul 2025",
    description:
      "Handled incoming support calls from ISP clients and gathered clear information about service, device, and connectivity symptoms. Checked client-side equipment, connection status, and common configuration problems, documented troubleshooting steps, and escalated as needed.",
  },
  {
    title: "IT Support Intern",
    company: "Metro Nashville Public Schools",
    years: "Jan - Jul 2023",
    description:
      "Supported Windows 10 endpoints, including computer deployment, WDS imaging, hardware diagnostics, and user assistance. Resolved classroom and staff technology issues while working within an enterprise network and server environment.",
  },
  {
    title: "Independent IT Contracting",
    company: "Self-employed",
    years: "During college",
    description:
      "Provided direct computer, account, application, and network support for local clients while completing college.",
  },
  {
    title: "Technical Specialist",
    company: "Computer House",
    years: "Apr - Aug 2022",
    description:
      "Diagnosed and repaired computers, resolved hardware and software problems, and configured replacement systems. Explained findings and recommendations clearly, answered customer questions, and kept jobs moving from intake through completion.",
  },
];
