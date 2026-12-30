export default function IntroStage({ onEnter }) {
  return (
    <div className="stage-wrapper">
      <div className="spotlight spotlight-left" />
      <div className="spotlight spotlight-right" />

      <div className="intro-content">
        <p className="subtitle-top">Production Of Memories 2026</p>
        <h1 className="intro-title">
          A FUN
          <br />
          DAY
        </h1>
        <div className="intro-starring">Celia Marsha Simarmata </div>
        

        <div className="reel-icon">🎬</div>

        <p className="intro-caption">
          Khusu untuk celia. Duduk yang nyaman, pertunjukannya baru mulai.
        </p>

        <button className="btn-enter" onClick={onEnter}>
          ▶ MULAI
        </button>
      </div>
    </div>
  );
}