import {
  aiCaseStudyPath,
  brokerageErpRebuildCaseStudyPath,
  caseStudyPath,
  paymentProviderCaseStudyPath,
  publicSectorCaseStudyPath,
} from "./routes";

export type WorkCase = {
  id: string;
  numeral: string;
  kind: string;
  title: string;
  for: string;
  // Who the system served, named under the rose window as its pane lights.
  served: string;
  // The records the case carries, written around the rim of its pane.
  records: string;
  note?: string;
  problem: string;
  built: string;
  fits: string;
  holds: string;
  changed: string;
  keyIdeas: string[];
  path: string;
};

export const work = {
  heading: "Four systems, and who they were for.",
  intro:
    "One window, four panes. As you read, each one lights for the people it was built for. Most of it was built with a team, so I've said which parts were mine. Client names stay private.",
  labels: {
    built: "What I built",
    fits: "How it fits",
    holds: "The line it holds",
    changed: "What changed",
    keyIdeas: "Key ideas",
  },
  readMore: "Read the full case study",
  servedBy: "for",
};

export const workCases: WorkCase[] = [
  {
    id: "multi-company-hris",
    numeral: "I",
    kind: "Lead case study",
    title: "Multi-Company HRIS",
    for: "for HR and payroll teams at multiple legal companies, now sharing one platform",
    served: "HR and payroll teams",
    records: "attendance · overtime · leave · payroll rules",
    problem:
      "Several legal companies were running HR and payroll by hand, in disconnected pieces. They needed one approved flow.",
    built:
      "Most of the payroll work, the approval dashboard, a large share of Attendance, and part of Recruitment. I was the largest contributor on a cross-functional team.",
    fits: "One shared Odoo deployment feeds approved attendance, overtime, and leave into Custom Payroll, where every payslip calculation can be traced back.",
    holds:
      "Each company keeps its own permissions and Philippine Payroll Rules, even on the shared platform.",
    changed:
      "Manual HR and payroll work became one approved path from attendance to payslip, checked before rollout against representative scenarios, HR's manual calculations, edge cases, and client acceptance.",
    keyIdeas: [
      "Philippine Payroll Rules",
      "Payroll Input",
      "Payroll Validation",
    ],
    path: caseStudyPath,
  },
  {
    id: "payment-provider",
    numeral: "II",
    kind: "Integration case study",
    title: "Payment Provider Module",
    for: "for customers at checkout, who should only ever be charged once",
    served: "customers at checkout",
    records: "checkout · webhook · reference · one charge",
    problem:
      "The client's required regional payment provider had no Odoo integration, for either e-commerce or e-learning checkout.",
    built:
      "A complete Odoo extension modeled on the native provider modules: checkout, the return from the provider's page, the webhook, and transaction-state mapping.",
    fits: "A webhook's reference is matched to its Odoo transaction, and its status is mapped onto Odoo's own payment states, which ignore a repeat.",
    holds:
      "An unknown reference or status never counts as paid. A webhook that arrives twice can't fulfill an order twice.",
    changed:
      "Customers pay with the required provider directly in Odoo e-commerce and e-learning checkout, with duplicate-safe transaction updates.",
    keyIdeas: [
      "Payment Webhook",
      "Idempotent Payment Update",
      "Payment Outcome",
    ],
    path: paymentProviderCaseStudyPath,
  },
  {
    id: "ai-odoo-rnd",
    numeral: "III",
    kind: "AI research and development",
    title: "Access-Scoped Retrieval",
    for: "for employees asking questions, who should only see what they're allowed to",
    served: "employees asking questions",
    records: "question · access rules · records · answer",
    note: "An internal prototype. It proved the idea works. It was never a production deployment.",
    problem:
      "Could a chatbot answer from real Odoo business records without crossing anyone's access boundaries? The company wanted to find out.",
    built:
      "A working internal prototype covering retrieval, conversational flows, privacy boundaries, external AI integration, and failure handling.",
    fits: "A RAG pipeline uses OpenAI embedding vectors to find relevant records, then grounds the answer in them.",
    holds:
      "Odoo access rules apply before retrieval. If no authorized record supports an answer, it says so and points to HR instead of guessing.",
    changed:
      "The prototype completed every agreed end-to-end chatbot scenario: an R&D success, not a client launch.",
    keyIdeas: [
      "Odoo-Grounded Answer",
      "Access-Scoped Retrieval",
      "Ungrounded Fallback",
    ],
    path: aiCaseStudyPath,
  },
  {
    id: "public-sector-hris",
    numeral: "IV",
    kind: "Public sector case study",
    title: "Government Water District HRIS",
    for: "for the staff whose leave, overtime, and pass slips all hang on one punch",
    served: "the water district's staff",
    records: "punch · import · correction · one record",
    problem:
      "A government water district couldn't fully trust its device punches, and its reports, overtime, leave, and pass slips all depended on them.",
    built:
      "Most of the attendance, overtime, and Biometric Import code on a five-developer project, from June to October 2026. Also most of Leave Monetization, a rewrite of the HR dashboard, and much of recruitment.",
    fits: "Each attendance day has a single Authoritative Punch Record, fed by Biometric Import, including overnight shifts. It replaced overlapping layers, including ones I had built weeks earlier.",
    holds:
      "A correction needs a reason and a manager's approval. If the punch changed in the meantime, approval stops. Once approved, it's final.",
    changed:
      "Auditable attendance, overtime checked against the punch record, and self-service Leave Monetization with approval routing. It's live at the district.",
    keyIdeas: [
      "Authoritative Punch Record",
      "Attendance Correction",
      "Biometric Import",
      "Unified ISO Workflow",
    ],
    path: publicSectorCaseStudyPath,
  },
];

export type AlsoBuiltPiece = {
  id: string;
  status: string;
  title: string;
  description: string;
  mine: string;
};

// Client systems without a case study. None is proven live, so none says so.
export const alsoBuilt = {
  heading: "Also built.",
  intro:
    "Three more client systems from the last few years, and which part of each was mine. Client names stay private.",
  mine: "My part",
};

export const alsoBuiltPieces: AlsoBuiltPiece[] = [
  {
    id: "memorial-park-receivables",
    status: "Odoo 15 · 2024 to 2026",
    title: "Memorial Park Receivables",
    description:
      "Contracts for a memorial park, from down payment through installments, perpetual care, and penalties. Moving contracts to equal installments left every posted invoice untouched.",
    mine: "Principal developer for two years, before handing it over.",
  },
  {
    id: "e-learning-platform",
    status: "Odoo 18 · 2025 to 2026",
    title: "E-Learning Platform",
    description:
      "Paid online courses for exam reviewees. A dean sees only their own school's students, and the server enforces it, not the screen.",
    mine: "Main contributor on a team: payments, single active sessions, and the backend of the deans' dashboard.",
  },
  {
    id: "school-canteen-till",
    status: "Odoo 17 · 2024 to 2025",
    title: "School Canteen Till",
    description:
      "A point of sale where students pay by tapping an ID card. Every purchase, top-up, refund, and adjustment lands in one balance ledger.",
    mine: "Main developer: the ledger, top-ups, and the live balance at the till.",
  },
];

export type InProgressPiece = {
  id: string;
  status: string;
  title: string;
  for: string;
  role: string;
  owns: string;
  holds: string;
  keyIdeas: string[];
  path?: string;
};

export const inProgress = {
  heading: "In progress.",
  intro:
    "Three systems I'm working on now. None is live yet, so instead of a result, each shows what I own and the line it holds.",
  labels: {
    role: "Role",
    owns: "What I own",
    holds: "The line it holds",
    keyIdeas: "Key ideas",
    readMore: "Read the full case study",
  },
};

export const inProgressPieces: InProgressPiece[] = [
  {
    id: "brokerage-erp-rebuild",
    status: "Odoo 10 live, maintained by me · Odoo 18 rebuild on a test site",
    title: "Brokerage ERP Rebuild",
    for: "for a financial brokerage's accounting team, whose books have to balance before and after the move",
    role: "Project Maintainer and main contributor, with two other developers",
    owns: "The Odoo 10 → 18 cutover, one report design shared by PDF and Excel, withholding and VAT on payments, and the test and dev setup. I also keep the live Odoo 10 system correct while we rebuild it.",
    holds:
      "Cutover stops if a check can't run or an amount differs. A full-volume rehearsal passed every reconciliation check against Odoo 10, with known exceptions listed and set aside for Finance.",
    keyIdeas: ["Fail-Closed Cutover", "Shared Report Design"],
    path: brokerageErpRebuildCaseStudyPath,
  },
  {
    id: "training-registration-platform",
    status: "In development",
    title: "Training Registration Platform",
    for: "for people registering for a training organization's courses",
    role: "Main developer since 2024",
    owns: "Member-rate eligibility and membership review, registration identity locked to the signed-in account, training agreements and evaluations, and browser tests for the flows.",
    holds:
      "A non-member can't register at the member rate, and the rate is checked again and locked at payment. A disputed membership goes to review before it counts.",
    keyIdeas: ["Member Rate Eligibility", "Locked Registration Identity"],
  },
  {
    id: "government-registry-reader",
    status: "In development",
    title: "Government Registry Reader",
    for: "for a government office, whose scanned records have to become data its staff can check",
    role: "Sole developer",
    owns: "Two offline readers. One lines up the form and reads its typed fields with OpenCV and Tesseract. The other runs a vision model on a local machine. Both export in the format the office's own system imports.",
    holds:
      "No page goes to a cloud model. Doubtful fields are flagged, and pages that can't be read go to a person.",
    keyIdeas: ["Local Vision Model", "Flagged for Review"],
  },
];

export type OpenSourceGroup = {
  id: string;
  status: string;
  title: string;
  contributions: {
    project: string;
    description: string;
    link: { text: string; label: string; href: string };
  }[];
};

// Merged and In review stay apart: an open pull request is never a result.
// Recheck both against GitHub before a release.
export const openSource = {
  heading: "In the open.",
  intro:
    "What I've sent to other people's open source projects. Merged means a maintainer took it. The rest is still waiting for one.",
};

export const openSourceGroups: OpenSourceGroup[] = [
  {
    id: "open-source-merged",
    status: "Accepted by the maintainers",
    title: "Merged",
    contributions: [
      {
        project: "AIRI",
        description:
          "An avatar with more than 64 clipping masks crashed this AI companion app. I reported the bug, then fixed it: the renderer now adds a mask texture for every 64 masks, and smaller avatars render as before.",
        link: {
          text: "Pull request 3641",
          label: "Open the merged AIRI pull request",
          href: "https://github.com/moeru-ai/airi/pull/3641",
        },
      },
      {
        project: "ml4w-lightcrimson-dotfiles",
        description:
          "My per-workspace wallpaper feature was reworked and merged by the maintainer, crediting @systemeror12 as its original author.",
        link: {
          text: "Pull request 3",
          label: "Open the merged ml4w-lightcrimson-dotfiles pull request",
          href: "https://github.com/yurihikari/ml4w-lightcrimson-dotfiles/pull/3",
        },
      },
    ],
  },
  {
    id: "open-source-in-review",
    status: "Open as of December 2026",
    title: "In review",
    contributions: [
      {
        project: "Caelestia shell",
        description:
          "One feature and eight fixes for the desktop shell I use. The feature gives each workspace its own wallpaper. The fixes include a dead network drive that froze the shell, and a freeze when audio stopped arriving.",
        link: {
          text: "Pull requests to Caelestia",
          label: "Open my pull requests to the Caelestia shell",
          href: "https://github.com/caelestia-dots/shell/pulls?q=is%3Apr+author%3Asystemeror12",
        },
      },
      {
        project: "AIRI",
        description:
          "Five more fixes, including a chosen voice that vanished when the login refreshed, wake-word listening that could stay stuck on, and voice interruptions that made every later prompt longer.",
        link: {
          text: "Pull requests to AIRI",
          label: "Open my pull requests to AIRI",
          href: "https://github.com/moeru-ai/airi/pulls?q=is%3Apr+author%3Asystemeror12",
        },
      },
    ],
  },
];

export const method = {
  heading: "How I start on a system I've never seen.",
  intro:
    "Four notes, always in this order: find out what has to stay true when data crosses from one team, company, or system to the next.",
};

export const methodSteps = [
  {
    number: "one",
    title: "Trace the operation",
    description:
      "Start with the people, records, approvals, and outcomes the system has to support.",
  },
  {
    number: "two",
    title: "Define the boundaries",
    description:
      "Make permissions, company rules, external ownership, and confidentiality explicit.",
  },
  {
    number: "three",
    title: "Design the failure path",
    description:
      "Treat retries, invalid state, missing context, and what the customer sees as real behavior.",
  },
  {
    number: "four",
    title: "Validate the result",
    description:
      "Check the finished flow against representative scenarios and what the operation expects.",
  },
];

export const hero = {
  name: "Jerome Mendoza",
  role: "platform engineer in the Philippines",
  title: "Every record ends with",
  titleEmphasis: "a\u00a0person.",
  lede: "A punch at the gate. An overtime request. A payment webhook at 25:00. Somewhere down the line, someone gets paid, or doesn't. I build and maintain the HR, payroll, payment, and accounting systems that make sure they do.",
  workAction: "See the work",
  emailAction: "Email me",
  email: "mendozajeromevrixen@gmail.com",
};

export const afterHours = {
  heading: "After hours.",
  intro:
    "What I build when nobody's asked me to. One is still taking shape, one is in testing, and one is the desktop I'm typing this on.",
  lingkod: {
    status: "In development, public repository",
    title: "Lingkod HR",
    description:
      "An HR information system for Philippine government agencies. Positions, personnel records, recruitment, attendance, leave, and overtime are built. Payroll is still in progress, and it stops rather than guess when a rule has no official source.",
    stackLabel: "Tech stack",
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "Playwright",
    ],
    repository: {
      name: "Lingkod HR",
      label: "Open the Lingkod HR repository",
      href: "https://github.com/systemeror12/lingkod-hr",
    },
  },
  campus: {
    status: "In QA testing, public repository",
    title: "Campus Attendance",
    description:
      "A from-scratch Rust rewrite of a face recognition attendance system I helped build in college. It runs on an ordinary CPU, queues check-ins when the network drops, and deletes a visitor's face data when they withdraw consent.",
    stackLabel: "Tech stack",
    stack: [
      "Rust",
      "React",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "ONNX Runtime",
      "Docker",
    ],
    repository: {
      name: "Campus Attendance",
      label: "Open the Campus Attendance repository",
      href: "https://github.com/systemeror12/face-recog",
    },
  },
  desktop: {
    status: "Actively maintained fork",
    title: "Caelestia-Xenrya",
    description:
      "The Hyprland desktop I'm on every day. I moved to it because its shell is built entirely in Quickshell, which makes my own changes easier to add and the desktop easier to use.",
    upstream: {
      heading: "From upstream",
      body: "The dotfiles, CLI, and shell, and their design. They aren't mine.",
    },
    mine: {
      heading: "Mine",
      body: "A wallpaper for each workspace, on the desktop, lock screen, and launcher, and an isolated session for testing changes safely.",
    },
    repositoriesLabel: "Caelestia-Xenrya repositories",
    repositories: [
      {
        name: "Shell",
        label: "Open the Caelestia-Xenrya shell",
        href: "https://github.com/systemeror12/caelestia-shell-xenrya",
      },
    ],
    previously: "Previously: dots-hyprland",
  },
  tools: {
    heading: "Tools I use",
    label: "Tools I Use",
    intro: "Not my projects. Just always open.",
    // Claude Code, Codex, and OpenCode share a plaque, because one line
    // describes all three.
    plaques: [
      {
        tools: [
          { name: "T3 Code", href: "https://github.com/pingdotgg/t3code" },
        ],
        description:
          "The workspace where my agent threads, worktrees, and pull requests live.",
      },
      {
        tools: [
          {
            name: "Claude Code",
            href: "https://github.com/anthropics/claude-code",
          },
          { name: "Codex", href: "https://github.com/openai/codex" },
          { name: "OpenCode", href: "https://github.com/anomalyco/opencode" },
        ],
        description: "The coding agents I run inside it, picked per task.",
      },
      {
        tools: [
          {
            name: "Hermes Agent",
            href: "https://github.com/NousResearch/hermes-agent",
          },
        ],
        description:
          "My personal assistant: it flags emails that need a reply and summarizes issues once they're finished.",
      },
    ],
  },
};

export const contact = {
  heading: "If people depend on what you're building, I'd like to help.",
  body: "I'm looking for platform engineering roles in the Philippines, where integration judgment and getting the details right matter.",
  email: hero.email,
  links: [
    { label: "GitHub", href: "https://github.com/systemeror12" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jerome-vrixen-mendoza-59b927293/",
    },
  ],
  footer: { name: "Jerome Mendoza", line: "Made at 25:00, Manila" },
};

// The platform-depth claims no case study makes, carried over from the old
// Capabilities section.
export const methodDepth = {
  lead: "Odoo is my deepest platform. The engineering practice is broader.",
  detail:
    "Inside Odoo, that means its ORM and OWL. Around it, Linux, Docker, Bash, and Git.",
};
