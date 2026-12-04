export type Entry = {
  href: string;
  title: string;
  page: number;
  ref: string;
};

export const pages: Entry[] = [
  { href: "/", title: "Owner", page: 1, ref: "start here" },
  { href: "/resume", title: "Resume", page: 2, ref: "2022 to now" },
  { href: "/projects", title: "Projects", page: 3, ref: "13 entries" },
  { href: "/contact", title: "Contact", page: 4, ref: "email, GitHub" },
  { href: "/keys", title: "Keys", page: 5, ref: "SSH, GPG" },
];

export const contact = {
  email: "hello@rummage.cc",
  github: "https://github.com/owenrummage",
  linkedin: "https://www.linkedin.com/in/orummage",
  location: "Nashville, Tennessee",
};
