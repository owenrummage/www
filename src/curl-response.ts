import { practice } from "./data/practice.ts";
import { tools } from "./data/tools.ts";
import { work } from "./data/work.ts";

const width = 86;
const esc = "\x1b";
// Site palette: Purple Heart #5F22D9, Gillando Yellow #D7AD0D, Persian Red #C92B28,
// plus whites and greys. 24-bit escapes, so every terminal shows the exact colors.
const rgb = (r: number, g: number, b: number) => `${esc}[38;2;${r};${g};${b}m`;
const color = {
    reset: `${esc}[0m`,
    bold: `${esc}[1m`,
    purple: rgb(95, 34, 217),
    yellow: rgb(215, 173, 13),
    red: rgb(201, 43, 40),
    text: rgb(236, 236, 236),
    muted: rgb(150, 150, 154),
    // Purple Heart lifted toward white (same tint as the site's Night links), so box
    // borders read on dark terminals.
    border: rgb(183, 156, 238),
};

type DisplayLine = string | { text: string; style?: string };

function hyperlink(label: string, url: string): string {
    return `${esc}]8;;${url}${esc}\\${color.yellow}${esc}[4m${label}${esc}[24m${esc}]8;;${esc}\\`;
}

function quietHyperlink(label: string, url: string): string {
    return `${esc}]8;;${url}${esc}\\${label}${esc}]8;;${esc}\\`;
}

function decorateLinks(text: string): string {
    return text.replace(
        /https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g,
        (value) => hyperlink(value, value.includes("@") ? `mailto:${value}` : value),
    );
}

function wrap(text: string, lineWidth = width): string[] {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let line = "";

    for (const word of words) {
        if (`${line} ${word}`.trim().length > lineWidth) {
            lines.push(line);
            line = word;
        } else {
            line = `${line} ${word}`.trim();
        }
    }

    if (line) lines.push(line);
    return lines;
}

function section(title: string, lines: DisplayLine[]): string {
    const label = ` ${title} `;
    const top = `┌─${label}${"─".repeat(width - label.length - 1)}┐`;
    const body = lines
        .flatMap((entry) => {
            const line = typeof entry === "string" ? entry : entry.text;
            const style = typeof entry === "string" ? color.text : entry.style;
            return (line ? wrap(line, width - 4) : [""]).map((text) => ({
                text,
                style,
            }));
        })
        .map(({ text, style }) => {
            const content = decorateLinks(text.padEnd(width - 2));
            return `${color.border}│${color.reset} ${style ?? ""}${content}${color.reset} ${color.border}│${color.reset}`;
        })
        .join("\n");

    const styledTop = top.replace(label, `${color.bold}${color.yellow}${label}${color.reset}${color.border}`);
    return `${color.border}${styledTop}${color.reset}\n${body}\n${color.border}└${"─".repeat(width)}┘${color.reset}`;
}

const experience = work.flatMap((role, index) => [
    { text: role.title.toUpperCase(), style: `${color.bold}${color.text}` },
    { text: `${role.company}  ·  ${role.years}`, style: color.red },
    { text: role.description, style: color.text },
    ...(index < work.length - 1 ? [""] : []),
]);

const competencies = practice.flatMap((area, index) => [
    { text: area.title.toUpperCase(), style: `${color.bold}${color.text}` },
    { text: area.body, style: color.text },
    ...(index < practice.length - 1 ? [""] : []),
]);

const proficiencyOrder = [
    "Advanced",
    "Proficient",
    "Working knowledge",
    "Familiar",
] as const;

const baseTools = tools.filter((tool) => !tool.extra);

const skills = proficiencyOrder
    .map((level) => ({
        level,
        names: baseTools
            .filter((tool) => tool.proficiency === level)
            .map((tool) => tool.name)
            .join(" · "),
    }))
    .filter((group) => group.names)
    .flatMap((group, index, all) => [
        { text: group.level.toUpperCase(), style: `${color.bold}${color.text}` },
        { text: group.names, style: color.text },
        ...(index < all.length - 1 ? [""] : []),
    ]);

const page = `
${color.purple}     ▄████▄   ▄▄▄▄▄▄▄▄
    ▄██▀▀██▄  ███▀▀▀███       ${color.bold}${color.text}OWEN RUMMAGE${color.reset}
${color.purple}    ███  ███  ███▄▄▄██▀       ${color.red}Learner, tinkerer, engineer${color.reset}
${color.purple}    ▀██▄▄██▀  ███  ▀██▄       ${color.muted}Nashville, Tennessee${color.reset}
${color.purple}     ▀████▀   ███    ███
${color.muted}  ────────────────────────    ${color.yellow}Systems · networks · things I built to see if I could${color.reset}

${color.text}  Learner, tinkerer, engineer. I like playing with as much as I can get my
  hands on: networks, servers, macOS apps, Linux installers, benchmarks.
  Projects and the full resume live at rummage.cc.${color.reset}

  ${hyperlink("hello@rummage.cc", "mailto:hello@rummage.cc")}                  ${hyperlink("github.com/owenrummage", "https://github.com/owenrummage")}
  ${hyperlink("linkedin.com/in/orummage", "https://linkedin.com/in/orummage")}          ${hyperlink("rummage.cc", "https://rummage.cc")}

${section("EXPERIENCE", experience)}

${section("EDUCATION", [
    { text: "A.A.S, COMPUTER INFORMATION TECHNOLOGY - SYSTEMS ADMINISTRATION", style: `${color.bold}${color.text}` },
    { text: "Nashville State Community College", style: color.red },
])}

${section("CORE COMPETENCIES", competencies)}

${section("TECHNICAL SKILLS", skills)}

${section("KEYS", [
    { text: "SSH  rummage.cc/ssh.pub", style: color.text },
    { text: "     SHA256:nZEliMO2a04wqGv/bO/Rtz8ChRid3MzVoFkPebOdNKk", style: color.muted },
    { text: "GPG  rummage.cc/owen.asc", style: color.text },
    { text: "     8095 0ECE F21C 88C1 AEEC  3C91 8AD3 FED8 A343 34CF", style: color.muted },
])}

${section("APPROACH", [
    { text: "Good systems should be easy to understand, maintain, and use.", style: `${color.bold}${color.purple}` },
])}

${color.red}  $${color.reset} ${color.text}curl rummage.cc${color.reset}          ${color.muted}Get this page${color.reset}
${color.red}  $${color.reset} ${color.text}open ${hyperlink("https://rummage.cc", "https://rummage.cc")}${color.reset}  ${color.muted}Visit the web version${color.reset}
\n${color.muted}  Inspired by Dave Eddy's ${quietHyperlink("ysap.sh", "https://ysap.sh")}.${color.reset}
${color.reset}`;

export default function () {
    return new Response(page, {
        headers: {
            "Cache-Control": "no-cache, no-store, must-revalidate",
            "Content-Type": "text/plain; charset=utf-8",
            Vary: "User-Agent, Accept",
            "X-Content-Type-Options": "nosniff",
        },
    });
}
