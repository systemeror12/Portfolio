import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { CaseFor, CaseIron, CaseKind } from "./case-study-iron";
import { InternalLink } from "./navigation";
import "./styles/case-study.css";

const brokerageCaseStudy = {
  title: "Brokerage ERP Rebuild",
  summary:
    "Jerome keeps a financial brokerage's live Odoo 10 ERP correct as its Project Maintainer while rebuilding it on Odoo 18 Community with two other developers. The cutover stops rather than load wrong data.",
  focus: "Fail-Closed Cutover",
  evidenceBoundary: "Anonymized financial brokerage; sanitized reconstruction",
  problem: {
    label: "Problem and constraints",
    title: "Move the books without losing a single number.",
    description:
      "The live Odoo 10 ERP carries edits inside Odoo core and runs the brokerage's deals, invoicing, payments, and books. The rebuild targets Odoo 18 Community and leaves core unchanged. Every amount, reconciliation, and document number has to survive the move, and the old system has to stay correct until cutover.",
  },
  contribution: {
    label: "Contribution",
    title: "Project Maintainer of both systems, in a three-developer team.",
    description:
      "Jerome is the Project Maintainer of the live Odoo 10 system and the Odoo 18 rebuild, resolving the issues QA raises against both. Most of the rebuild's merged work is his, but he didn't build every module: two other developers built parts of it, including the first migration scripts. His work falls in four themes.",
  },
  themes: {
    label: "Merged work",
    title: "Four themes, each checked before it counts.",
    items: [
      {
        name: "Fail-Closed Cutover",
        description:
          "Extract, transform, load, and verify. Every record is accounted for, and a skip nobody approved stops the cutover. So does any difference, or a check that can't run. Old entries that can't be posted are set aside for Finance, not forced through. Document numbering stays continuous, and attachments and chatter carry over.",
      },
      {
        name: "Shared Report Design",
        description:
          "The books of accounts, General Ledger, Trial Balance, aged balances, and financial statements share one layout, and their PDF and Excel versions read the same data. Invoices and vouchers still follow the Odoo 10 prints.",
      },
      {
        name: "Accounting correctness",
        description:
          "Withholding counted once, VAT on a payment at each invoice's own rate, the full BIR Form 2307, write-offs across currencies, company boundaries, and payments that post once even when submitted twice. Monthly exchange rates fill themselves in, and accounting is told when one is missing.",
      },
      {
        name: "Delivery environment",
        description:
          "Playwright end-to-end tests, a QA workbook that runs as browser tests, and a per-worktree Odoo setup with its own test database.",
      },
    ],
  },
  liveSystem: {
    label: "On the live Odoo 10 system",
    title: "Keep the old system correct until cutover.",
    description:
      "Withholding tax that follows the ledger through cancellations and corrections, fixes to bill-wise aging and Amount Due, restored invoice prints, and a Trial Balance Excel export.",
  },
  standing: {
    label: "Where it stands",
    title: "Rehearsed, not yet live.",
    description:
      "A full-volume rehearsal passed every reconciliation check against Odoo 10, with known exceptions listed and set aside for Finance. The Odoo 18 system is on a test site and not yet live.",
  },
  technologies: ["Odoo 18", "Odoo 10", "Python", "PostgreSQL", "Playwright"],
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

function CutoverFlow() {
  return (
    <figure
      className="case-study-flow"
      role="img"
      aria-label="Sanitized cutover flow"
    >
      <figcaption>
        <span>Reconstructed system flow</span>
        <p>
          Data leaves Odoo 10 through extract, transform, load, and verify
          before Odoo 18 takes over. Any difference, or any check that can't
          run, stops cutover.
        </p>
      </figcaption>
      <div className="flow-lane">
        <div>
          <small>Live system</small>
          <strong>Odoo 10</strong>
          <p>Edits inside core; kept correct until cutover.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Step one</small>
          <strong>Extract</strong>
          <p>Deals, invoices, payments, and the books.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Step two</small>
          <strong>Transform</strong>
          <p>Onto Odoo 18 Community, with core unchanged.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Step three</small>
          <strong>Load</strong>
          <p>Numbering continuous; attachments and chatter carried over.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Step four</small>
          <strong>Verify</strong>
          <p>Zero differences, or cutover stops.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Rebuilt system</small>
          <strong>Odoo 18</strong>
          <p>Not yet live.</p>
        </div>
      </div>
      <div className="flow-note">
        <LockKeyhole /> Sanitized reconstruction; no client identity or data
        is shown.
      </div>
    </figure>
  );
}

export function BrokerageErpRebuildCaseStudy() {
  return (
    <>
      <main id="main" tabIndex={-1} className="case-study">
        <section className="case-hero">
          <div>
            <CaseKind id="brokerage-erp-rebuild" />
            <h1>
              Brokerage ERP
              <br />
              Rebuild
            </h1>
            <CaseFor id="brokerage-erp-rebuild" />
            <p>{brokerageCaseStudy.summary}</p>
            <InternalLink className="back-link" to="/">
              <ArrowLeft /> Back to home
            </InternalLink>
          </div>
          <div className="case-hero-meta">
            <span>Focus</span>
            <strong>{brokerageCaseStudy.focus}</strong>
            <span>Evidence boundary</span>
            <strong>{brokerageCaseStudy.evidenceBoundary}</strong>
          </div>
        </section>
        <NarrativeSection
          section={brokerageCaseStudy.problem}
          className="case-problem"
        />
        <NarrativeSection
          section={brokerageCaseStudy.contribution}
          className="contribution"
        />
        <CutoverFlow />
        <section className="case-section decisions">
          <span className="section-label">
            {brokerageCaseStudy.themes.label}
          </span>
          <div>
            <h2>{brokerageCaseStudy.themes.title}</h2>
            <ul>
              {brokerageCaseStudy.themes.items.map((theme) => (
                <li key={theme.name}>
                  <strong>{theme.name}:</strong> {theme.description}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <NarrativeSection
          section={brokerageCaseStudy.liveSystem}
          className="live-system"
        />
        <NarrativeSection
          section={brokerageCaseStudy.standing}
          className="standing"
        />
        <section className="technologies">
          <span className="section-label">Technologies</span>
          <ul>
            {brokerageCaseStudy.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>
        <CaseIron id="brokerage-erp-rebuild" />
      </main>
      <footer className="case-footer">
        <InternalLink to="/">
          Return to homepage <ArrowRight />
        </InternalLink>
        <span>Brokerage ERP Rebuild / Sanitized Project Evidence</span>
      </footer>
    </>
  );
}
