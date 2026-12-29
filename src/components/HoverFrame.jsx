const COLORS = [
  '#1a1520', '#1a2015', '#201a15', '#15181a',
];

export default function HoverFrame({ item }) {
  if (!item) return null;

  return (
    <div className={`hover-frame${item ? ' visible' : ''}`}>
      <div className="hover-frame-info">
        <span className="hover-frame-number">
          {item.type === 'experience' ? 'Experience' : 'Project'}
        </span>

        <h3 className="hover-frame-title">{item.title}</h3>

        <p className="hover-frame-desc">{item.desc}</p>

        <div className="hover-frame-stack">
          {item.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="hover-frame-links">
          {item.github && item.github !== '#' && (
            <a href={item.github} target="_blank" rel="noopener noreferrer">
              Source Code
            </a>
          )}
          {item.live && item.live !== '#' && (
            <a href={item.live} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          )}
          {(!item.github || item.github === '#') && (!item.live || item.live === '#') && (
            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Links coming soon
            </span>
          )}
        </div>
      </div>

      <div className="hover-frame-image">
        {item.image ? (
          <img src={item.image} alt={item.title} />
        ) : (
          <div
            className="placeholder-img"
            style={{
              background: `linear-gradient(135deg, ${COLORS[0]}, ${COLORS[2]})`,
              minHeight: '260px',
            }}
          >
            {item.shortTitle}
          </div>
        )}
      </div>
    </div>
  );
}
