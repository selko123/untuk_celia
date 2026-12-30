import { useState } from 'react';

const MESSAGES = [
  {
    id: 1,
    title: 'Scene 1 · Terima kasih',
    content:
      'Makasih udah selalu ada, bahkan di hari-hari yang nggak gampang. Celia bikin banyak hal terasa lebih ringan maskipun kadang aku harus stres terlebih dahulu.',
  },
  {
    id: 2,
    title: 'Scene 2 · Doa buat kamu',
    content: 'Tuhan pasti memberikan hasil yang terbaik untuk orang yang mau berusaha dan berdoa. Aku percaya celia akan mendapatkan yang terbaik. Semoga semua doa-doa celia dikabulkan ya.',
  },
  {
    id: 3,
    title: 'Scene 3 · Aku bangga',
    content: 'Aku bangga sama celia, begitu banyak masa-masa sulit yang kita lewati, tapi celia tetap bertahan dan terimakasi ya celia buat momen-momen indahnya. dan menerima kura atau lebihnya aku. selko bangga sama celia. ',
  },
];

export default function PesanStage({ onBack }) {
  const [activeId, setActiveId] = useState(1);
  const [popping, setPopping] = useState(false);

  const handlePopcornClick = () => {
    setPopping(true);   
    setTimeout(() => setPopping(false), 300);

    setActiveId((prev) => {
      const currentIndex = MESSAGES.findIndex((m) => m.id === prev);
      const nextIndex = (currentIndex + 1) % MESSAGES.length;
      return MESSAGES[nextIndex].id;
    });
  };

  const toggleMessage = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="stage-wrapper pesan-stage">
      <button className="btn-lobby" onClick={onBack}>
        ← Lobby
      </button>

      <h2 className="pesan-title">PESAN UNTUK CELIA</h2>

<div
  className={`popcorn-btn ${popping ? 'pop' : ''}`}
  onClick={handlePopcornClick}
>
  ❤️
</div>
<p className="popcorn-hint">Ketuk hati-nya</p>

      <div className="messages-list">
        {MESSAGES.map((msg) => {
          const isOpen = activeId === msg.id;
          return (
            <div
              key={msg.id}
              className={`message-card ${isOpen ? 'open' : ''}`}
              onClick={() => toggleMessage(msg.id)}
            >
              <div className="message-header">
                <span className="message-title">{msg.title}</span>
                <span className="message-arrow">{isOpen ? '▲' : '▼'}</span>
              </div>
              {isOpen && <p className="message-body">{msg.content}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}