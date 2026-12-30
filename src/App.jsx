import { useState } from 'react';
import TicketStage from './components/TicketStage';
import CountdownStage from './components/CountdownStage';
import CurtainStage from './components/CurtainStage';
import IntroStage from './components/IntroStage';
import NowShowingStage from './components/NowShowingStage';
import KenanganStage from './components/KenanganStage';
import PesanStage from './components/PesanStage';
import './App.css';

export default function App() {
  const [stage, setStage] = useState('ticket');
  const [showCurtain, setShowCurtain] = useState(false);

  const handleTicketComplete = () => {
    setStage('countdown');
  };

  const handleCountdownComplete = () => {
    setStage('intro');
    setShowCurtain(true);
  };

  const handleCurtainFinished = () => {
    setShowCurtain(false);
  };

  const handleEnterTheater = () => {
    setStage('nowShowing');
  };

  const handleSelectTheater = (theater) => {
    if (theater.id === 1) {
      setStage('kenangan');
      return;
    }
    if (theater.id === 2) {
      setStage('pesan');
      return;
    }
    if (theater.id === 3) {
      alert('harapan selko mungkin celia sudah tahu, dan part harapan akan di lanjutkan saat itu nyata ya gusyy, "babayyy"');
      return;
    }
  };

  return (
    <div className="app-container">
      {stage === 'ticket' && <TicketStage onComplete={handleTicketComplete} />}
      {stage === 'countdown' && <CountdownStage onComplete={handleCountdownComplete} />}
      {stage === 'intro' && <IntroStage onEnter={handleEnterTheater} />}
      {stage === 'nowShowing' && <NowShowingStage onSelectTheater={handleSelectTheater} />}
      {stage === 'kenangan' && <KenanganStage onBack={() => setStage('nowShowing')} />}
      {stage === 'pesan' && <PesanStage onBack={() => setStage('nowShowing')} />}
      {showCurtain && <CurtainStage onFinished={handleCurtainFinished} />}
    </div>
  );
}