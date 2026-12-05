import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from './Icons';
import { safeHttpUrl } from '../utils/url';
import { percent } from '../utils/normalize';

const HIGHLIGHTED_STATUSES = ['In Progress', 'Completed', 'Live'];

export default function ProjectCard({ project }) {
  const { name, status, description, features, tech, repoUrl, demoUrl } = project;
  const progress = percent(project.progress);
  const repo = safeHttpUrl(repoUrl);
  const demo = safeHttpUrl(demoUrl);
  const statusClass = HIGHLIGHTED_STATUSES.includes(status) ? 'badge badge--active' : 'badge';

  return (
    <article className="card project">
      <header className="project__header">
        <h3>{name}</h3>
        <span className={statusClass}>{status}</span>
      </header>

      <p className="project__description">{description}</p>

      {features.length > 0 ? (
        <ul className="project__features">
          {features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      ) : null}

      {tech.length > 0 ? (
        <ul className="tags" aria-label={`${name} technologies`}>
          {tech.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      ) : null}

      {progress !== null ? (
        <div className="progress">
          <div className="progress__label">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div
            className="progress__track"
            role="progressbar"
            aria-label={`${name} progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-valuetext={`${progress}% complete`}
          >
            <div className="progress__fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      ) : null}

      <footer className="project__links">
        {repo ? (
          <a className="btn btn--outline btn--sm" href={repo} target="_blank" rel="noopener noreferrer">
            <GitHubIcon size={16} />
            View code<span className="sr-only"> for {name}</span>
          </a>
        ) : null}
        {demo ? (
          <a className="btn btn--primary btn--sm" href={demo} target="_blank" rel="noopener noreferrer">
            Live demo<span className="sr-only"> of {name}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : null}
        {!repo && !demo ? <p className="project__nolinks">No public links yet</p> : null}
      </footer>
    </article>
  );
}
