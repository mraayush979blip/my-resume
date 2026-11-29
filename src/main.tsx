import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import Home from './pages/Home';
import CaseStudy from './pages/CaseStudy';

// block the right-click / long-press menu, copying and image dragging outside form fields
const inField = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest('input, textarea');
document.addEventListener('contextmenu', e => {
  if (!inField(e.target)) e.preventDefault();
});
document.addEventListener('dragstart', e => {
  if (!inField(e.target)) e.preventDefault();
});
document.addEventListener('copy', e => {
  if (!inField(e.target)) e.preventDefault();
});

const root = document.getElementById('root')!;
const slug = root.dataset.project;

createRoot(root).render(<StrictMode>{slug ? <CaseStudy slug={slug} /> : <Home />}</StrictMode>);
