export default function WhereSmartSystemAmbitionCollidesWithDataRealityBody() {
  return (
    <>
      <div className="art-section reveal"><p className="art-eyebrow">Why This Note Exists</p>
      <h2 className="art-h2">The failure begins{' '}
      <em>before the model</em></h2>
      <div className="art-quote"><p>Many smart-system projects fail before modelling starts — in the quieter layers: inconsistent records, missing baselines, unclear ownership, weak maintenance, and data that cannot actually support the claims being made.</p>
      <cite>— Rankine Innovation Lab · Knowledge Hub</cite></div>
      <p className="art-body">Ambition is not the enemy. In fact, good ambition is often necessary to mobilise support and resources for system investment. The problem is when system ambition outruns the evidence conditions that make a system trustworthy. A predictive dashboard may look plausible on paper — but if the underlying observations are sparse, stale, or poorly structured, the dashboard becomes a confidence amplifier rather than a decision aid.</p>
      <p className="art-body">That tension matters because many organisations mistake visible complexity for readiness. A sophisticated interface does not mean a trustworthy system. The evidence quality, review discipline, and maintenance ownership underneath the interface determine whether outputs can be acted on with appropriate confidence.</p></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Field Observation</p>
      <h2 className="art-h2">Three data realities that{' '}
      <em>keep appearing</em></h2>
      <p className="art-body">Across infrastructure, agriculture, and environmental monitoring projects, three categories of data weakness consistently undercut ambitions that were otherwise well-designed. Naming them precisely helps teams identify which applies to their situation before rather than after failure.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Recurring Patterns</span>
      <span className="ttl">Three Data Conditions That Quietly Undermine Smart Systems</span></div>
      <div className="art-block-body"><div className="art-ranked"><div className="art-rank-row"><h3>Data Scarcity</h3>
      <span className="art-rank-badge">Most common failure mode</span>
      <p>Teams may not have enough observations, or the observations may be too irregular to support meaningful pattern detection. Systems that were designed around assumed data density often discover at deployment that the actual record is a fragment of what was expected. No model compensates for insufficient raw observations in the domain that matters.</p></div>
      <div className="art-rank-row"><h3>Data Inconsistency</h3>
      <span className="art-rank-badge">Most insidious failure mode</span>
      <p>Variable names, timestamps, location references, and measurement conventions often shift over time — across staff, seasons, or programme cycles. The result is data that exists but cannot be compared reliably. Inconsistency is particularly damaging for systems that depend on longitudinal trends rather than snapshot values.</p></div>
      <div className="art-rank-row"><h3>Data Detachment from Action</h3>
      <span className="art-rank-badge">Most correctable failure mode</span>
      <p>Even when information exists, it may not connect to a clear decision pathway. Teams collect data because it seems responsible — but they have not defined who reads it, when it is reviewed, or what threshold triggers action. Information without a decision pathway is not intelligence; it is archive management.</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Structural Analysis</p>
      <h2 className="art-h2">What{' '}
      <em>ambition vs reality</em>{' '}looks like in practice</h2>
      <p className="art-body">The following comparison maps common system design ambitions against the data conditions that would need to exist to support them. The mismatches are where projects typically stall — often 6 to 18 months after launch, once the early enthusiasm has worn off.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Gap Analysis</span>
      <span className="ttl">System Intent vs Typical Data Conditions</span></div>
      <div className="art-compare"><div className="art-compare-col"><span className="lbl">System Ambition</span>
      <ul className="art-compare-items"><li>Predictive alerts for equipment failure or water loss events</li>
      <li>Yield and stress optimisation across a growing season</li>
      <li>Real-time operational dashboards for field managers</li>
      <li>Trend analysis and anomaly detection at programme scale</li></ul></div>
      <div className="art-compare-col is-positive"><span className="lbl">Typical Data Reality</span>
      <ul className="art-compare-items"><li>Sparse and irregular observations; no baseline failure record to train from</li>
      <li>Manual records with gaps; timestamps missing or inconsistent across seasons</li>
      <li>Connectivity issues, battery failures, and no maintenance workflow for sensors</li>
      <li>Data owned by different teams in different formats with no agreed schema</li></ul></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Practical Response</p>
      <h2 className="art-h2">Maintenance is part of the system —{' '}
      <em>not an afterthought</em></h2>
      <p className="art-body">A system is not only sensors, code, or a model. It also includes the maintenance routine that keeps the evidence trustworthy. When maintenance is underdesigned, the system begins to decay almost immediately. Gaps appear. Calibration drifts. Ownership becomes ambiguous. Users stop trusting the outputs. This is one reason small, disciplined systems often outperform impressive ones over time.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Three Moves</span>
      <span className="ttl">What the Disciplined Response Looks Like</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">1</span>
      <h3>Audit data trust before automating</h3>
      <p>Before building any model or dashboard, map the actual data availability, consistency, and ownership — not the assumed state. Start from what exists, not what was planned.</p></div>
      <div className="art-card"><span className="num">2</span>
      <h3>Design fallback paths for weak signals</h3>
      <p>Define what happens when data quality drops below a minimum threshold — who is notified, what review is triggered, and what decisions should be paused. A system without a fallback silently degrades.</p></div>
      <div className="art-card"><span className="num">3</span>
      <h3>Sequence ambition with capability growth</h3>
      <p>Start with the simplest version that can produce one useful decision. Build maintenance discipline and data quality before expanding scope. Ambition earned through demonstrated capability is more durable than ambition stated upfront.</p></div></div></div></div>
      <div className="art-section reveal"><p className="art-eyebrow">Communication Guidance</p>
      <h2 className="art-h2">Language for staying{' '}
      <em>credible while making progress</em></h2>
      <p className="art-body">Teams working on smart systems often face pressure to sound ambitious and confident in reporting — to funders, partners, and senior stakeholders. The following reporting language is designed to be careful without being paralysed. It keeps teams credible while progress is genuinely incremental.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Reporting Language Toolkit</span>
      <span className="ttl">Phrases for Honest, Grounded Smart-System Communication</span></div>
      <div className="art-card-grid"><div className="art-card"><span className="num">01</span>
      <h3>On decision support role</h3>
      <p>“This system should be treated as decision support, not autonomous judgment. Outputs inform but do not replace field review.”</p></div>
      <div className="art-card"><span className="num">02</span>
      <h3>On output constraints</h3>
      <p>“Current outputs are constrained by data quality and maintenance discipline in certain locations. The pilot reduced uncertainty in specific areas but did not yet justify full scale-up.”</p></div>
      <div className="art-card"><span className="num">03</span>
      <h3>On the next step</h3>
      <p>“The priority for the next phase is improving data coverage and review cadence before expanding the scope of the dashboard — not adding new capability before the foundation is stable.”</p></div>
      <div className="art-card"><span className="num">04</span>
      <h3>On context sensitivity</h3>
      <p>“What a signal means depends on local context — infrastructure quality, seasonal variation, and reporting culture all affect interpretation. We are building that context into the review protocol.”</p></div></div></div></div>
    </>
  );
}
