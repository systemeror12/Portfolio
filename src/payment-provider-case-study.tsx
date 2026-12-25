import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { CaseFor, CaseIron, CaseKind } from "./case-study-iron";
import { InternalLink } from "./navigation";
import "./styles/case-study.css";

const paymentProviderCaseStudy = {
  title: "Payment Provider Module",
  summary:
    "A complete Odoo payment-provider extension that made a client-required Regional Payment Provider available in e-commerce and e-learning checkout, with duplicate-safe transaction updates.",
  focus: "Integration reliability",
  evidenceBoundary: "Regional provider; no client, code, or credentials",
  problem: {
    label: "Problem and constraints",
    title: "Make an unsupported checkout provider dependable.",
    description:
      "The client required a Regional Payment Provider that had no native Odoo integration for e-commerce or e-learning checkout. The connector had to fit Odoo's payment lifecycle while accepting that final payment status arrives from an external system and its server-to-server notification can be repeated.",
  },
  contribution: {
    label: "Jerome's responsibility",
    title: "Build the payment-provider extension from checkout to state mapping.",
    description:
      "Jerome built the Payment Provider Module as a complete Odoo extension, modeled on native provider modules and adapted to the Regional Payment Provider's API. The work included checkout behavior, transaction-reference matching, webhook handling, and mapping provider results into Odoo transaction states.",
  },
  decisions: {
    label: "Engineering decisions",
    title: "Expect the webhook to arrive more than once.",
    items: [
      "Expose the Regional Payment Provider through an Odoo payment-provider module instead of treating checkout as a separate API script.",
      "Match every Payment Webhook to an existing Odoo transaction by its reference, and refuse one that matches nothing.",
      "Map the provider's statuses onto Odoo's own payment states. Those states make each change an Idempotent Payment Update, so a repeated webhook can't duplicate payment or fulfillment.",
    ],
  },
  validation: {
    label: "Validation and failure handling",
    title: "Only a known status on a known order counts.",
    description:
      "The Payment Provider Module handled the provider's externally observable outcomes: pending, successful, failed, and cancelled. It retained the provider reference, mapped each result to the corresponding Odoo transaction state, and produced an appropriate customer-facing result. An unmatched reference changed nothing, an unknown status became an error, and repeated delivery remained safe.",
  },
  outcome: {
    label: "Integration Outcome",
    title: "The required checkout, with duplicate-safe updates.",
    description:
      "Integration Outcome: customers could pay through the client's required Regional Payment Provider directly within Odoo e-commerce and e-learning checkout, with duplicate-safe transaction updates. The case states the delivered checkout capability without estimating commercial impact or system speed.",
  },
  technologies: ["Odoo", "Python", "PostgreSQL", "REST API"],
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

function PaymentFlow() {
  return (
    <figure
      className="case-study-flow payment-flow"
      aria-labelledby="payment-flow-title"
      aria-describedby="payment-flow-description"
    >
      <figcaption>
        <span id="payment-flow-title">Reconstructed payment flow</span>
        <p id="payment-flow-description">
          The Regional Payment Provider reports an outcome to the Payment
          Provider Module. A Payment Webhook is matched to its Odoo
          transaction before an Idempotent Payment Update records the Payment
          Outcomes.
        </p>
      </figcaption>
      <div className="flow-lane payment-flow-lane">
        <div>
          <small>External checkout option</small>
          <strong>Regional Payment Provider</strong>
          <p>Selected through Odoo checkout.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Odoo extension</small>
          <strong>Payment Provider Module</strong>
          <p>Creates and tracks the transaction.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Server-to-server notification</small>
          <strong>Payment Webhook</strong>
          <p>Matched to its transaction by reference.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Duplicate-safe state change</small>
          <strong>Idempotent Payment Update</strong>
          <p>Odoo's payment states ignore repeats.</p>
        </div>
        <ArrowRight />
        <div>
          <small>Customer-visible state</small>
          <strong>Payment Outcomes</strong>
          <p>Pending, successful, failed, or cancelled.</p>
        </div>
      </div>
      <div className="flow-note">
        <LockKeyhole /> Sanitized reconstruction; no provider brand, client
        identity, private code, or credentials are shown.
      </div>
    </figure>
  );
}

export function PaymentProviderCaseStudy() {
  return (
    <>
      <main id="main" tabIndex={-1} className="case-study">
        <section className="case-hero">
          <div>
            <CaseKind id="payment-provider" />
            <h1>{paymentProviderCaseStudy.title}</h1>
            <CaseFor id="payment-provider" />
            <p>{paymentProviderCaseStudy.summary}</p>
            <InternalLink className="back-link" to="/">
              <ArrowLeft /> Back to home
            </InternalLink>
          </div>
          <div className="case-hero-meta">
            <span>Focus</span>
            <strong>{paymentProviderCaseStudy.focus}</strong>
            <span>Evidence boundary</span>
            <strong>{paymentProviderCaseStudy.evidenceBoundary}</strong>
          </div>
        </section>
        <NarrativeSection
          section={paymentProviderCaseStudy.problem}
          className="case-problem"
        />
        <NarrativeSection
          section={paymentProviderCaseStudy.contribution}
          className="contribution"
        />
        <PaymentFlow />
        <section className="case-section decisions">
          <span className="section-label">
            {paymentProviderCaseStudy.decisions.label}
          </span>
          <div>
            <h2>{paymentProviderCaseStudy.decisions.title}</h2>
            <ul>
              {paymentProviderCaseStudy.decisions.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
        <NarrativeSection
          section={paymentProviderCaseStudy.validation}
          className="validation"
        />
        <NarrativeSection
          section={paymentProviderCaseStudy.outcome}
          className="outcome"
        />
        <section className="technologies">
          <span className="section-label">Technologies</span>
          <ul>
            {paymentProviderCaseStudy.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>
        <CaseIron id="payment-provider" />
      </main>
      <footer className="case-footer">
        <InternalLink to="/">
          Return to homepage <ArrowRight />
        </InternalLink>
        <span>Payment Provider Module / Sanitized Project Evidence</span>
      </footer>
    </>
  );
}
