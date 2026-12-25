export default function RagForStemDecisionSupportBody() {
  return (
    <>
      <div className="art-section reveal"><p className="art-eyebrow">The core problem</p>
      <h2 className="art-h2">Why LLMs alone are{' '}
      <em>not enough</em>{' '}in technical work</h2>
      <div className="art-quote"><p>A language model can write fluently without having a source for what it says. In technical work, that leads to three failures at once: invented facts, answers nobody can trace, and answers that are out of date.</p>
      <cite>Rankine Innovation Lab, Knowledge Hub</cite></div>
      <p className="art-body">Large language models predict which text is likely to follow a given input, based on patterns from their training. The prose is fluent and confident, but that doesn't make it accurate or traceable. In engineering, science, operations and policy work, people need answers grounded in specific documents, methods, standards and records. A model may never have seen those documents, or may have seen them long before the current rules were written.</p>
      <p className="art-body">Retrieval-augmented generation (RAG) works on this problem directly. When a question arrives, the system finds relevant passages in a trusted knowledge base and gives them to the model, which writes its answer from them. You get readable language tied to specific documents, which is what technical decisions need.</p></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Conceptual foundations</p>
      <h2 className="art-h2">The three{' '}
      <em>grounding layers</em>{' '}that change reliability</h2>
      <p className="art-body">RAG has three layers of quality, and each deals with a different way that ungrounded answers go wrong. Institutions get the most lasting results when they treat the three as a stack.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Core architecture</span>
      <span className="ttl">Knowledge grounding layers</span></div>
      <div className="art-block-body"><div className="art-ranked"><div className="art-rank-row"><h3>1. Corpus quality</h3>
      <span className="art-rank-badge">Foundation</span>
      <p>Define which documents are allowed and keep versions clear. The system is only as trustworthy as its knowledge base. If the source material is fragmented, stale or poorly governed, the answers will be too, however good the model is.</p></div>
      <div className="art-rank-row"><h3>2. Retrieval quality</h3>
      <span className="art-rank-badge">Critical gate</span>
      <p>Get the right passages first, then worry about how the answer reads. Retrieval precision and recall measure whether the system fetches the relevant chunks and leaves out the rest. If that fails, nothing after it can succeed.</p></div>
      <div className="art-rank-row"><h3>3. Answer quality</h3>
      <span className="art-rank-badge">Decision-ready</span>
      <p>Keep answers faithful to the evidence and clear about uncertainty. Even an accurate passage can be misused if the model overstates certainty, drops the nuance or blends separate passages together.</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">System architecture</p>
      <h2 className="art-h2">The five-stage{' '}
      <em>RAG workflow</em></h2>
      <p className="art-body">Connecting a language model to a document store is not enough. Each stage can fail in its own way, and a weakness at one stage carries through to the next.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Implementation blueprint</span>
      <span className="ttl">End-to-end RAG workflow</span></div>
      <div className="art-block-body"><p className="art-block-note">Every stage has to be designed, tested and governed. A strong prompt cannot rescue weak retrieval.</p>
      <div className="art-steps"><div className="art-step-row"><span className="n">01</span>
      <div><h3>Define document boundaries</h3>
      <p>Choose the approved sources. Set version control and access rules.</p></div></div>
      <div className="art-step-row"><span className="n">02</span>
      <div><h3>Prepare &amp; index corpus</h3>
      <p>Split documents into meaningful chunks. Index them so searches by meaning work well.</p></div></div>
      <div className="art-step-row"><span className="n">03</span>
      <div><h3>Retrieve passages</h3>
      <p>Select the chunks most relevant to the question. Precision matters most here.</p></div></div>
      <div className="art-step-row"><span className="n">04</span>
      <div><h3>Generate response</h3>
      <p>Write an answer from the retrieved passages, linked to its evidence.</p></div></div>
      <div className="art-step-row"><span className="n">05</span>
      <div><h3>Review &amp; govern</h3>
      <p>Check faithfulness, scope and safety before the system is used in earnest.</p></div></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Practical application</p>
      <h2 className="art-h2">Where RAG works, and where it{' '} <em>does not</em></h2>
      <p className="art-body">RAG suits a particular kind of task: a finite, curated knowledge base where answers must trace back to documents. Without that, it adds complexity and no quality.</p>
      <p className="art-body">The most common mistake is deploying RAG before the knowledge base is stable and governed. The second is using it for new calculations, specialist judgment or authoritative decisions. A human expert has to lead that work, and retrieval helps only at the edges.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Suitability framework</span>
      <span className="ttl">Task fit assessment</span></div>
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
      <li>High-stakes clinical or safety judgments without expert review</li>
      <li>Creative tasks that benefit from open-world knowledge</li>
      <li>Settings where retrieval quality can't be maintained over time</li></ul></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Governance &amp; assurance</p>
      <h2 className="art-h2">Six questions before{' '}
      <em>deployment</em></h2>
      <p className="art-body">A good RAG system is as much an information-governance project as a model project. The architecture matters, but it only pays off if access control, document hygiene, versioning, logging and escalation are designed too. Work through these questions before moving from prototype to daily use.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Pre-deployment checklist</span>
      <span className="ttl">Governance readiness for RAG systems</span></div>
      <div className="art-block-body"><div className="art-gate-items"><div className="art-gate-item"><span className="mark">→</span>
      <p>What is the corpus? Which documents are approved, and who can update them?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Who has access to query the system, and what is restricted by role or clearance?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Which decisions are in scope, and which need human review before anyone acts?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>How is retrieval quality tested? What precision and recall standard must be maintained?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>What happens with unsafe, out-of-scope or uncertain answers? How does the system signal its own limits?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>How are updates versioned? Who reviews changes to the corpus and watches for drift in the answers?</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Critical awareness</p>
      <h2 className="art-h2">Failure modes that{' '}
      <em>retrieval cannot solve</em></h2>
      <p className="art-body">RAG reduces one kind of failure: a model answering from memory alone. Others remain. Teams that forget this often end up overconfident in a new way. The answers rest on retrieved text but are still wrong, and the errors are harder to spot because the text looks sourced.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Risk landscape</span>
      <span className="ttl">Failure modes that remain in RAG systems</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">01</span>
      <h3>Weak chunking</h3>
      <p>Badly split documents break meaning across chunks. If a clause is retrieved without the sentence that qualifies it, the answer is grounded in the text and wrong in context.</p></div>
      <div className="art-card"><span className="num">02</span>
      <h3>Retrieval mismatch</h3>
      <p>Similarity search can bring back passages that share words but not intent. A confident answer from the wrong passage is harder to catch than an obvious invention.</p></div>
      <div className="art-card"><span className="num">03</span>
      <h3>Access control gaps</h3>
      <p>If confidential material enters a shared corpus, people without clearance may see it. Information governance has to come before indexing.</p></div>
      <div className="art-card"><span className="num">04</span>
      <h3>Prompt injection</h3>
      <p>Malicious or misleading instructions hidden in indexed documents can distort the system when they are retrieved. Control and monitor where the corpus comes from.</p></div>
      <div className="art-card"><span className="num">05</span>
      <h3>Corpus staleness</h3>
      <p>A RAG system gets worse quietly when its documents stop being updated. It stays confident while its answers go out of date.</p></div>
      <div className="art-card"><span className="num">06</span>
      <h3>Confident tone mismatch</h3>
      <p>Even a grounded answer can overstate the evidence. A passage saying "may indicate" can become "demonstrates". Build faithfulness checks into review.</p></div></div></div></div>
    </>
  );
}
