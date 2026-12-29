import Navbar from './Navbar';
import { artwork } from '../galleryLayout';
import { useEffect, useRef } from 'react';
import { GALLERY_ITEMS, EXPERIENCE, STACK, CREDENTIALS, CONTACT, BIO } from '../data';

export default function SectionPanel({ activeSection, onSelect, onOpen, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const panel = dialog.current;
    panel.showModal();
    return () => panel.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={activeSection}
      className="section-panel"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <Navbar active={activeSection} onSectionOpen={onSelect} onClose={onClose} />
      <div className="section-body" key={activeSection}
        onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
        <div className="section-panel-content">
          {activeSection === 'bio' && <BioContent />}
          {activeSection === 'stack' && <StackContent />}
          {activeSection === 'contact' && <ContactContent />}
          {['experience', 'selected work', 'credentials'].includes(activeSection) &&
            <SectionList section={activeSection} onOpen={onOpen} />}
        </div>
      </div>
    </dialog>
  );
}

export function BioContent() {
  return (
    <>
      <h2 className="section-panel-title">Bio</h2>
      <div className="bio-text">
        <p>I’m a third-year Computer Engineering undergraduate at <strong>{BIO.college}</strong>, pursuing an <strong>Honours in Data Science</strong>. My work sits at the intersection of research and engineering, driven by a focus on turning applied machine learning, computer vision, and intelligent systems into practical solutions that hold up beyond a notebook.</p>
        <p>My experience spans federated learning research, robotics, and scalable backend engineering, giving me a full-stack perspective on how complex models become reliable software. I also work extensively with agentic AI workflows and spec-driven development, translating ambitious technical concepts into clean, maintainable systems built for the real world.</p>
        <p><strong>CGPI:</strong> {BIO.cgpi}</p>
        <p><strong>Mentoring:</strong> Full-Stack Mentor at DJS Unicode, guiding approximately 60 students in full-stack development.</p>
      </div>
    </>
  );
}

export function StackContent() {
  return (
    <>
      <h2 className="section-panel-title">Stack</h2>
      {Object.entries(STACK).map(([group, items]) => (
        <div key={group} className="stack-group">
          <div className="stack-group-label">{group}</div>
          <div className="stack-group-items">
            {items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export function ExperienceContent() {
  return (
    <>
      <h2 className="section-panel-title">Experience</h2>
      {EXPERIENCE.map(role => (
        <div key={role.id} className="work-list-item">
          <div className="work-list-title">{role.title} · {role.organisation}</div>
          <div className="work-list-date">{role.date}</div>
          <p className="work-list-desc">{role.points[0].replaceAll('**', '')}</p>
        </div>
      ))}
    </>
  );
}

function SectionList({ section, onOpen }) {
  const items = section === 'credentials' ? CREDENTIALS :
    section === 'experience' ? EXPERIENCE : GALLERY_ITEMS;
  return (
    <>
      <h2 className="section-panel-title">{section}</h2>
      {items.map(item => (
        <button key={item.id} className="section-row" aria-haspopup="dialog"
          onClick={event => onOpen({
            id: item.id, ids: items.map(entry => entry.id), section, artwork,
            origin: (event.currentTarget.querySelector('img') || event.currentTarget).getBoundingClientRect(),
          })}>
          {section === 'selected work' && <img src={artwork[item.art || item.id]} alt="" />}
          <span>
            <strong>{item.title}</strong>
            <small>{[item.organisation || item.issuer, item.date].filter(Boolean).join(' · ') || item.stack.slice(0, 3).join(' · ')}</small>
          </span>
          <span aria-hidden="true">↗</span>
        </button>
      ))}
    </>
  );
}

export function ContactContent() {
  return (
    <>
      <h2 className="section-panel-title">Contact</h2>
      {Object.entries(CONTACT).map(([key, value]) => (
        <div className="contact-item" key={key}>
          <span className="contact-label">{{ email: 'Email', github: 'GitHub', linkedin: 'LinkedIn' }[key]}</span>
          <span className="contact-value">
            {key === 'email' ? <a href={'mailto:' + value}>{value}</a> :
              <a href={value} target="_blank" rel="noopener noreferrer">{value.replace('https://www.', '').replace('https://', '')}</a>}
          </span>
        </div>
      ))}
    </>
  );
}
