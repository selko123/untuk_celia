import { useState } from 'react';

export default function TicketStage({ onComplete }) {
  const [isTearing, setIsTearing] = useState(false);

  const handleTear = () => {
    if (isTearing) return;
    setIsTearing(true);
    setTimeout(() => {
      onComplete();
    }, 650);
  };

  return (
    <div className="stage-wrapper">
      <p className="subtitle-top">Kamu diundang ke pemutaran spesial</p>

      <div className={`ticket ${isTearing ? 'tearing' : ''}`} onClick={handleTear}>
        <div className="ticket-left">
          <div className="ticket-badge">ADMIT ONE</div>
          <h1 className="ticket-title">
            A FUN
            <br />
            DAY
          </h1>
          <div className="ticket-for">Premiere khusus untuk</div>
          <div className="ticket-name">Celia Marsha Simarmata</div>
          <div className="ticket-meta">
              
            <div>
              <span>STUDIO</span>
              FROM SELKO
            </div>
            <div>
              <span>KURSI</span>
              H-1
            </div>
          </div>
        </div>

        <div className="ticket-right">
          <div className="admit-vertical">
            ADMIT
            <br />
            ONE
          </div>
          <div className="barcode" />
          <div className="ticket-no">No. 0025</div>
        </div>
      </div>

      <p className="hint-text">Ketuk tiket untuk merobeknya</p>
    </div>
  );
}