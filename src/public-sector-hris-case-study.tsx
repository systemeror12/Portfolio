import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { CaseFor, CaseIron, CaseKind } from "./case-study-iron";
import { InternalLink } from "./navigation";
import "./styles/case-study.css";

const publicSectorCaseStudy = {
  title: "Government Water District HRIS",
  summary:
    "A public sector HRIS, live at the Government Water District, led by attendance integrity and supported by self-service HR workflows.",
  focus: "Attendance integrity",
  evidenceBoundary: "Anonymized public sector client; sanitized reconstruction",
  problem: {
    label: "Problem and constraints",
    title: "Make every punch defensible before anything reads it.",
    description:
      "A water district runs on attendance: reports, overtime, leave, and pass slips all depended on device punches nobody could fully trust. Separate legacy attendance layers disagreed with each other, and fixing a wrong punch had no auditable path. Overtime could only be trusted if a single Authoritative Punch Record sat underneath it, with a reason and an approval behind every Attendance Correction.",
  },
  contribution: {
    label: "Case Study Contribution",
    title:
      "Attendance engine and self-service HR workflows on a five-developer project.",
    description:
      "Jerome wrote most of the attendance, overtime, and Biometric Import code on a five-developer project, from June to October 2026. That work also covered most of Leave Monetization, a rewrite of the HR dashboard, and much of the Government Recruitment Workflow, which restructured the PDS and separated the Plantilla and Job Order appointment tracks, with DTR PDF reporting alongside.",
  },
  decisions: {
    label: "Engineering decisions",
    title: "One punch record, one workflow lifecycle, rules on the server.",
    items: [
      "Keep one Authoritative Punch Record per employee and day. It replaced overlapping attendance layers and removed about 5,500 lines, including layers Jerome had built weeks earlier.",
      "Migrate five ISO Management models (context, risk, EIA, HIRAC, OTP) onto the Unified ISO Workflow, replacing per-model state machines with one auditable lifecycle.",
      "Enforce access on the server, not only in the menus: employees see their own records, and managers see their direct reports.",
    ],
  },
  validation: {
    label: "Validation",
    title: "Verify behavior the way the operation will use it.",
    description:
      "A Playwright suite walks the attendance and self-service flows through the real screens, following the client's acceptance scripts.",
  },
  outcome: {
    label: "Outcome",
    title: "Attendance the district can audit, HR work employees can start themselves.",
    description:
      "The system keeps one Authoritative Punch Record per employee and day, and Biometric Import handles overnight operator shifts that cross midnight. An Attendance Correction needs a reason and a manager's approval, stops if the punch changed in the meantime, and is final once approved. Overtime is checked against that record, and employees file Leave Monetization requests through approval routing. The system is live.",
  },
  technologies: ["Odoo", "Python", "PostgreSQL", "JavaScript", "Playwright"],
};

function NarrativeSection({
  section,
  className = "",
}: {
  section: { label: string; title: string; description: string };
  className?: string;
}) {
  return (
    <section className={`case-section ${className}`}>
      <span className="section-label">{section.label}</span>
      <div>
        <h2>{section.title}</h2>
        <p>{section.description}</p>
      </div>
    </section>
  );
}

function AttendanceFlow() {
  return (
    <figure
      className="case-study-flow"
      role="img"
      aria-label="Sanitized attendance flow"
    >
      <figcaption>
        <span>Reconstructed system flow</span>
        <p>
          Device punches enter through Biometric Import, pass approval-gated
          Attendance Correction, and resolve into the Authoritative Punch
          Record that reports, overtime, and pass slips read from.
        </p>
      </figcaption>
      <div className="flow-lane">
        <div>
          <small>Device record</small>
          <strong>Biometric Import</strong>
          <p>Workbook import through a dedicated adapter.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Approval gate</small>
          <strong>Attendance Correction</strong>
          <p>Needs a reason and approval; final once approved.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Single source</small>
          <strong>Authoritative Punch Record</strong>
          <p>One daily punch record per employee.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Consumers</small>
          <strong>Reports and requests</strong>
          <p>Reports, overtime, and pass slips.</p>
        </div>
      </div>
      <div className="flow-note">
        <LockKeyhole /> Sanitized reconstruction; no client identity or data
        is shown.
      </div>
    </figure>
  );
}

export function PublicSectorHrisCaseStudy() {
  return (
    <>
      <main id="main" tabIndex={-1} className="case-study">
        <section className="case-hero">
          <div>
            <CaseKind id="public-sector-hris" />
            <h1>
              Government Water District
              <br />
              HRIS
            </h1>
            <CaseFor id="public-sector-hris" />
            <p>{publicSectorCaseStudy.summary}</p>
            <InternalLink className="back-link" to="/">
              <ArrowLeft /> Back to home
            </InternalLink>
          </div>
          <div className="case-hero-meta">
            <span>Focus</span>
            <strong>{publicSectorCaseStudy.focus}</strong>
            <span>Evidence boundary</span>
            <strong>{publicSectorCaseStudy.evidenceBoundary}</strong>
          </div>
        </section>
        <NarrativeSection
          section={publicSectorCaseStudy.problem}
          className="case-problem"
        />
        <NarrativeSection
          section={publicSectorCaseStudy.contribution}
          className="contribution"
        />
        <AttendanceFlow />
        <section className="case-section decisions">
          <span className="section-label">
            {publicSectorCaseStudy.decisions.label}
          </span>
          <div>
            <h2>{publicSectorCaseStudy.decisions.title}</h2>
            <ul>
              {publicSectorCaseStudy.decisions.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
        <NarrativeSection
          section={publicSectorCaseStudy.validation}
          className="validation"
        />
        <NarrativeSection
          section={publicSectorCaseStudy.outcome}
          className="outcome"
        />
        <section className="technologies">
          <span className="section-label">Technologies</span>
          <ul>
            {publicSectorCaseStudy.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>
        <CaseIron id="public-sector-hris" />
      </main>
      <footer className="case-footer">
        <InternalLink to="/">
          Return to homepage <ArrowRight />
        </InternalLink>
        <span>Public Sector HRIS Case Study / Sanitized Project Evidence</span>
      </footer>
    </>
  );
}
