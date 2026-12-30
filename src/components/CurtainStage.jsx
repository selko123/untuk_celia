import { useEffect, useState } from 'react';

export default function CurtainStage({ onFinished }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const openTimer = setTimeout(() => {
      setIsOpen(true);
    }, 300);

    const endTimer = setTimeout(() => {
      onFinished();
    }, 2600);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(endTimer);
    };
  }, [onFinished]);

  return (
    <div className={`curtain-overlay ${isOpen ? 'open' : ''}`}>
      <div className="curtain-panel curtain-left" />
      <div className="curtain-panel curtain-right" />
    </div>
  );
}