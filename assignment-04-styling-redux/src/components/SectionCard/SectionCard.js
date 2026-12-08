import './SectionCard.css';

/**
 * SectionCard — a layout wrapper demonstrating composition via `children`.
 */
function SectionCard({ step, title, description, children }) {
  const headingId = `section-${step}`;

  return (
    <section className="section-card" aria-labelledby={headingId}>
      <header className="section-card__header">
        <span className="section-card__step">{step}</span>
        <div>
          <h2 id={headingId} className="section-card__title">
            {title}
          </h2>
          {description && <p className="section-card__desc">{description}</p>}
        </div>
      </header>
      <div className="section-card__body">{children}</div>
    </section>
  );
}

export default SectionCard;
