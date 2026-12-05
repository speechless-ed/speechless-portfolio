import { useRef, useState } from 'react';
import { ArrowLeft, Download, Eye, RotateCcw, Upload } from 'lucide-react';
import { useContent } from '../content/ContentContext';
import { parseContentFile } from '../utils/normalize';
import { collectIssues, collectMissing } from './validate';
import {
  AboutEditor,
  ContactEditor,
  IdentityEditor,
  JourneyEditor,
  ProjectsEditor,
  SiteEditor,
  SkillsEditor,
} from './sections';

const TABS = [
  { id: 'identity', label: 'Hero and identity', Editor: IdentityEditor },
  { id: 'about', label: 'About', Editor: AboutEditor },
  { id: 'projects', label: 'Projects', Editor: ProjectsEditor },
  { id: 'skills', label: 'Skills', Editor: SkillsEditor },
  { id: 'journey', label: 'Journey', Editor: JourneyEditor },
  { id: 'contact', label: 'Contact', Editor: ContactEditor },
  { id: 'site', label: 'Footer and SEO', Editor: SiteEditor },
  { id: 'publish', label: 'Publish', Editor: null },
];

function downloadContent(content) {
  const blob = new Blob([`${JSON.stringify(content, null, 2)}\n`], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'content.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Admin() {
  const { content, dirty, storageFailed, setContent, discardDraft } = useContent();
  const [tab, setTab] = useState('identity');
  const [notice, setNotice] = useState(null);
  const fileRef = useRef(null);

  const edit = (mutator) => {
    const next = structuredClone(content);
    mutator(next);
    setContent(next);
  };

  const issues = collectIssues(content);
  const missing = collectMissing(content);
  const active = TABS.find((t) => t.id === tab);

  const onExport = () => {
    downloadContent(content);
    setNotice({ type: 'ok', text: 'Downloaded content.json. See the Publish tab for the next steps.' });
  };

  const onDiscard = () => {
    if (window.confirm('Discard your draft and go back to the published content? This cannot be undone.')) {
      discardDraft();
      setNotice({ type: 'ok', text: 'Draft discarded. You are now seeing the published content.' });
    }
  };

  const onImport = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const imported = parseContentFile(await file.text());
      if (window.confirm('Replace your current draft with the content from this file?')) {
        setContent(imported);
        setNotice({ type: 'ok', text: `Imported ${file.name} as your draft.` });
      }
    } catch (error) {
      setNotice({ type: 'error', text: error.message });
    }
  };

  return (
    <div className="admin">
      <header className="admin__bar">
        <div className="container admin__bar-inner">
          <div className="admin__title">
            <a className="admin__back" href="#home">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to site
            </a>
            <h1>Content editor</h1>
          </div>
          <div className="admin__actions">
            <a className="btn btn--outline btn--sm" href="#home">
              <Eye size={16} aria-hidden="true" />
              Preview site
            </a>
            <button type="button" className="btn btn--primary btn--sm" onClick={onExport}>
              <Download size={16} aria-hidden="true" />
              Download content.json
            </button>
          </div>
        </div>
      </header>

      <main className="container admin__main">
        <p className={dirty ? 'status status--draft' : 'status'} role="status">
          {dirty
            ? 'You have unpublished changes. They are saved in this browser only.'
            : 'No unpublished changes. The editor matches the published content.'}
        </p>
        {storageFailed ? (
          <p className="status status--error" role="alert">
            Your browser blocked local saving. Download content.json before leaving this page or you will lose your edits.
          </p>
        ) : null}
        {notice ? (
          <p className={notice.type === 'error' ? 'status status--error' : 'status status--ok'} role="status">
            {notice.text}
          </p>
        ) : null}

        <nav className="admin__tabs" aria-label="Editor sections">
          <ul>
            {TABS.map((t) => (
              <li key={t.id}>
                <button type="button" aria-current={t.id === tab ? 'page' : undefined} onClick={() => setTab(t.id)}>
                  {t.label}
                  {t.id === 'publish' && issues.length > 0 ? <span className="admin__dot" aria-label={` (${issues.length} ${issues.length === 1 ? 'issue' : 'issues'} to fix)`} /> : null}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <section className="panel" aria-label={active.label}>
          {active.Editor ? (
            <active.Editor content={content} edit={edit} />
          ) : (
            <div className="panel__stack">
              <div className="group">
                <h3>How to publish your changes</h3>
                <ol className="steps">
                  <li>Click "Download content.json" (top right).</li>
                  <li>
                    In your project folder, replace <code>src/content/content.json</code> with the downloaded file.
                  </li>
                  <li>Commit and push to GitHub. Vercel rebuilds and deploys automatically, usually within a minute.</li>
                </ol>
                <p className="panel__note">
                  Anyone can open this page, but edits only change the copy saved in their own browser. Visitors cannot change your
                  live site.
                </p>
              </div>

              <div className="group">
                <h3>Check before publishing</h3>
                {issues.length === 0 ? (
                  <p className="panel__note">No problems found.</p>
                ) : (
                  <ul className="checklist checklist--issues">
                    {issues.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                )}
                {missing.length > 0 ? (
                  <>
                    <h4>Still missing (hidden on the site until you add it)</h4>
                    <ul className="checklist">
                      {missing.map((text) => (
                        <li key={text}>{text}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>

              <div className="group">
                <h3>Draft tools</h3>
                <div className="admin__tools">
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => fileRef.current?.click()}>
                    <Upload size={16} aria-hidden="true" />
                    Import content.json
                  </button>
                  <button type="button" className="btn btn--outline btn--sm" onClick={onDiscard}>
                    <RotateCcw size={16} aria-hidden="true" />
                    Discard draft
                  </button>
                  <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} onChange={onImport} aria-label="Import content file" />
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
