import { Mail, ArrowUpRight } from 'lucide-react';
import { useContent } from '../content/ContentContext';
import { getContactLinks } from '../utils/contactLinks';
import { GitHubIcon, LinkedInIcon } from './Icons';
import SectionHeading from './SectionHeading';

const ICONS = { email: Mail, linkedin: LinkedInIcon, github: GitHubIcon };

export default function Contact() {
  const { content } = useContent();
  const links = getContactLinks(content.contact);

  return (
    <section id="contact" className="section section--last" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" eyebrow="Contact" title="Let's connect" intro={content.contact.intro} />

        {links.length > 0 ? (
          <ul className="contact__list">
            {links.map(({ key, label, detail, href, external }) => {
              const Icon = ICONS[key];
              return (
              <li key={key}>
                <a
                  className="card contact__link"
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <Icon size={22} aria-hidden="true" />
                  <span className="contact__text">
                    <span className="contact__label">{label}</span>
                    <span className="contact__detail">{detail}</span>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className="contact__arrow" />
                </a>
              </li>
              );
            })}
          </ul>
        ) : (
          <p className="card contact__empty">Contact links are being added. Please check back soon.</p>
        )}
      </div>
    </section>
  );
}
