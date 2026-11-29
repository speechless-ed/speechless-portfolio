import { useContent } from '../content/ContentContext';
import SectionHeading from './SectionHeading';

export default function Skills() {
  const { content } = useContent();

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title="What I work with and what I'm learning"
          intro="Current tools and learning areas. A growing list, not a ranking."
        />
        <div className="skills__grid">
          {content.skills.map((group) => (
            <div key={group.id} className="card skills__group">
              <h3>{group.category}</h3>
              <ul className="tags">
                {group.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
