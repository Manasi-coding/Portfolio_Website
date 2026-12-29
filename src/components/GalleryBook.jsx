import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { GALLERY_ITEMS, CREDENTIALS, EXPERIENCE } from '../data';
import { BioContent, StackContent, ContactContent, ExperienceContent } from './SectionPanel';
import './GalleryBook.css';

const allEntries = [
  ...GALLERY_ITEMS,
  ...EXPERIENCE.filter(role => role.id === 'vjti-intern'),
  { id: 'bio', title: 'Bio', content: <BioContent /> },
  { id: 'stack', title: 'Stack', content: <StackContent /> },
  { id: 'experience', title: 'Experience', content: <ExperienceContent /> },
  ...CREDENTIALS,
  { id: 'contact', title: 'Contact', content: <ContactContent /> },
];
const number = n => String(n).padStart(2, '0');

function HighlightedText({ text }) {
  return text.split('**').map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part);
}

function Details({ entry }) {
  if (entry.content) return entry.content;
  return (
    <>
      <h2>{entry.title}</h2>
      {(entry.issuer || entry.organisation) && <p>{entry.issuer || entry.organisation}</p>}
      {entry.credentialId && <p>Credential ID: {entry.credentialId}</p>}
      {entry.outcomes && <div className="book-stack"><h3>Learning Outcomes</h3><p>{entry.outcomes}</p></div>}
      {entry.points && (
        <ul className="book-points">
          {entry.points.map(point => <li key={point}><HighlightedText text={point} /></li>)}
        </ul>
      )}
      {entry.results && <div className="book-stack"><h3>Results</h3><p><HighlightedText text={entry.results} /></p></div>}
      {entry.stack && (
        <div className="book-stack">
          <h3>{entry.stackLabel || 'Technologies'}</h3>
          <p>{entry.stack.join(' · ')}</p>
        </div>
      )}
      {(entry.github || entry.portal || entry.verification) && (
        <div className="book-actions">
          <a className="book-link" href={entry.github || entry.portal || entry.verification} target="_blank" rel="noopener noreferrer">
            {entry.github ? 'GitHub' : entry.portal ? 'Project portal' : 'View Certificate'} ↗
          </a>
          {entry.deploymentPending && <span>Vercel · Coming Soon</span>}
        </div>
      )}
    </>
  );
}

export default function GalleryBook({ book, onClose }) {
  const entries = book.section === 'experience' ? EXPERIENCE :
    book.ids ? allEntries.filter(entry => book.ids.includes(entry.id)) : allEntries;
  const dialog = useRef(null);
  const animations = useRef([]);
  const closing = useRef(false);
  const [index, setIndex] = useState(() => entries.findIndex(item => item.id === book.id));
  const entry = entries[index];
  const art = entry.issuer || book.section === 'experience' ? null : book.artwork[entry.art || entry.id];
  const category = entry.issuer ? 'Credentials' : entry.organisation ? 'Experience'
    : entry.stack ? 'Selected work' : 'Portfolio';

  useLayoutEffect(() => {
    const panel = dialog.current;
    panel.showModal();
    const spread = panel.querySelector('.book-spread');
    const bounds = spread.getBoundingClientRect();
    const from = book.origin;
    const dx = from.x + from.width / 2 - bounds.x - bounds.width / 2;
    const dy = from.y + from.height / 2 - bounds.y - bounds.height / 2;
    const singlePage = panel.classList.contains('text-only-book') || matchMedia('(max-width: 700px)').matches;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tracks = [];
    // Hold every track until the same endpoint so reversing preserves the sequence.
    const total = reduced ? 100 : singlePage ? 820 : 1005;
    function animate(element, frames, duration, delay = 0) {
      tracks.push(element.animate(frames, { duration, delay, endDelay: total - duration - delay, fill: 'both', easing: 'cubic-bezier(.22,.68,.18,1)' }));
    }
    animate(panel, [{ opacity: 0 }, { opacity: 1 }], reduced ? 100 : 380);
    if (!reduced) {
      const scale = Math.min(.8, from.width / bounds.width * (singlePage ? 1 : 2));
      animate(spread, [
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')' },
        { transform: 'translate(0,0) scale(1)' },
      ], 820);
      if (!singlePage) {
        // The closed cover occupies the right half. Center it until the spine opens.
        animate(panel.querySelector('.book-binding'), [
          { transform: 'translateX(-25%)' }, { transform: 'translateX(0)' },
        ], 760, 150);
        animate(panel.querySelector('.book-leaf'), [
          { transform: 'rotateY(180deg)' }, { transform: 'rotateY(0deg)' },
        ], 850, 155);
      }
      animate(panel.querySelector('.book-copy'), [
        { opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' },
      ], 400, singlePage ? 220 : 350);
      // Fade the single perimeter in only as the cover finishes opening.
      animate(panel.querySelector('.book-rim'), [{ opacity: 0 }, {}], 210, singlePage ? 420 : 795);
      animate(panel.querySelector('.book-controls'), [{ opacity: 0 }, { opacity: 1 }], 320, 470);
    }
    animations.current = tracks;
    return () => {
      tracks.forEach(track => track.cancel());
      panel.close();
    };
  }, [book]);

  function close() {
    if (closing.current) return;
    closing.current = true;
    const tracks = animations.current;
    for (const track of tracks) {
      track.reverse();
      track.playbackRate = -1.55;
    }
    Promise.all(tracks.map(track => track.finished)).then(onClose).catch(() => {});
  }

  function turn(step) {
    if (!closing.current) setIndex(i => (i + step + entries.length) % entries.length);
  }

  return (
    <dialog ref={dialog} data-entry={entry.id} className={!art ? "book-dialog text-only-book" : "book-dialog"} aria-label={entry.title}
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') turn(-1);
        if (event.key === 'ArrowRight') turn(1);
      }}>
      <button className="book-close" onClick={close} aria-label="Close book">{book.section ? "Back to " + book.section : "Close"} <X size={16} /></button>
      <div className="book-spread">
        <div className="book-binding">
          <span className="book-rim" aria-hidden="true" />
          {art && (
            <div className="book-photo">
              <img key={art} src={art} alt="" />
            </div>
          )}
          <div className="book-leaf">
            {art && <div className="book-cover" style={{ backgroundImage: 'url(' + art + ')' }} />}
            <div className="book-paper">
              <div className="book-copy">
                <article key={entry.id} aria-live="polite" tabIndex={0}>
                  <div className="book-meta">
                    <span>{category}</span>
                    {entry.date && entry.date !== 'TBD' && <span>{entry.date}</span>}
                  </div>
                  <Details entry={entry} />
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
      <nav className="book-controls" aria-label="Browse portfolio">
        <button onClick={() => turn(-1)}><ArrowLeft size={15} /> Previous</button>
        <span>{number(index + 1)} &nbsp; / &nbsp; {number(entries.length)}</span>
        <button onClick={() => turn(1)}>Next <ArrowRight size={15} /></button>
      </nav>
    </dialog>
  );
}
