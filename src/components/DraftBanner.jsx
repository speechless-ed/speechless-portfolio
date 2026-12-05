import { useContent } from '../content/ContentContext';

// Shown only on the owner's browser when an unpublished local draft is being previewed.
export default function DraftBanner() {
  const { dirty, discardDraft } = useContent();
  if (!dirty) return null;

  return (
    <div className="draft-banner" role="status">
      <div className="container draft-banner__inner">
        <p>Previewing your unpublished draft. Visitors still see the published version.</p>
        <div className="draft-banner__actions">
          <a href="#/admin">Open editor</a>
          <button type="button" onClick={discardDraft}>
            Discard draft
          </button>
        </div>
      </div>
    </div>
  );
}
