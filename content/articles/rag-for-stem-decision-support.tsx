export default function RagForStemDecisionSupportBody() {
  return (
    <>
      <div className="art-section reveal"><p className="art-eyebrow">The Core Problem</p>
      <h2 className="art-h2">Why LLMs alone are{' '}
      <em>not enough</em>{' '}in technical work</h2>
      <div className="art-quote"><p>In technical environments, the gap between fluent language generation and source-grounded decision support creates three concurrent failures: hallucinated facts, weak traceability, and stale responses.</p>
      <cite>— Rankine Innovation Lab · Knowledge Hub</cite></div>
      <p className="art-body">Large language models generate language by predicting what text plausibly follows a given input — drawing on patterns absorbed during training. That process produces fluent, confident prose. But fluency is not accuracy, and confidence is not traceability. In engineering, science, operations, and policy-heavy environments, users need answers grounded in specific documents, methods, standards, and institutional records — not pattern-completion from a model that may not have encountered those documents, or that encountered them months or years before the current policy landscape.</p>
      <p className="art-body">Retrieval-augmented generation (RAG) addresses this directly. Instead of asking a model to generate from memory alone, RAG supplies relevant retrieved passages from a trusted knowledge base at the moment the query arrives. The model then generates an answer grounded in that retrieved context. The result is a system that combines linguistic fluency with document-level specificity — a combination that matters enormously in technical decision workflows.</p></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Conceptual Foundations</p>
      <h2 className="art-h2">The three{' '}
      <em>grounding layers</em>{' '}that change reliability</h2>
      <p className="art-body">A useful way to understand RAG is through its three quality layers. Each layer addresses a distinct failure mode of ungrounded generation. Institutions that treat these as a stack — rather than as separate concerns — build the most durable decision-support infrastructure.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Core Architecture</span>
      <span className="ttl">Knowledge Grounding Layers</span></div>
      <div className="art-block-body"><div className="art-ranked"><div className="art-rank-row"><h3>1. Corpus Quality</h3>
      <span className="art-rank-badge">Foundation</span>
      <p>Define allowed documents and keep versioning explicit. The system is only as trustworthy as its knowledge base. Fragmented, stale, or poorly governed source material produces fragmented, stale output regardless of model sophistication.</p></div>
      <div className="art-rank-row"><h3>2. Retrieval Quality</h3>
      <span className="art-rank-badge">Critical Gate</span>
      <p>Surface the right passages before evaluating generation style. Retrieval precision and recall — whether the system fetches the relevant chunks and avoids the irrelevant ones — determines whether the rest of the pipeline has a chance to succeed.</p></div>
      <div className="art-rank-row"><h3>3. Answer Quality</h3>
      <span className="art-rank-badge">Decision-Ready</span>
      <p>Keep outputs faithful to evidence and clear about uncertainty. A retrieved passage that is accurate can still be misused if the generation layer overstates certainty, loses the source nuance, or conflates separate passages.</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">System Architecture</p>
      <h2 className="art-h2">The five-stage{' '}
      <em>RAG workflow</em></h2>
      <p className="art-body">A practical RAG workflow is not simply a matter of connecting a language model to a document store. Each stage has failure modes that must be designed against. Weakness at any stage propagates forward.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Implementation Blueprint</span>
      <span className="ttl">End-to-End RAG Workflow</span></div>
      <div className="art-block-body"><p className="art-block-note">Each stage must be explicitly designed, tested, and governed. A strong prompt cannot rescue consistently weak retrieval.</p>
      <div className="art-steps"><div className="art-step-row"><span className="n">01</span>
      <div><h3>Define Document Boundaries</h3>
      <p>Curate approved sources. Establish version control and access rules.</p></div></div>
      <div className="art-step-row"><span className="n">02</span>
      <div><h3>Prepare &amp; Index Corpus</h3>
      <p>Chunk documents meaningfully. Index for semantic search quality.</p></div></div>
      <div className="art-step-row"><span className="n">03</span>
      <div><h3>Retrieve Passages</h3>
      <p>Select most relevant chunks for the incoming query. Precision matters here above all.</p></div></div>
      <div className="art-step-row"><span className="n">04</span>
      <div><h3>Generate Response</h3>
      <p>Produce an evidence-linked answer using the retrieved context window.</p></div></div>
      <div className="art-step-row"><span className="n">05</span>
      <div><h3>Review &amp; Govern</h3>
      <p>Evaluate faithfulness, scope compliance, and safety before deployment use.</p></div></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Practical Application</p>
      <h2 className="art-h2">Where RAG works — and where it{' '}
      <em>does not</em></h2>
      <p className="art-body">RAG is not the right answer for every technical task. Its power lies in specific conditions: a finite, curated knowledge base where answers must trace back to documents. When those conditions are not present, RAG adds complexity without adding quality.</p>
      <p className="art-body">The most common misuse is deploying a RAG system before the knowledge base is stable and governed. The second most common is using it for tasks that actually require novel calculation, specialist judgment, or authoritative decision-making — tasks where human expertise must remain primary and retrieval assistance is peripheral at best.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Suitability Framework</span>
      <span className="ttl">Task Fit Assessment</span></div>
      <div className="art-compare"><div className="art-compare-col is-positive"><span className="lbl">Strong Fit</span>
      <ul className="art-compare-items"><li>SOP interpretation and policy support queries</li>
      <li>Standards clarification over curated documents</li>
      <li>Technical briefing from institutional knowledge libraries</li>
      <li>Contract document querying and comparison</li>
      <li>Engineering-stage application support with known source base</li>
      <li>Literature synthesis over trusted, approved corpora</li></ul></div>
      <div className="art-compare-col"><span className="lbl">Poor Fit</span>
      <ul className="art-compare-items"><li>Tasks requiring novel engineering calculation or derivation</li>
      <li>Decisions requiring formal reasoning with legal accountability</li>
      <li>Work where source material is unstable, outdated, or ungoverned</li>
      <li>High-stakes clinical or safety-critical judgments without expert review</li>
      <li>Creative or generative tasks that benefit from open-world knowledge</li>
      <li>Contexts where retrieval quality cannot be maintained over time</li></ul></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Governance &amp; Assurance</p>
      <h2 className="art-h2">Six questions before{' '}
      <em>deployment</em></h2>
      <p className="art-body">A high-quality RAG system is as much an information-governance project as a model project. The technical architecture matters, but it only delivers institutional value if access control, document hygiene, versioning, logging, and escalation policies are also designed. Work through these questions before moving from prototype to operational use.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Pre-Deployment Checklist</span>
      <span className="ttl">Governance readiness for RAG systems</span></div>
      <div className="art-block-body"><div className="art-gate-items"><div className="art-gate-item"><span className="mark">→</span>
      <p>What is the corpus? Which documents are approved, and who can update them?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Who has access to query the system, and what is restricted by role or clearance?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>What decision tasks are explicitly in scope — and which tasks require human review before action?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>How is retrieval quality tested? What precision and recall standard must be maintained?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>What is the protocol for unsafe, out-of-scope, or uncertain answers? How does the system signal its own limits?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>How are updates versioned over time? Who reviews corpus changes and monitors output drift?</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Critical Awareness</p>
      <h2 className="art-h2">Failure modes that{' '}
      <em>retrieval cannot solve</em></h2>
      <p className="art-body">RAG reduces a specific class of failure — ungrounded generation from model memory alone. But it does not eliminate all failure modes. Teams that deploy RAG without accounting for these risks often find that the system produces a new kind of overconfidence: one grounded in retrieved text, but still wrong in ways that are harder to detect precisely because the text looks sourced.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Risk Landscape</span>
      <span className="ttl">Residual Failure Modes in RAG Systems</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">01</span>
      <h3>Weak Chunking</h3>
      <p>Poor document segmentation fractures meaning across chunks. A clause retrieved without its qualifying sentence produces a technically grounded but contextually wrong answer.</p></div>
      <div className="art-card"><span className="num">02</span>
      <h3>Retrieval Mismatch</h3>
      <p>Similarity-based retrieval can surface passages that share vocabulary but not intent. A confident-sounding answer drawn from the wrong passage is harder to catch than an obviously invented one.</p></div>
      <div className="art-card"><span className="num">03</span>
      <h3>Access Control Gaps</h3>
      <p>Confidential material that enters a shared corpus can be surfaced to users without appropriate clearance. Information governance must be designed before indexing begins, not patched after.</p></div>
      <div className="art-card"><span className="num">04</span>
      <h3>Prompt Injection</h3>
      <p>Malicious or misleading instructions embedded inside indexed documents can distort system behaviour when retrieved. Corpus provenance must be controlled and monitored.</p></div>
      <div className="art-card"><span className="num">05</span>
      <h3>Corpus Staleness</h3>
      <p>A RAG system built on a well-maintained corpus degrades silently when documents are no longer updated. The system remains confident; its answers become progressively outdated.</p></div>
      <div className="art-card"><span className="num">06</span>
      <h3>Confident Tone Mismatch</h3>
      <p>Even grounded generation can overstate evidence. A passage saying “may indicate” can become “demonstrates” in the generated answer. Faithfulness evaluation must be built into review workflows.</p></div></div></div></div>
    </>
  );
}
