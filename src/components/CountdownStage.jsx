import { useEffect, useState } from 'react';

export default function CountdownStage({ onComplete }) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count === 0) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <div className="stage-wrapper">
      <div className="countdown-circle">
        <div className="countdown-sweep" />
        <div className="crosshair-h" />
        <div className="crosshair-v" />
        <div className="countdown-ring">
          <span className="countdown-number">{count > 0 ? count : 1}</span>
        </div>
      </div>
      <p className="hint-text">Proyektor menyala...</p>
    </div>
  );
}