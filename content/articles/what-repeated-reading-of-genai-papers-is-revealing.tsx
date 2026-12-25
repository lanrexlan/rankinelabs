export default function WhatRepeatedReadingOfGenaiPapersIsRevealingBody() {
  return (
    <>
      <div className="art-section reveal"><p className="art-eyebrow">Why this note exists</p>
      <h2 className="art-h2">The pattern tells you more than{' '} <em>any single paper</em></h2>
      <div className="art-quote"><p>One generative AI paper gives you a result. Read a group of them closely and you start to see where the field is settling, and where it is still showing more confidence than evidence.</p>
      <cite>Rankine Innovation Lab, Knowledge Hub</cite></div>
      <p className="art-body">This note comes from reading generative AI papers side by side, particularly on construction and water. They include work by our co-founder Ridwan Taiwo and colleagues on <a href="https://doi.org/10.1016/j.aej.2024.12.079" target="_blank" rel="noopener">construction</a> and <a href="https://doi.org/10.1016/j.wroa.2025.100316" target="_blank" rel="noopener">water distribution networks</a>. It isn't a literature review. It sets down what became harder to ignore with each paper.</p>
      <p className="art-body">An institution deciding whether to adopt AI reads research differently from an academic building theory. It needs to know what the field is learning as a whole, which no single paper states directly.</p></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Field observation</p>
      <h2 className="art-h2">Five patterns{' '} <em>across the papers</em></h2>
      <p className="art-body">These patterns only show up when you read papers together. You notice where the language shifts, where the same caveats return, and how the strongest work differs from the weakest.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Pattern analysis</span>
      <span className="ttl">What the papers show together</span></div>
      <div className="art-block-body"><div className="art-ranked"><div className="art-rank-row"><h3>1. Usefulness is becoming more domain-specific</h3>
      <span className="art-rank-badge">Stabilising signal</span>
      <p>General claims about what GenAI can do are becoming less useful. The more valuable papers study specific workflows, such as querying contract documents, supporting engineering stages or running water networks. They no longer ask whether GenAI is impressive. They ask whether it performs well, safely and consistently enough for one particular task.</p></div>
      <div className="art-rank-row"><h3>2. Grounding keeps making the difference</h3>
      <span className="art-rank-badge">Strengthening signal</span>
      <p>Retrieval, trusted sources and explainable workflows keep turning up as the deciding factors. Ungrounded text may read smoothly, but an institution can only defend answers that trace to a source. Serious conversations about adoption are now about source control, retrieval quality and document boundaries, more than prompts.</p></div>
      <div className="art-rank-row"><h3>3. Implementation is harder than ideas</h3>
      <span className="art-rank-badge">Persistent gap</span>
      <p>Many papers list possible use cases. Far fewer show what it takes to put one into practice, and that gap is one of the most visible weaknesses in the literature. The construction paper above goes further than most, because it proposes a framework and tests it on contract documents.</p></div>
      <div className="art-rank-row"><h3>4. Quality language is improving, unevenly</h3>
      <span className="art-rank-badge">Mixed signal</span>
      <p>More papers now pay attention to quality, relevance, reproducibility and evaluation with users. That is a good sign, though the field still varies in how confidently it talks about reliability, and some work leans on performance claims without enough caution. Read each paper with two questions in mind. What counts as success here? Would that satisfy a real deployment?</p></div>
      <div className="art-rank-row"><h3>5. Human expertise is not disappearing</h3>
      <span className="art-rank-badge">Counter-narrative confirmed</span>
      <p>Nothing in this reading suggests that human expertise is becoming optional. Domain expertise matters more when a team has to judge whether an output is grounded, right for the context or safe to act on. The useful papers show where AI can help inside a workflow that experts lead.</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Critical gaps</p>
      <h2 className="art-h2">What the field still{' '} <em>underestimates</em></h2>
      <p className="art-body">Three kinds of challenge get too little space across all five patterns. People know about them. They just make a less impressive paper than a demonstration of what a model can do.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Gap analysis</span>
      <span className="ttl">Three under-discussed implementation challenges</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">01</span>
      <h3>Governance fatigue</h3>
      <p>Too little attention goes to the work of keeping systems current, governed and reviewable. Many papers discuss risk. Fewer show what governance looks like over a year of use.</p></div>
      <div className="art-card"><span className="num">02</span>
      <h3>Data messiness</h3>
      <p>The literature often assumes cleaner documents and data than institutions have. In practice, adoption stalls because source material is fragmented, outdated or politically sensitive, and no model fixes that.</p></div>
      <div className="art-card"><span className="num">03</span>
      <h3>Change management</h3>
      <p>Even when a system works, people have to trust it, understand it and know when not to use it. This gets far less attention than model capability and benchmark scores.</p></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Practical reasoning</p>
      <h2 className="art-h2">Two institutions,{' '} <em>one paper</em>, very different outcomes</h2>
      <p className="art-body">The contrast below sums up what this reading shows. The most useful GenAI work is getting narrower and more disciplined.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Decision contrast</span>
      <span className="ttl">Reading for confidence, reading for discipline</span></div>
      <div className="art-compare"><div className="art-compare-col"><span className="lbl">Reads for confidence</span>
      <ul className="art-compare-items"><li>Extracts applications. Ignores constraints.</li>
      <li>Sees a list of exciting applications and starts experimenting with whatever tools are available. Skips the sections on evaluation, challenges and limits. Confident about capability, vague about failure.</li>
      <li>Result: inconsistent outputs, mistrust when quality drops, and eventually a stall.</li></ul></div>
      <div className="art-compare-col is-positive"><span className="lbl">Reads for discipline</span>
      <ul className="art-compare-items"><li>Notes the constraints first, then chooses applications.</li>
      <li>Starts with the sections on constraints, evaluation and limits. Curates its documents, defines one narrow workflow and names the failures it will watch for before scaling.</li>
      <li>Result: something that lasts, built by people who can explain their decisions to outsiders.</li></ul></div></div></div></div>
      <div className="art-section reveal"><p className="art-eyebrow">Actionable takeaways</p>
      <h2 className="art-h2">What this means for{' '}
      <em>teams reading GenAI research</em></h2>
      <p className="art-body">These prompts are for team meetings, programme reviews or funding conversations where AI research is on the table.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Reading prompts</span>
      <span className="ttl">Four questions for every GenAI paper your team reads</span></div>
      <div className="art-card-grid"><div className="art-card"><span className="num">01</span>
      <h3>On suitability</h3>
      <p>Is this paper making a domain-specific claim or a general one? Domain-specific evidence is a better guide to real decisions.</p></div>
      <div className="art-card"><span className="num">02</span>
      <h3>On success definition</h3>
      <p>What counts as success in this paper, and would that be good enough where outputs carry consequences?</p></div>
      <div className="art-card"><span className="num">03</span>
      <h3>On replication</h3>
      <p>What would have to be true here for this result to repeat? Are our documents clean enough, and is our governance strong enough?</p></div>
      <div className="art-card"><span className="num">04</span>
      <h3>On the open question</h3>
      <p>Are we treating GenAI as a workflow to design or as a race to adopt a tool? The answer may matter more than any single benchmark.</p></div></div></div></div>
    </>
  );
}
