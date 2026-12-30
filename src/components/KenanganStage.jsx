import { useRef, useState } from 'react';
import img1 from '../assets/1.jpeg';
import img2 from '../assets/2.jpeg';
import img3 from '../assets/3.jpeg';
import img4 from '../assets/4.jpeg';
import img5 from '../assets/5.jpeg';
import img6 from '../assets/6.jpeg';

const MEMORIES = [
  { id: 1, src: img1, caption: 'Awal Ke Likas' },
  { id: 2, src: img2, caption: 'Sumpah Ini Gemes Buanget' },
  { id: 3, src: img3, caption: 'Bunga Pertama ' },
  { id: 4, src: img4, caption: 'Negmes Bett Makek Ikat Rambut' },
  { id: 5, src: img5, caption: 'Awal Mulainya Warna Baju' },
  { id: 6, src: img6, caption: 'Natal Terakhir Di Tahun 2026' },
];

export default function KenanganStage({ onBack }) {
  const scrollRef = useRef(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -280 : 280,
      behavior: 'smooth',
    });
  };

  return (
    <div className="stage-wrapper kenangan-stage">
      <button className="btn-lobby" onClick={onBack}>
        ← Lobby
      </button>

      <div className="kenangan-header">
        <h2 className="kenangan-title">REEL KENANGAN</h2>
        <p className="kenangan-subtitle">
          Geser ke samping, ini kenaggan 2026 Selko & Celia ya Guys, Sisanya di galeri celia
        </p>
      </div>

      <div className="reel-container">
        <button
          className="reel-nav-btn reel-nav-left"
          onClick={() => handleScroll('left')}
        >
          ‹
        </button>

        <div className="film-strip" ref={scrollRef}>
          <div className="film-track">
            {MEMORIES.map((item) => (
              <div
                key={item.id}
                className="film-frame"
                onClick={() => setSelectedPhoto(item)}
              >
                <div className="film-sprockets" />
                <div className="film-photo-wrapper">
                  <img src={item.src} alt={item.caption} className="film-photo" />
                </div>
                <p className="film-caption">{item.caption}</p>
                <div className="film-sprockets" />
              </div>
            ))}
          </div>
        </div>

        <button
          className="reel-nav-btn reel-nav-right"
          onClick={() => handleScroll('right')}
        >
          ›
        </button>
      </div>

      {selectedPhoto && (
        <div className="lightbox-overlay" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close"
              onClick={() => setSelectedPhoto(null)}
            >
              ×
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.caption}
              className="lightbox-img"
            />
            <p className="lightbox-caption">{selectedPhoto.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}