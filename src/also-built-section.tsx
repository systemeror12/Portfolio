import { alsoBuilt, alsoBuiltPieces } from "./content";
import { useReveal } from "./reveal";
import { StaffDivider } from "./staff-divider";

// Client systems without a case study, on In Progress' plain panels.
export function AlsoBuiltSection() {
  const heading = useReveal<HTMLDivElement>();
  const pieces = useReveal<HTMLDivElement>();

  return (
    <section className="progress" id="also-built" aria-labelledby="also-built-title">
      <StaffDivider />
      <div className="progress-inner">
        <div ref={heading.ref} className={`progress-heading ${heading.className}`}>
          <h2 id="also-built-title">{alsoBuilt.heading}</h2>
          <p>{alsoBuilt.intro}</p>
        </div>
        <div
          ref={pieces.ref}
          className={`progress-pieces also-built-pieces ${pieces.className}`}
        >
          {alsoBuiltPieces.map((piece) => (
            <article className="also-built-piece" key={piece.id} aria-labelledby={piece.id}>
              <p className="also-built-status">{piece.status}</p>
              <h3 id={piece.id}>{piece.title}</h3>
              <p>{piece.description}</p>
              <h4>{alsoBuilt.mine}</h4>
              <p>{piece.mine}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
