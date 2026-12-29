import { GALLERY_ITEMS, CREDENTIALS, EXPERIENCE } from '../data';
import './GalleryPreview.css';

const summaries = {
  bio: 'Computer engineering student in Mumbai studying data science.',
  stack: 'Tools I use for backend systems, machine learning and robotics.',
  experience: 'Robotics at VJTI, backend development at SVKM and mentoring at DJS Unicode.',
  contact: 'Get in touch by email, LinkedIn or GitHub.',
};

export default function GalleryPreview({ id }) {
  const project = GALLERY_ITEMS.find(item => item.id === id) || EXPERIENCE.find(role => role.id === id);
  const certificate = CREDENTIALS.find(item => item.id === id);
  return (
    <div className="gallery-preview" aria-hidden="true">
      {id && (
        <div className="preview-caption" key={id}>
          <h2>{project?.title || certificate?.title || id}</h2>
          <p>{project?.hover || summaries[id] || certificate?.issuer}</p>
        </div>
      )}
    </div>
  );
}
