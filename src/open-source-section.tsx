import { openSource, openSourceGroups, type OpenSourceGroup } from "./content";
import { useReveal } from "./reveal";
import { StaffDivider } from "./staff-divider";

function Spark() {
  return (
    <svg viewBox="-10 -10 20 20" aria-hidden="true">
      <path d="M0 -10 L1.6 -1.6 L10 0 L1.6 1.6 L0 10 L-1.6 1.6 L-10 0 L-1.6 -1.6 Z" />
    </svg>
  );
}

function Group({ group }: { group: OpenSourceGroup }) {
  return (
    <article className="progress-piece" aria-labelledby={group.id}>
      <p className="progress-status">
        <Spark />
        {group.status}
      </p>
      <h3 id={group.id}>{group.title}</h3>
      {group.contributions.map(({ project, description, link }) => (
        <div className="open-source-item" key={project}>
          <h4>{project}</h4>
          <p>{description}</p>
          <a
            className="progress-link"
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
          >
            {link.text}
          </a>
        </div>
      ))}
    </article>
  );
}

// Upstream Contributions beside the ones still in review, on In Progress'
// plain panels.
export function OpenSourceSection() {
  const heading = useReveal<HTMLDivElement>();
  const pieces = useReveal<HTMLDivElement>();

  return (
    <section className="progress" id="open-source" aria-labelledby="open-source-title">
      <StaffDivider />
      <div className="progress-inner">
        <div ref={heading.ref} className={`progress-heading ${heading.className}`}>
          <h2 id="open-source-title">{openSource.heading}</h2>
          <p>{openSource.intro}</p>
        </div>
        <div ref={pieces.ref} className={`progress-pieces ${pieces.className}`}>
          {openSourceGroups.map((group) => (
            <Group key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
