import { useState, useEffect, useRef, useCallback } from 'react';
import { moneyPoints, categoryColors, formatMoney } from './data';
import './App.css';

const MIN_LOG = Math.log10(0.01); // -2
const MAX_LOG = Math.log10(100e12); // 14
const LOG_RANGE = MAX_LOG - MIN_LOG; // 16

function getAmountFromProgress(progress: number): number {
  const logValue = MIN_LOG + progress * LOG_RANGE;
  return Math.pow(10, logValue);
}

function getProgressFromAmount(amount: number): number {
  return (Math.log10(amount) - MIN_LOG) / LOG_RANGE;
}

function getCurrentPoints(amount: number) {
  let below = moneyPoints[0];
  let above = moneyPoints[moneyPoints.length - 1];
  for (let i = 0; i < moneyPoints.length; i++) {
    if (moneyPoints[i].amount <= amount) below = moneyPoints[i];
    if (moneyPoints[i].amount >= amount && above === moneyPoints[moneyPoints.length - 1]) {
      above = moneyPoints[i];
      if (i > 0 && moneyPoints[i - 1].amount <= amount) below = moneyPoints[i - 1];
      break;
    }
  }
  return { below, above };
}

function getVisiblePoints(amount: number) {
  const logAmt = Math.log10(amount);
  return moneyPoints.filter(p => {
    const logP = Math.log10(p.amount);
    return Math.abs(logP - logAmt) < 2.5;
  });
}

function App() {
  const [progress, setProgress] = useState(0);
  const [showEnd, setShowEnd] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  const amount = getAmountFromProgress(progress);
  const { below } = getCurrentPoints(amount);
  const visiblePoints = getVisiblePoints(amount);
  const colors = categoryColors[below.category];

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    if (!hasStarted) setHasStarted(true);
    const delta = e.deltaY * 0.0003;
    progressRef.current = Math.max(0, Math.min(1, progressRef.current + delta));
    setProgress(progressRef.current);
    if (progressRef.current >= 0.99) setShowEnd(true);
    else setShowEnd(false);
  }, [hasStarted]);

  const handleTouch = useCallback(() => {
    let lastY = 0;
    const onStart = (e: TouchEvent) => { lastY = e.touches[0].clientY; if (!hasStarted) setHasStarted(true); };
    const onMove = (e: TouchEvent) => {
      e.preventDefault();
      const y = e.touches[0].clientY;
      const delta = (lastY - y) * 0.001;
      lastY = y;
      progressRef.current = Math.max(0, Math.min(1, progressRef.current + delta));
      setProgress(progressRef.current);
      if (progressRef.current >= 0.99) setShowEnd(true);
      else setShowEnd(false);
    };
    return { onStart, onMove };
  }, [hasStarted]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('wheel', handleWheel, { passive: false });
    const { onStart, onMove } = handleTouch();
    el.addEventListener('touchstart', onStart, { passive: true });
    el.addEventListener('touchmove', onMove, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('touchstart', onStart);
      el.removeEventListener('touchmove', onMove);
    };
  }, [handleWheel, handleTouch]);

  const share = () => {
    const text = `${formatMoney(below.amount)} — ${below.label}`;
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: 'Scale of Money', text, url });
    } else {
      navigator.clipboard.writeText(`${text}\n${url}`);
      alert('Copied to clipboard!');
    }
  };

  const magnitudeLabel = (amt: number) => {
    const log = Math.log10(amt);
    if (log < 0) return 'Cents';
    if (log < 1) return 'Dollars';
    if (log < 2) return 'Tens';
    if (log < 3) return 'Hundreds';
    if (log < 4) return 'Thousands';
    if (log < 5) return 'Ten Thousands';
    if (log < 6) return 'Hundred Thousands';
    if (log < 7) return 'Millions';
    if (log < 8) return 'Ten Millions';
    if (log < 9) return 'Hundred Millions';
    if (log < 10) return 'Billions';
    if (log < 11) return 'Ten Billions';
    if (log < 12) return 'Hundred Billions';
    if (log < 13) return 'Trillions';
    return 'Hundred Trillions';
  };

  return (
    <div
      ref={containerRef}
      className="container"
      style={{ backgroundColor: colors.bg, transition: 'background-color 0.8s ease' }}
    >
      {/* Progress bar */}
      <div className="progress-track">
        <div className="progress-fill" style={{ height: `${progress * 100}%`, backgroundColor: colors.accent }} />
        {moneyPoints.filter((_, i) => i % 5 === 0).map(p => (
          <div
            key={p.amount}
            className="progress-tick"
            style={{ bottom: `${getProgressFromAmount(p.amount) * 100}%` }}
          />
        ))}
        <div className="progress-thumb" style={{ bottom: `${progress * 100}%`, borderColor: colors.accent }}>
          <span className="progress-label">{magnitudeLabel(amount)}</span>
        </div>
      </div>

      {/* Hero display */}
      {!hasStarted && (
        <div className="hero-intro">
          <h1 className="hero-title">The Scale of Money</h1>
          <p className="hero-subtitle">From a penny to the entire global economy</p>
          <div className="scroll-hint">
            <span>Scroll to explore</span>
            <div className="scroll-arrow">↓</div>
          </div>
        </div>
      )}

      {hasStarted && !showEnd && (
        <div className="main-display">
          <div className="current-amount" style={{ color: colors.accent }}>
            {formatMoney(amount)}
          </div>

          <div className="points-container">
            {visiblePoints.map(point => {
              const logDist = Math.log10(point.amount) - Math.log10(amount);
              const opacity = Math.max(0, 1 - Math.abs(logDist) * 0.6);
              const scale = Math.max(0.6, 1 - Math.abs(logDist) * 0.25);
              const translateY = logDist * -120;
              const isActive = Math.abs(logDist) < 0.3;

              return (
                <div
                  key={point.amount}
                  className={`point-card ${isActive ? 'active' : ''}`}
                  style={{
                    opacity,
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    borderColor: isActive ? categoryColors[point.category].accent : 'transparent',
                  }}
                >
                  <div className="point-emoji">{point.emoji}</div>
                  <div className="point-content">
                    <div className="point-amount" style={{ color: categoryColors[point.category].accent }}>
                      {formatMoney(point.amount)}
                    </div>
                    <div className="point-label">{point.label}</div>
                    {isActive && <div className="point-desc">{point.description}</div>}
                  </div>
                </div>
              );
            })}
          </div>

          <button className="share-btn" onClick={share} style={{ borderColor: colors.accent, color: colors.accent }}>
            Share this amount ↗
          </button>
        </div>
      )}

      {showEnd && (
        <div className="end-screen">
          <h1 className="end-title">🌍 You made it.</h1>
          <div className="end-stats">
            <p>You just scrolled through <strong>16 orders of magnitude</strong></p>
            <p>From <strong>$0.01</strong> to <strong>$100,000,000,000,000</strong></p>
            <p>That's the entire global economy.</p>
            <br />
            <p className="end-fact">If $1 were a second, $100 trillion would be <strong>3.2 million years</strong>.</p>
          </div>
          <button className="share-btn end-share" onClick={() => {
            const text = "I just scrolled from $0.01 to $100 trillion — the entire global economy.";
            if (navigator.share) navigator.share({ title: 'Scale of Money', text, url: window.location.href });
            else { navigator.clipboard.writeText(text + '\n' + window.location.href); alert('Copied!'); }
          }}>
            Share ↗
          </button>
          <button className="restart-btn" onClick={() => { progressRef.current = 0; setProgress(0); setShowEnd(false); }}>
            ↑ Start over
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
