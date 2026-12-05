import { safeEmail, safeHttpUrl } from '../utils/url';

export const urlError = (value) =>
  value && value.trim() && !safeHttpUrl(value) ? 'Enter a full web address, for example https://example.com/your-page' : '';

export const emailError = (value) =>
  value && value.trim() && !safeEmail(value) ? 'Enter a valid email address.' : '';

// Problems that would make something silently not appear on the site.
export function collectIssues(content) {
  const issues = [];
  const { contact, projects } = content;

  if (emailError(contact.email)) issues.push('Contact: the email address is not valid, so it will not be shown.');
  if (urlError(contact.linkedin)) issues.push('Contact: the LinkedIn link is not a valid web address, so it will not be shown.');
  if (urlError(contact.github)) issues.push('Contact: the GitHub link is not a valid web address, so it will not be shown.');

  projects.forEach((p) => {
    const name = p.name || 'Untitled project';
    if (!p.name.trim()) issues.push('A project has no name.');
    if (urlError(p.repoUrl)) issues.push(`${name}: the code link is not a valid web address, so its button is hidden.`);
    if (urlError(p.demoUrl)) issues.push(`${name}: the live demo link is not a valid web address, so its button is hidden.`);
  });

  return issues;
}

// Information the site would like to show but doesn't have yet (not errors).
export function collectMissing(content) {
  const missing = [];
  const { contact, projects } = content;

  if (!contact.email.trim()) missing.push('Email address');
  if (!contact.linkedin.trim()) missing.push('LinkedIn link');
  if (!contact.github.trim()) missing.push('GitHub link');

  const withoutLinks = projects.filter((p) => !safeHttpUrl(p.repoUrl) && !safeHttpUrl(p.demoUrl)).map((p) => p.name || 'Untitled project');
  if (withoutLinks.length) missing.push(`Code or demo links for: ${withoutLinks.join(', ')}`);

  return missing;
}
