import { useContent } from '../content/ContentContext';
import SectionHeading from './SectionHeading';

export default function Journey() {
  const { content } = useContent();

  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeading id="journey-title" eyebrow="Journey" title="My journey so far" />
        <ol className="timeline">
          {content.journey.map((step, i) => (
            <li key={step.id} className="timeline__item">
              <span className="timeline__marker" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="timeline__body">
                {step.period ? <p className="timeline__period">{step.period}</p> : null}
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
