'use client';

import { useEffect, useState } from 'react';

export default function ReadingProgress({ targetId }: { targetId: string }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return setPct(0);
      setPct(Math.min(100, Math.max(0, Math.round((-rect.top / total) * 100))));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [targetId]);

  return (
    <>
      <div className="art-progress-top" aria-hidden="true" style={{ width: `${pct}%` }} />
      <div className="art-side-card">
        <div className="art-side-head">Reading Progress</div>
        <div className="art-side-body">
          <div className="art-progress-track" role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
            <div className="art-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="art-progress-label">
            <span>Start</span>
            <span>{pct}%</span>
          </div>
        </div>
      </div>
    </>
  );
}
