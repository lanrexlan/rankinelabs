export default function HowToDesignALowCostEnvironmentalMonitoringPilotBody() {
  return (
    <>
      <div className="art-section reveal"><p className="art-eyebrow">When to use this playbook</p>
      <h2 className="art-h2">What pilots are for, and what they{' '} <em>are not for</em></h2>
      <div className="art-quote"><p>Run a pilot to reduce uncertainty, test feasibility and learn what matters before you scale. Don't run one to collect devices or to prove you are innovative.</p>
      <cite>Rankine Innovation Lab, Knowledge Hub</cite></div>
      <p className="art-body">Use this playbook if you need to observe water levels, simple water quality, soil moisture, rainfall, flood conditions, local heat stress or restoration, and you need to do it affordably in a way that leads to decisions.</p>
      <p className="art-body">Low-cost pilots tend to fail in predictable ways. Teams buy tools before defining the decision, collect data nobody uses, underestimate maintenance, or treat the pilot as a small production system when it should be a way to learn. Each step here is meant to prevent one of those failures.</p></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Implementation sequence</p>
      <h2 className="art-h2">Eight steps to a{' '}
      <em>disciplined monitoring pilot</em></h2>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Step-by-step blueprint</span>
      <span className="ttl">From first decision to close-out</span></div>
      <div className="art-block-body"><p className="art-block-note">Finish each step before you start the next. If you skip one, the pilot will probably fail later, when it costs more to fix.</p>
      <div className="art-steps"><div className="art-step-row"><span className="n">01</span>
      <div><h3>Define the decision before the gadget</h3>
      <p>Start with the exact decision you want to improve: when to inspect a pump, when to review irrigation, or whether a restoration site is holding moisture differently. A pilot built around a vague theme like "smart monitoring" will sprawl. A pilot built around one decision has a much better chance of producing useful evidence.{' '} <em>"What will we do differently if this signal appears?"</em></p></div></div>
      <div className="art-step-row"><span className="n">02</span>
      <div><h3>Choose the fewest variables that will do</h3>
      <p>Pick only the variables tied to that decision. If the question is supply reliability, water level, pump runtime, flow and interruption logs may tell you more than an elaborate set of sensors. Start with the smallest set that can still answer the question credibly.</p></div></div>
      <div className="art-step-row"><span className="n">03</span>
      <div><h3>Match the method to the place</h3>
      <p>No tool is best everywhere. Some places suit lightweight IoT sensors. Others are better served by paper forms, remote imagery, simple data loggers or regular field checks. It depends on cost, power, maintenance, connectivity, theft risk and the skills of the people running it.{' '} <em>"A cheap tool that nobody can maintain isn't cheap."</em></p></div></div>
      <div className="art-step-row"><span className="n">04</span>
      <div><h3>Decide where the data goes before you deploy</h3>
      <p>Where will the data go? Who will see it, and how often? What counts as a signal? This can be simple. A shared spreadsheet with a weekly review may be enough. Agree on names, timestamps and location references now too, because small pilots often break when data is gathered but never organised.</p></div></div>
      <div className="art-step-row"><span className="n">05</span>
      <div><h3>Set clear review and response rules</h3>
      <p>A pilot should tell people when to act. Decide which pattern, value or anomaly triggers a review, who receives the signal and what they do first, such as a site visit, a maintenance check, a validation test or a flagged discussion. If you can't say what happens when a signal appears, the pilot isn't ready.</p></div></div>
      <div className="art-step-row"><span className="n">06</span>
      <div><h3>Plan for maintenance and failure</h3>
      <p>Every pilot needs a simple reliability plan. Who checks battery life, calibration and gaps in the data? What happens when data stops arriving? How often will someone confirm that the tool measures what it should? Many pilots collapse quietly at this point.{' '} <em>"The concept was fine. Nobody had planned the maintenance."</em></p></div></div>
      <div className="art-step-row"><span className="n">07</span>
      <div><h3>Define success before the pilot starts</h3>
      <p>"The technology worked" is a poor definition of success. Ask whether the pilot improved the decision. Did it catch something earlier, reduce a blind spot, show whether scaling up is justified, or reveal that you chose the wrong variable or method? A negative result can still be a success if it prevents a bigger, more expensive mistake.</p></div></div>
      <div className="art-step-row"><span className="n">08</span>
      <div><h3>Close with a decision: scale, redesign or stop</h3>
      <p>At the end, classify the result honestly. Some pilots should be scaled, some redesigned and some stopped. A good close-out note records the question, the variables, the method, what worked, what failed, what is still uncertain and the recommended next move.</p></div></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Design guidance</p>
      <h2 className="art-h2">Matching variables to{' '}
      <em>monitoring context</em></h2>
      <p className="art-body">Choosing variables shapes the whole pilot, and teams often rush it. These pairings show which variables usually suit which setting. Use them as a starting point and then narrow the list.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Context mapping</span>
      <span className="ttl">Variables by monitoring context</span></div>
      <div className="art-card-grid"><div className="art-card"><span className="num">Water supply reliability</span>
      <h3>Infrastructure &amp; flow monitoring</h3>
      <p>Water level · Pump runtime · Flow rate · Interruption log · Pressure · Leakage patterns. Focus on what drives the reliability decision and leave the rest out.</p></div>
      <div className="art-card"><span className="num">Field moisture stress</span>
      <h3>Agricultural soil and crop context</h3>
      <p>Soil moisture at key depth · Cumulative rainfall · Maximum and minimum temperature · ET proxy. Don't add spectral or satellite variables until you have ground truth.</p></div>
      <div className="art-card"><span className="num">Flood &amp; drainage</span>
      <h3>Catchment and event-based monitoring</h3>
      <p>River or pond stage · Rain gauge · Surface runoff indicator · Downstream impact signal. Timing and detail during an event matter more than continuous high-frequency data.</p></div>
      <div className="art-card"><span className="num">Restoration &amp; recovery</span>
      <h3>Post-disturbance ecological context</h3>
      <p>Soil moisture stability · Infiltration rate change · Vegetation cover proxy · Erosion indicator. Measure before and after. Don't skip the record from before the intervention.</p></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Tool selection</p>
      <h2 className="art-h2">Three ways to observe, and{' '} <em>when each one fits</em></h2>
      <p className="art-body">These three approaches aren't ranked. Each one beats the others somewhere. Choose what fits your site, even if another option looks more impressive.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Method reference</span>
      <span className="ttl">Observation approach comparison</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">Approach one</span>
      <h3>Lightweight IoT sensors</h3>
      <p>Records continuously and automatically, so you need fewer field visits. It needs power, reliable connectivity and someone who can look after the sensors.{' '} <strong>Best where:</strong>{' '}connectivity is stable and maintenance has an owner.</p></div>
      <div className="art-card"><span className="num">Approach two</span>
      <h3>Manual observation forms</h3>
      <p>Field staff enter data in a set format. Equipment costs and failure rates are very low. It needs trusted staff, good recording habits and modest data needs.{' '} <strong>Best where:</strong>{' '}staff are reliable and the decision is simple.</p></div>
      <div className="art-card"><span className="num">Approach three</span>
      <h3>Remote imagery</h3>
      <p>Satellites or drones observe from time to time. This is useful for patterns across larger areas, if you can validate on the ground and cloud doesn't cover most of your monitoring window.{' '} <strong>Best where:</strong>{' '}spatial pattern matters and cloud cover is low.</p></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Design gate</p>
      <h2 className="art-h2">Before deployment,{' '} <em>answer six questions</em></h2>
      <p className="art-body">Work through these before anything goes into the field. If an answer is weak, fix the design first. A weakness found now costs far less than the same one found halfway through.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Pre-deployment validation</span>
      <span className="ttl">Six questions before deployment</span></div>
      <div className="art-block-body"><div className="art-gate-items"><div className="art-gate-item"><span className="mark">→</span>
      <p>Is the decision we want to improve clearly and specifically defined?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Are there as few variables as possible, and can they still answer the question credibly?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Do we know where the data goes, who reviews it and how often?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Do we know which pattern triggers action, and what that action is?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Has someone been given the maintenance, and do we know how often they will check?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Can we measure success by whether the pilot improved the decision?</p></div></div></div></div></div>
      <div className="art-section reveal"><p className="art-eyebrow">Close-out framework</p>
      <h2 className="art-h2">Three honest{' '}
      <em>close-out outcomes</em></h2>
      <p className="art-body">A pilot is there to teach you something at limited risk. It doesn't have to vindicate the original idea. At close-out, name one of three outcomes. All three are legitimate.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Outcome classification</span>
      <span className="ttl">Scale, redesign or stop: all are valid</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">↑</span>
      <h3>Scale: the evidence supports wider deployment</h3>
      <p>The pilot improved the decision, the method could be maintained, the variables were enough and people used the results. The scale-up plan should say what changes and what stays the same. Making everything bigger isn't a plan.</p></div>
      <div className="art-card"><span className="num">↻</span>
      <h3>Redesign: you learned something, but the method needs work</h3>
      <p>The pilot taught you something useful, but the method, the variable or the link to the decision was wrong. Record what you learned, fix the weak part and run it again with a tighter scope.</p></div>
      <div className="art-card"><span className="num">ø</span>
      <h3>Stop: the pilot prevented a larger, expensive mistake</h3>
      <p>This approach doesn't fit the context, and the pilot did its job by showing that. Write down why. A good decision to stop is one of the most valuable results a pilot can give, because it ends spending in the wrong direction.</p></div></div></div></div>
    </>
  );
}
