export default function WhyRetrievalAugmentedGenerationMattersForTechnicalDomainsBody() {
  return (
    <>
      <div className="art-section reveal"><p className="art-eyebrow">The core problem</p>
      <h2 className="art-h2">Why LLMs alone create{' '} <em>three failures at once</em>{' '}in technical work</h2>
      <div className="art-quote"><p>Fluent text is easy to generate. Text you can trace to a source is harder. In technical work that gap causes three failures: invented facts, answers nobody can trace, and answers that are out of date. RAG is designed to deal with all three.</p>
      <cite>Rankine Innovation Lab, Knowledge Hub</cite></div>
      <p className="art-body">Large language models predict which text is likely to follow a given input, based on patterns from their training. The result reads well and sounds confident, whether or not it is accurate. Engineers, scientists, operators and policy teams need answers grounded in specific documents, methods, standards and records. A model's training may predate the current ones entirely.</p>
      <p className="art-body">Retrieval-augmented generation takes a direct approach. When a query arrives, it pulls relevant passages from a trusted knowledge base and hands them to the model, which answers from that context. RAG matters in technical work because it ties readable language to specific documents, and that makes answers more reliable.</p></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Evidence base</p>
      <h2 className="art-h2">Three reliability problems{' '}
      <em>retrieval is designed to address</em></h2>
      <p className="art-body">These problems show up again and again when language models are used in technical settings. Knowing each one precisely helps you judge whether RAG suits a workflow, and which risks remain after retrieval is in place.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Reliability analysis</span>
      <span className="ttl">Why ungrounded generation fails in technical work</span></div>
      <div className="art-block-body"><p className="art-block-note">RAG tackles each failure in a different place. The corpus layer deals with staleness, the retrieval layer with hallucination, and the governance layer with traceability.</p>
      <div className="art-ranked"><div className="art-rank-row"><h3>1. Hallucination: confident falsehood</h3>
      <span className="art-rank-badge">Highest risk</span>
      <p>A model working from its training alone will give plausible answers even where that training was thin, outdated or contradictory. When someone is interpreting a standard, clarifying a method or querying a contract, a confident wrong answer is often worse than none, because it may go unnoticed until someone acts on it.</p></div>
      <div className="art-rank-row"><h3>2. Traceability failure: no source to check</h3>
      <span className="art-rank-badge">High risk</span>
      <p>An accurate answer is still unusable in an institution if nobody can point to where it came from. Technical decisions need an audit trail, accountability and a way to check what was relied on. Ungrounded generation gives you the answer without any of that.</p></div>
      <div className="art-rank-row"><h3>3. Staleness: knowledge frozen in time</h3>
      <span className="art-rank-badge">Systemic risk</span>
      <p>A model with a training cutoff is always behind on current regulations, updated standards, revised procurement policy and new research. With retrieval, freshness depends on the knowledge base, which can be updated without retraining the model.</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Conceptual foundation</p>
      <h2 className="art-h2">The three quality layers that{' '}
      <em>change reliability</em></h2>
      <p className="art-body">RAG depends on three layers of quality, each covering a different way that ungrounded answers go wrong. Institutions get the most lasting results when they treat the three as a stack.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Core architecture</span>
      <span className="ttl">Three grounding layers, in order of dependency</span></div>
      <div className="art-block-body"><p className="art-block-note">Each layer depends on the one below it. Good generation on top of a badly governed corpus only produces more polished errors.</p>
      <div className="art-ranked"><div className="art-rank-row"><h3>1. Corpus quality</h3>
      <span className="art-rank-badge">Foundation</span>
      <p>Define which documents are allowed and keep strict version control. The system is only as trustworthy as its knowledge base. If the source material is fragmented, stale or poorly governed, the answers will be too, however good the model is. Most organisations underinvest in this layer, and it matters most.</p></div>
      <div className="art-rank-row"><h3>2. Retrieval quality</h3>
      <span className="art-rank-badge">Critical gate</span>
      <p>Get the right passages before judging how the answer reads. Retrieval precision and recall measure whether the system fetches the relevant chunks and leaves out the rest. They decide whether the model has anything trustworthy to work with. A strong prompt cannot rescue weak retrieval.</p></div>
      <div className="art-rank-row"><h3>3. Answer quality</h3>
      <span className="art-rank-badge">Decision layer</span>
      <p>Keep answers faithful to the evidence and clear about uncertainty. Even an accurate passage can be misused if the model overstates certainty, drops the nuance or merges two passages into one claim. Build faithfulness checks into review. Don't assume them.</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Practical application</p>
      <h2 className="art-h2">Where RAG works, and where{' '} <em>it does not</em></h2>
      <p className="art-body">RAG suits tasks with a finite, curated knowledge base, where answers must trace back to documents and open-world reasoning isn't needed. Without those conditions, it adds complexity and no reliability.</p>
      <p className="art-body">The most common mistake is deploying RAG before the knowledge base is stable and governed. The second is applying it to specialist judgment, new calculations or accountable decisions. A human expert has to lead that work, and retrieval helps only at the edges.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Suitability framework</span>
      <span className="ttl">Which tasks suit RAG</span></div>
      <div className="art-compare"><div className="art-compare-col is-positive"><span className="lbl">Strong fit</span>
      <ul className="art-compare-items"><li>SOP interpretation and policy questions</li>
      <li>Clarifying standards from curated documents</li>
      <li>Technical briefings from an institution's own library</li>
      <li>Querying and comparing contract documents</li>
      <li>Support during engineering stages with a known set of sources</li>
      <li>Literature synthesis from trusted, approved papers</li></ul></div>
      <div className="art-compare-col"><span className="lbl">Poor fit</span>
      <ul className="art-compare-items"><li>New engineering calculations or derivations</li>
      <li>Decisions that need formal reasoning and carry legal accountability</li>
      <li>Work with unstable, outdated or ungoverned source material</li>
      <li>High-stakes safety judgments without expert review</li>
      <li>Creative tasks that benefit from open-world knowledge</li>
      <li>Settings where retrieval quality can't be maintained over time</li></ul></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Critical awareness</p>
      <h2 className="art-h2">Failure modes that{' '}
      <em>retrieval cannot solve</em></h2>
      <p className="art-body">RAG reduces one kind of failure: a model answering from memory alone. Other risks remain. Teams that overlook them often become overconfident in a new way, because an answer with a citation looks right even when it is wrong.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Risk landscape</span>
      <span className="ttl">Six failure modes that remain in RAG systems</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">01</span>
      <h3>Weak chunking</h3>
      <p>Badly split documents break meaning across chunks. If a clause is retrieved without the sentence that qualifies it, the answer is wrong in context, and the citation makes it look authoritative.</p></div>
      <div className="art-card"><span className="num">02</span>
      <h3>Retrieval mismatch</h3>
      <p>Similarity search can bring back passages that share words but not intent. A confident answer from the wrong passage is harder to catch than an obvious invention.</p></div>
      <div className="art-card"><span className="num">03</span>
      <h3>Access control gaps</h3>
      <p>If confidential material enters a shared corpus, people without clearance may see it. Design information governance before indexing. After a breach it is too late.</p></div>
      <div className="art-card"><span className="num">04</span>
      <h3>Prompt injection</h3>
      <p>Malicious or misleading instructions hidden in indexed documents can distort the system when they are retrieved. Control and monitor where the corpus comes from, as well as what users type in.</p></div>
      <div className="art-card"><span className="num">05</span>
      <h3>Corpus staleness</h3>
      <p>A RAG system gets worse quietly when its documents stop being updated. It stays confident long after its answers are out of date, often with nothing to warn the user.</p></div>
      <div className="art-card"><span className="num">06</span>
      <h3>Confident tone mismatch</h3>
      <p>Even a grounded answer can overstate the evidence. A passage saying "may indicate" can become "demonstrates". Make faithfulness an explicit check during review.</p></div></div></div></div>
      <div className="art-section reveal"><p className="art-eyebrow">Governance &amp; assurance</p>
      <h2 className="art-h2">Six questions before{' '} <em>any RAG system goes live</em></h2>
      <p className="art-body">A good RAG system is as much an information-governance project as a model project. The architecture matters, but it only pays off if access control, document hygiene, versioning, logging and escalation are designed too. Without governance, a RAG system is a liability.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Pre-deployment governance checklist</span>
      <span className="ttl">Six questions to answer before daily use</span></div>
      <div className="art-block-body"><div className="art-gate-items"><div className="art-gate-item"><span className="mark">→</span>
      <p>What is the corpus? Which documents are approved, and who adds, removes and versions them?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Who can query the system, and what is restricted by role, clearance or sensitivity?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Which decisions are in scope, and which need expert review before anyone acts?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>How is retrieval quality tested and monitored? What precision and recall must be maintained before and after deployment?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>What happens with unsafe, out-of-scope or very uncertain answers? How does the system signal its own limits?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>How are corpus updates versioned and communicated? Who watches for drift in the answers as the source material changes?</p></div></div></div></div></div>
    </>
  );
}
