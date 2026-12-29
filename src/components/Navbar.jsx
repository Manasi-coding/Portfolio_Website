import { RESUME_URL } from '../data';
import { useEffect, useRef, useState } from 'react';
import { FileText, X } from 'lucide-react';
import './Navbar.css';

const sections = ['bio', 'stack', 'experience', 'selected work', 'credentials', 'contact'];

function ResumeChip() {
  const [state, setState] = useState('idle');
  const opening = state === 'hover';
  const blocked = state === 'blocked';

  function finishOpening() {
    setState('idle');
    const tab = window.open('about:blank', '_blank');
    if (!tab) {
      // Some browsers require a fresh click after the delayed animation.
      setState('blocked');
      return;
    }
    tab.opener = null;
    tab.location.replace(RESUME_URL);
  }

  return (
    <a className="resume-download" href={RESUME_URL} target="_blank" rel="noopener noreferrer" onClick={() => setState('idle')}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse' && state === 'idle') setState('hover');
      }}
      onPointerLeave={() => {
        if (state === 'hover') setState('idle');
      }}
      aria-label={blocked ? 'Pop-up blocked. Click to open résumé in a new tab' : 'Open résumé in a new tab'} aria-busy={opening}>
      <span className="resume-chip" aria-hidden="true">
        {opening && <span className="resume-fill" onAnimationEnd={finishOpening} />}
        <span className="resume-label"><FileText size={15} /> {blocked ? 'Open Resume ↗' : 'Resume'}</span>
      </span>
    </a>
  );
}

export default function Navbar({ active, onSectionOpen, onClose }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const menuId = active ? 'panel-sections' : 'sections';

  useEffect(() => {
    const mobile = matchMedia('(max-width: 900px)');
    const collapse = () => setOpen(false);
    mobile.addEventListener('change', collapse);
    return () => mobile.removeEventListener('change', collapse);
  }, []);

  function collapseMenu() {
    if (open) toggle.current.focus();
    setOpen(false);
  }

  return (
    <nav className="portfolio-bar" aria-label="Portfolio"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          collapseMenu();
        }
      }}>
      <button ref={toggle} aria-controls={menuId} aria-expanded={open} className="menu-toggle"
        onClick={() => setOpen(!open)}>{open ? 'Hide menu' : 'Menu'}</button>
      {open && <div className="menu-shade" onPointerDown={e => e.preventDefault()} onClick={collapseMenu} />}
      <ul id={menuId} className={open ? 'expanded' : ''}>
        {sections.map(section => (
          <li key={section}>
            <button aria-current={active === section ? 'page' : undefined}
              onClick={() => { collapseMenu(); onSectionOpen(section); }}>
              {section}
            </button>
          </li>
        ))}
      </ul>
      {active ? (
        <button className="return-gallery" onClick={onClose}>Close <X size={15} /></button>
      ) : (
        <ResumeChip />
      )}
    </nav>
  );
}
