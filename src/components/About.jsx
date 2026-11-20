import { useContent } from '../content/ContentContext';
import SectionHeading from './SectionHeading';

export default function About() {
  const { content } = useContent();
  const { paragraphs, values } = content.about;

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" eyebrow="About" title="A student who learns by building" />
        <div className="about__grid">
          <div className="about__text">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <ul className="values" aria-label="What drives my work">
            {values.map((v) => (
              <li key={v.id} className="values__item">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
