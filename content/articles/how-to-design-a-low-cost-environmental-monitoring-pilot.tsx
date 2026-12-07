export default function HowToDesignALowCostEnvironmentalMonitoringPilotBody() {
  return (
    <>
      <div className="art-section reveal"><p className="art-eyebrow">When to Use This Playbook</p>
      <h2 className="art-h2">What pilots are for — and what they{' '}
      <em>are not for</em></h2>
      <div className="art-quote"><p>A pilot is useful when the goal is to reduce uncertainty, test feasibility, and learn what matters before scaling. It is not useful when the team is only trying to accumulate devices or prove that it is innovative.</p>
      <cite>— Rankine Innovation Lab · Knowledge Hub</cite></div>
      <p className="art-body">This playbook applies when you are observing water-level change, simple water-quality patterns, soil moisture, rainfall, flood-related conditions, local heat stress, or restoration indicators — and you need to do so affordably and in a way that produces decisions, not just data.</p>
      <p className="art-body">Low-cost pilots often fail in predictable ways: teams buy tools before defining the decision; they collect data that nobody uses; they underestimate maintenance; they treat the pilot like a miniature production system instead of a learning instrument. Every step in this playbook is designed to prevent one of those failure modes before it occurs.</p></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Implementation Sequence</p>
      <h2 className="art-h2">Eight steps to a{' '}
      <em>disciplined monitoring pilot</em></h2>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Step-by-Step Blueprint</span>
      <span className="ttl">From Decision Definition to Close-Out</span></div>
      <div className="art-block-body"><p className="art-block-note">Each step must be completed before the next begins. Skipping steps does not accelerate the pilot — it guarantees failure at a later, more expensive stage.</p>
      <div className="art-steps"><div className="art-step-row"><span className="n">01</span>
      <div><h3>Define the decision, not the gadget</h3>
      <p>Start with the exact decision you want to improve. Decide when to inspect a pump, when to trigger irrigation review, or whether a restoration site is retaining moisture differently. A pilot built around a vague theme such as “smart monitoring” will sprawl. A pilot built around one decision has a much better chance of producing useful evidence.{' '}
      <em>“What will we do differently if this signal appears?”</em></p></div></div>
      <div className="art-step-row"><span className="n">02</span>
      <div><h3>Choose the minimum meaningful variable set</h3>
      <p>Select only the variables directly linked to that decision. If the decision concerns supply reliability, water level, pump runtime, flow pattern, and interruption logs may matter more than an elaborate multi-sensor suite. The rule: start with the smallest variable set that can still answer the pilot question credibly.</p></div></div>
      <div className="art-step-row"><span className="n">03</span>
      <div><h3>Match the observation method to context</h3>
      <p>There is no universal best tool. Some contexts support lightweight IoT sensors. Others are better served by manual observation forms, remote imagery, simple data loggers, or periodic field checks. The right method depends on cost, power availability, maintenance capacity, connectivity, theft risk, and the skill of the people who will operate it.{' '}
      <em>“A cheap tool that cannot be maintained is not low-cost in practice.”</em></p></div></div>
      <div className="art-step-row"><span className="n">04</span>
      <div><h3>Define the data pathway before any device is deployed</h3>
      <p>Where will the data go? Who will see it? How often will it be reviewed? What counts as a signal? This can be simple — a shared spreadsheet with weekly review rules may be enough. At this stage, also define naming conventions, timestamp standards, and location references. Small pilots often break because the data are gathered but not organised.</p></div></div>
      <div className="art-step-row"><span className="n">05</span>
      <div><h3>Set clear review and response rules</h3>
      <p>A pilot should produce action thresholds, not just records. Decide what pattern, value, or anomaly will trigger review. Decide who receives that signal and what the first response looks like — a site visit, a maintenance check, a validation test, or a flagged discussion. If the pilot cannot say what happens when a meaningful signal appears, it is not yet operationally useful.</p></div></div>
      <div className="art-step-row"><span className="n">06</span>
      <div><h3>Plan for maintenance and failure explicitly</h3>
      <p>Every pilot needs a simple reliability plan. Who checks battery life, calibration, or data gaps? What happens when data stop arriving? How often will the team verify that the tool is measuring what it is supposed to measure? This is where many pilots quietly collapse — not from conceptual failure but from missing maintenance workflow.{' '}
      <em>“The problem is not the concept — it is the missing maintenance workflow.”</em></p></div></div>
      <div className="art-step-row"><span className="n">07</span>
      <div><h3>Define success before the pilot starts</h3>
      <p>Success should not be defined as “the technology worked.” A better test asks whether the pilot improved decision quality. Did it help detect something earlier? Reduce blind spots? Clarify whether scale-up is justified? Reveal that the chosen variable or method was wrong? Negative results can still make a pilot successful if they prevent a larger, more expensive mistake.</p></div></div>
      <div className="art-step-row"><span className="n">08</span>
      <div><h3>Close with a Scale, Redesign, or Stop decision</h3>
      <p>At the end of the pilot, classify the result honestly. Some pilots should be scaled. Some should be redesigned. Some should be stopped. A good close-out note captures: the question, the variable set, the method, what worked, what failed, what remains uncertain, and the recommended next move.</p></div></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Design Guidance</p>
      <h2 className="art-h2">Matching variables to{' '}
      <em>monitoring context</em></h2>
      <p className="art-body">The variable selection decision is one of the most consequential and most commonly rushed steps. These pairings show which variable categories apply to which monitoring contexts — not as a fixed menu, but as a structured starting point for narrowing the set.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Context Mapping</span>
      <span className="ttl">Variable Sets by Monitoring Context</span></div>
      <div className="art-card-grid"><div className="art-card"><span className="num">Water Supply Reliability</span>
      <h3>Infrastructure &amp; Flow Monitoring</h3>
      <p>Water level · Pump runtime · Flow rate · Interruption log · Pressure · Leakage patterns. Focus on what drives the reliability decision, not the richest possible sensor suite.</p></div>
      <div className="art-card"><span className="num">Field Moisture Stress</span>
      <h3>Agricultural Soil &amp; Crop Context</h3>
      <p>Soil moisture at key depth · Rainfall cumulative · Temperature max/min · ET proxy. Avoid adding spectral or satellite variables until ground-truth is established.</p></div>
      <div className="art-card"><span className="num">Flood &amp; Drainage</span>
      <h3>Catchment and Event-Based Monitoring</h3>
      <p>River/pond stage · Rain gauge · Surface runoff indicator · Downstream impact signal. Timing and event resolution matter more than continuous high-frequency data.</p></div>
      <div className="art-card"><span className="num">Restoration &amp; Recovery</span>
      <h3>Post-Disturbance Ecological Context</h3>
      <p>Soil moisture stability · Infiltration rate change · Vegetation cover proxy · Erosion indicator. Baseline measurement before and after is essential — don't skip the pre-intervention record.</p></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Tool Selection</p>
      <h2 className="art-h2">Three observation approaches —{' '}
      <em>when each applies</em></h2>
      <p className="art-body">Context determines method. These three approaches are not ranked — each has settings where it outperforms the others. The goal is honest context-matching, not defaulting to whichever option looks most technically impressive.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Method Reference</span>
      <span className="ttl">Observation Approach Comparison</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">Approach One</span>
      <h3>Lightweight IoT Sensors</h3>
      <p>Continuous automated recording. Reduces field visit frequency. Best where power is available, connectivity is reliable, and maintenance capacity exists to manage sensor health.{' '}
      <strong>Best where:</strong>{' '}connectivity stable, maintenance owned.</p></div>
      <div className="art-card"><span className="num">Approach Two</span>
      <h3>Manual Observation Forms</h3>
      <p>Structured data entry by field staff. Very low equipment cost and failure rate. Best where staff are trusted, recording discipline can be built, and data density requirements are modest.{' '}
      <strong>Best where:</strong>{' '}staff reliability high, simple decision.</p></div>
      <div className="art-card"><span className="num">Approach Three</span>
      <h3>Remote Imagery</h3>
      <p>Periodic satellite or drone observation. Useful for spatial patterns across larger areas. Best where ground-truth validation is feasible and cloud cover does not dominate the monitoring window.{' '}
      <strong>Best where:</strong>{' '}spatial pattern matters, cloud cover low.</p></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Design Gate</p>
      <h2 className="art-h2">Before deployment —{' '}
      <em>six questions that must be answered</em></h2>
      <p className="art-body">Before closing the pilot design and deploying anything into the field, work through these six questions. If any answer is weak, refine the pilot design before proceeding. A weak answer at this stage costs far less to fix than the same weakness discovered mid-deployment.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Pre-Deployment Validation</span>
      <span className="ttl">Six questions — readiness before deployment</span></div>
      <div className="art-block-body"><div className="art-gate-items"><div className="art-gate-item"><span className="mark">→</span>
      <p>Is the decision we are trying to improve clearly and specifically defined?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Are the variables minimal but sufficient — can they answer the pilot question credibly?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Is the data pathway defined — where it goes, who reviews it, how often?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Are the response rules explicit — what pattern triggers action, and what is that action?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Is maintenance ownership assigned — who checks the system and how often?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Is success measurable — can we assess whether the pilot improved decision quality?</p></div></div></div></div></div>
      <div className="art-section reveal"><p className="art-eyebrow">Close-Out Framework</p>
      <h2 className="art-h2">Three honest{' '}
      <em>close-out outcomes</em></h2>
      <p className="art-body">The purpose of a pilot is learning under controlled exposure — not permanent justification of the original idea. At close-out, one of three outcomes should be named explicitly. Each leads to a different, equally legitimate next step.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Outcome Classification</span>
      <span className="ttl">Scale · Redesign · Stop — All Are Valid</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">↑</span>
      <h3>Scale — Evidence supports wider deployment</h3>
      <p>The pilot improved decision quality. The method was maintainable. The variable set proved sufficient. The decision pathway was used. A scale-up plan should specify what changes and what stays the same — not simply replicate at larger volume.</p></div>
      <div className="art-card"><span className="num">↻</span>
      <h3>Redesign — Learning is valid, method needs revision</h3>
      <p>The pilot surfaced a useful insight but the chosen method, variable, or decision link was wrong. A redesign captures what was learned, adjusts the specific weak element, and re-runs the pilot with a tighter scope — not a broader one.</p></div>
      <div className="art-card"><span className="num">ø</span>
      <h3>Stop — Pilot prevented a larger expensive mistake</h3>
      <p>The monitoring approach does not fit this context. Stopping is not failure — it is the pilot working as intended. Document why clearly. A good stop-decision is one of the most valuable outputs a pilot can produce, because it protects against continued investment in a wrong direction.</p></div></div></div></div>
    </>
  );
}
