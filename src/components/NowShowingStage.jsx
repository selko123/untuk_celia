const THEATERS = [
  { id: 1, label: 'TEATER 1', icon: '🎞️', title: 'KENANGAN', desc: 'Reel foto', color: 'card-brown', locked: false },
  { id: 2, label: 'TEATER 2', icon: '❤️', title: 'PESAN', desc: 'Surat', color: 'card-red', locked: false },
  { id: 3, label: 'TEATER 3', icon: '⭐', title: 'HARAPAN', desc: 'Doa terbaik', color: 'card-gold', locked: false },
];

export default function NowShowingStage({ onSelectTheater }) {
  return (
    <div className="stage-wrapper now-showing-stage">
      <div className="marquee-board">
        <h2 className="marquee-title">NOW SHOWING</h2>
        <p className="marquee-subtitle">Pilih teater yang mau kamu masuki</p>
      </div>

      <div className="theater-grid">
        {THEATERS.map((theater) => (
          <div
            key={theater.id}
            className={`theater-card ${theater.color}`}
            onClick={() => onSelectTheater(theater)}
          >
            <span className="card-label">{theater.label}</span>
            <div className="card-icon">{theater.icon}</div>
            <div>
              <h3 className="card-title">{theater.title}</h3>
              <p className="card-desc">{theater.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}