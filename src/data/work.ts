export type Role = {
  title: string;
  company: string;
  years: string;
  current?: boolean;
  description: string;
};

export const work: Role[] = [
  {
    title: "Owner & Operator",
    company: "NixLabs Networks",
    years: "2021 - 2024",
    description: "Designed and maintained client network infrastructure, hosting platforms, and Linux systems. Wrote Bash and Python automation for routine infrastructure work, and supported production servers through monitoring, troubleshooting, and system administration.",
  },
  {
    title: "Technical Specialist",
    company: "Computer House · Part-time",
    years: "Jun - Aug 2023",
    description: "Diagnosed and repaired customer computers with hardware and software problems. Configured networks and servers for contract clients, handled storefront sales, and managed daily shop operations.",
  },
  {
    title: "IT Support Intern",
    company: "Metro Nashville Public Schools · Internship",
    years: "Jan - Jul 2023",
    description: "Deployed Windows computers with Windows Deployment Services (WDS). Resolved hardware and software problems for staff and students, tracked district devices, and prepared equipment for technology rollouts.",
  },
  {
    title: "System Architect",
    company: "Fyra Labs · Part-time",
    years: "Mar - Oct 2022",
    description: "Designed and maintained infrastructure for hosted services. Configured Cloudflare for DNS, traffic routing, and application security, then implemented load balancing to distribute traffic across services.",
  },
  {
    title: "Technical Specialist",
    company: "Computer House Inc · Seasonal",
    years: "Jun - Aug 2022",
    description: "Troubleshot and repaired desktops, laptops, and related hardware. Recommended systems, replacement parts, and upgrades to customers, prepared new computers for sale, and supported storefront operations.",
  },
  {
    title: "Software Engineer",
    company: "Innatical · Part-time",
    years: "Apr - Oct 2021",
    description: "Built and maintained TypeScript back-end services, APIs, and server-side application features. Diagnosed bugs, reviewed code changes, and tested releases with a remote development team.",
  },
];
