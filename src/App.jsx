import GalleryBook from './components/GalleryBook';
import { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import SectionPanel from './components/SectionPanel';
import Navbar from './components/Navbar';
import Gallery from './components/Gallery';
import { BIO } from './data';
import './entrance.css';

export default function App() {
  const [book, setBook] = useState(null);
  const [section, setSection] = useState(null);
  const [stage, setStage] = useState('entry');
  const [sound, setSound] = useState(false);
  const audio = useRef(null);

  function toggleSound() {
    const track = audio.current;
    if (!track.paused) {
      track.pause();
      return;
    }
    track.volume = 0.25;
    track.play().catch(() => setSound(!track.paused));
  }

  function enter(withSound) {
    setStage(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'ready' : 'intro');
    if (withSound) toggleSound();
  }

  return (
    <main className={'home ' + stage}>
      {stage === 'entry' ? (
        <div className="entry-screen">
          <button className="entry-sound" onClick={() => enter(true)}>
            <span className="sound-words">
              {['Click', 'anywhere', 'to', 'turn', 'on', 'your', 'sound'].map((word, i) => (
                <span key={word} style={{ '--i': i }}>{word} </span>
              ))}
            </span>
          </button>
          <button className="silent-entry" onClick={() => enter(false)}>Enter without sound</button>
        </div>
      ) : (
        <>
          <Gallery intro={stage === 'intro'} onReady={finishIntro} onOpen={setBook} />
          {stage === 'intro' ? (
            <div className="welcome">
              <small>Welcome</small>
              <div><small>to</small> {BIO.name}’s <small>world of</small></div>
              <div>Software, AI</div>
              <div><small>and</small> Robotics</div>
            </div>
          ) : (
            <>
              <Navbar onSectionOpen={setSection} />
              <header className="identity">
                <h1>{BIO.name}</h1>
                <p>Computer Engineer</p>
              </header>
            </>
          )}
          <button className="audio-toggle" aria-label={sound ? 'Mute sound' : 'Enable sound'}
            onClick={toggleSound}>
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
        </>
      )}
      {book && <GalleryBook book={book} onClose={() => setBook(null)} />}
      {section && <SectionPanel activeSection={section} onSelect={setSection} onOpen={setBook} onClose={() => setSection(null)} />}
      <audio ref={audio} src="/audio/empty-dream.mp3" loop preload="none"
        onPlay={() => setSound(true)} onPause={() => setSound(false)}
        onError={() => setSound(false)} />
    </main>
  );

  function finishIntro() { setStage('ready'); }
}
