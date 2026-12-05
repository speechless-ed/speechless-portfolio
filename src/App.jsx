import { useEffect } from 'react';
import { ContentProvider, useContent } from './content/ContentContext';
import { useHashRoute } from './hooks/useHashRoute';
import Site from './Site';
import Admin from './admin/Admin';

function Shell() {
  const route = useHashRoute();
  const { content } = useContent();

  // Keep the browser tab title in step with the content.
  useEffect(() => {
    document.title = route === 'admin' ? 'Editor | Speechless' : content.site.title || 'Speechless';
  }, [route, content.site.title]);

  // When switching between the portfolio and the editor, land at the right place.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const target = route === 'site' && id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route]);

  return route === 'admin' ? <Admin /> : <Site />;
}

export default function App() {
  return (
    <ContentProvider>
      <Shell />
    </ContentProvider>
  );
}
