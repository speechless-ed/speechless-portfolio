// The sections that exist on the site right now. Each build stage adds to this list;
// navigation and buttons only ever link to sections that are listed here.
export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const hasSection = (id) => SECTIONS.some((s) => s.id === id);
