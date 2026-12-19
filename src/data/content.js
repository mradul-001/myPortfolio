// All copy for the home page lives here. Edit text and links in this file.
// Wording comes from Mradul's own answers (see .impeccable/interview.md).

import adobeLogo from "../assets/logos/adobe.png";
import triaLogo from "../assets/logos/tria.png";

export const profile = {
  name: "Mradul Sonkar",
  email: "sonkarmradul@gmail.com",
  github: "https://github.com/mradul-001",
  linkedin: "https://www.linkedin.com/in/mr4du1/",
  // Served from public/, so the link keeps a readable file name.
  resume: `${import.meta.env.BASE_URL}resume-mradul-sonkar.pdf`,
};

// The three lines of the hero headline; the last one is shown in grey.
export const headline = ["Building agents, apps", "and the backends", "behind them."];

// Small facts under the headline, each with a quiet label.
export const credits = [
  ["Name", "Mradul Sonkar"],
  ["Role", "Software Engineer"],
  ["Studying", "CSE @ IIT Bombay"],
];

export const intro = {
  lead: ["Incoming SDE at Paytm.", "Previously product intern at Adobe and full-stack intern at Tria."],
  side: "I build AI agents, LLM workflows and the products around them, obsessing over how clean the system runs and how intuitive it feels to use.",
};

export const experience = [
  {
    company: "Adobe",
    url: "https://www.adobe.com",
    logo: adobeLogo,
    padLogo: true, // the Adobe mark needs white space around it
    role: "Product Intern (Engineering)",
    text: "Built an LLM workflow that automates crash and ANR root-cause analysis for Adobe Express, with a web dashboard, cutting triage from 2–3 hours to under 10 minutes.",
    tags: ["LLM agents", "MCPs", "Telemetry"],
  },
  {
    company: "Tria",
    url: "https://www.tria.so",
    logo: triaLogo,
    role: "Full-stack Intern",
    text: "Built multiple live internal dashboards in Next.js with Node/Express APIs that aggregate metrics across SQL tables.",
    tags: ["Next.js", "Node", "SQL"],
  },
];

export const projects = [
  {
    name: "Compiler for C",
    kind: "Compilers",
    url: "https://www.cse.iitb.ac.in/~uday/sclp-web/",
    text: "A compiler for a simplified C, written with Lex and Yacc for IIT Bombay's compilers course. It builds the symbol table and AST, then lowers them to three-address code, RTL and MIPS assembly.",
    tags: ["Lex", "Yacc", "MIPS"],
  },
  {
    name: "Online Stock Predictor",
    kind: "Machine learning",
    url: "https://github.com/mradul-001/nse-stock-predictor",
    text: "An LSTM inside a rolling regressor, so the model keeps learning from every new closing price. It predicts live close prices for NSE-listed stocks, served through a Streamlit app.",
    tags: ["PyTorch", "Streamlit"],
  },
  {
    name: "NSS Volunteer App",
    kind: "Mobile app",
    url: "https://play.google.com/store/apps/details?id=com.nssiitb.app",
    text: "The app 450+ NSS IIT Bombay volunteers use for registration, attendance, progress and events, with separate roles for volunteers and admins. Built in Flutter with an Express and SQL backend by a team of four.",
    tags: ["Flutter", "Express", "SQL"],
  },
  {
    name: "Git from Scratch",
    kind: "Systems",
    url: "https://github.com/mradul-001/git-from-scratch",
    text: "Git's core rebuilt from scratch in Python: a SHA-1 content-addressed object store, a staging index and commits linked to their parents. A small CLI adds log and branches on top.",
    tags: ["Python", "SHA-1"],
  },
];
