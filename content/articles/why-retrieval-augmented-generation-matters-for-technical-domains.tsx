export default function WhyRetrievalAugmentedGenerationMattersForTechnicalDomainsBody() {
  return (
    <>
      <div className="art-section reveal"><p className="art-eyebrow">The Core Problem</p>
      <h2 className="art-h2">Why LLMs alone create{' '}
      <em>three concurrent failures</em>{' '}in technical work</h2>
      <div className="art-quote"><p>In technical environments, the gap between fluent language generation and source-grounded decision support creates three concurrent failures: hallucinated facts, weak traceability, and stale responses. RAG addresses all three simultaneously.</p>
      <cite>— Rankine Innovation Lab · Knowledge Hub</cite></div>
      <p className="art-body">Large language models generate language by predicting what text plausibly follows a given input — drawing on patterns absorbed during training. That produces fluent, confident prose. But fluency is not accuracy, and confidence is not traceability. In engineering, science, operations, and policy environments, users need answers grounded in specific documents, methods, standards, and institutional records — not pattern-completion from a model whose training may predate the current landscape entirely.</p>
      <p className="art-body">Retrieval-augmented generation addresses this directly. Instead of asking a model to generate from memory alone, RAG supplies relevant retrieved passages from a trusted knowledge base at the moment the query arrives. The model then generates an answer grounded in that retrieved context. The combination of linguistic fluency with document-level specificity is what makes RAG matter for technical work — not as a novelty, but as a reliability mechanism.</p></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Evidence Base</p>
      <h2 className="art-h2">Three reliability problems{' '}
      <em>retrieval is designed to address</em></h2>
      <p className="art-body">The three problems below are not theoretical — they appear consistently in real technical deployment contexts. Understanding each one precisely makes it easier to judge whether RAG is the right intervention for a specific workflow, and what residual risks remain even after retrieval grounding is in place.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Reliability Analysis</span>
      <span className="ttl">Why Ungrounded Generation Fails in Technical Environments</span></div>
      <div className="art-block-body"><p className="art-block-note">Each failure mode is addressed differently by RAG. The corpus quality layer addresses staleness. The retrieval layer addresses hallucination. The governance layer addresses traceability.</p>
      <div className="art-ranked"><div className="art-rank-row"><h3>1. Hallucination — confident falsehood</h3>
      <span className="art-rank-badge">Highest risk</span>
      <p>A model generating from training memory alone will produce plausible-sounding answers in domains where its training data was thin, outdated, or contradictory. In technical contexts — standards interpretation, method clarification, contract querying — a confident wrong answer is often worse than no answer, because it may not be detected before acting on it.</p></div>
      <div className="art-rank-row"><h3>2. Traceability failure — no verifiable source</h3>
      <span className="art-rank-badge">High risk</span>
      <p>Even when a model produces an accurate answer, the inability to point to a source passage makes the answer institutionally unusable. Technical decisions require audit trails, accountability, and the ability to check what was relied on. Ungrounded generation offers none of these — the answer exists, but its provenance does not.</p></div>
      <div className="art-rank-row"><h3>3. Staleness — answers from a frozen knowledge state</h3>
      <span className="art-rank-badge">Systemic risk</span>
      <p>A model trained on data with a knowledge cutoff is permanently behind in fast-moving domains — current regulations, updated standards, revised procurement policies, recent research findings. Retrieval against a maintained knowledge base makes freshness a property of the corpus rather than the model, which can be updated without retraining.</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Conceptual Foundation</p>
      <h2 className="art-h2">The three quality layers that{' '}
      <em>change reliability</em></h2>
      <p className="art-body">A useful way to understand RAG is through its three enabling quality layers. Each layer addresses a distinct failure mode of ungrounded generation. Institutions that treat these as a stack — rather than as separate technical concerns — build the most durable decision-support infrastructure.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Core Architecture</span>
      <span className="ttl">Three Knowledge Grounding Layers — Ordered by Dependency</span></div>
      <div className="art-block-body"><p className="art-block-note">Each layer depends on the layer below it. Strong generation quality built on weak corpus governance produces sophisticated errors. The architecture is only as reliable as its foundation.</p>
      <div className="art-ranked"><div className="art-rank-row"><h3>1. Corpus Quality</h3>
      <span className="art-rank-badge">Foundation</span>
      <p>Define allowed documents and maintain explicit version control. The system is only as trustworthy as its knowledge base. Fragmented, stale, or poorly governed source material produces fragmented, stale output regardless of how sophisticated the model is. This is the layer most organisations underinvest in — and the one that matters most.</p></div>
      <div className="art-rank-row"><h3>2. Retrieval Quality</h3>
      <span className="art-rank-badge">Critical gate</span>
      <p>Surface the right passages before evaluating generation style. Retrieval precision and recall — whether the system fetches the relevant chunks and avoids the irrelevant ones — determines whether the generation layer has anything trustworthy to work with. A strong prompt cannot rescue consistently weak retrieval.</p></div>
      <div className="art-rank-row"><h3>3. Answer Quality</h3>
      <span className="art-rank-badge">Decision layer</span>
      <p>Keep outputs faithful to evidence and clear about uncertainty. A retrieved passage that is accurate can still be misused if the generation layer overstates certainty, loses source nuance, or conflates two separate passages into one claim. Faithfulness evaluation must be built into review workflows, not assumed.</p></div></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Practical Application</p>
      <h2 className="art-h2">Where RAG works — and where{' '}
      <em>it does not</em></h2>
      <p className="art-body">RAG is not the right answer for every technical task. Its power lies in specific conditions: a finite, curated knowledge base where answers must trace back to documents, and a task that requires document-level specificity rather than open-world reasoning. When those conditions are not present, RAG adds complexity without adding reliability.</p>
      <p className="art-body">The most common misuse is deploying a RAG system before the knowledge base is stable and governed. The second most common is applying it to tasks that actually require specialist judgment, novel calculation, or accountable decision-making — tasks where human expertise must remain primary and retrieval assistance is peripheral at best.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Suitability Framework</span>
      <span className="ttl">Task Fit Assessment for RAG Deployment</span></div>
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
      <li>High-stakes safety-critical judgments without expert review</li>
      <li>Creative tasks that benefit from open-world knowledge</li>
      <li>Contexts where retrieval quality cannot be maintained over time</li></ul></div></div></div></div>
      <div className="art-section reveal reveal-delay-1"><p className="art-eyebrow">Critical Awareness</p>
      <h2 className="art-h2">Failure modes that{' '}
      <em>retrieval cannot solve</em></h2>
      <p className="art-body">RAG reduces a specific class of failure — ungrounded generation from model memory alone. But it does not eliminate all failure modes. Teams that deploy RAG without accounting for residual risks often find that the system produces a new kind of overconfidence: one that appears sourced, but is still wrong in ways that are harder to detect precisely because the answer looks attributed.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Risk Landscape</span>
      <span className="ttl">Six Residual Failure Modes in RAG Systems</span></div>
      <div className="art-card-grid cols-3"><div className="art-card"><span className="num">01</span>
      <h3>Weak Chunking</h3>
      <p>Poor document segmentation fractures meaning across chunks. A clause retrieved without its qualifying sentence produces a technically grounded but contextually wrong answer — and the source citation makes it look authoritative.</p></div>
      <div className="art-card"><span className="num">02</span>
      <h3>Retrieval Mismatch</h3>
      <p>Similarity-based retrieval can surface passages that share vocabulary but not intent. A confident-sounding answer drawn from the wrong passage is harder to catch than an obviously invented one — because the failure is less visible.</p></div>
      <div className="art-card"><span className="num">03</span>
      <h3>Access Control Gaps</h3>
      <p>Confidential material that enters a shared corpus can be surfaced to users without appropriate clearance. Information governance must be designed before indexing begins, not patched after a breach has occurred.</p></div>
      <div className="art-card"><span className="num">04</span>
      <h3>Prompt Injection</h3>
      <p>Malicious or misleading instructions embedded inside indexed documents can distort system behaviour when retrieved. Corpus provenance must be controlled and monitored — not just the model inputs.</p></div>
      <div className="art-card"><span className="num">05</span>
      <h3>Corpus Staleness</h3>
      <p>A RAG system built on a well-maintained corpus degrades silently when documents are no longer updated. The system remains confident long after its answers have become outdated — often without any visible signal to the user.</p></div>
      <div className="art-card"><span className="num">06</span>
      <h3>Confident Tone Mismatch</h3>
      <p>Even grounded generation can overstate evidence. A passage saying “may indicate” can become “demonstrates” in the generated answer. Faithfulness evaluation must be built into review workflows as an explicit quality gate.</p></div></div></div></div>
      <div className="art-section reveal"><p className="art-eyebrow">Governance &amp; Assurance</p>
      <h2 className="art-h2">Six questions before{' '}
      <em>any RAG system goes operational</em></h2>
      <p className="art-body">A high-quality RAG system is as much an information-governance project as a model project. The technical architecture matters, but it only delivers institutional value if access control, document hygiene, versioning, logging, and escalation policies are also designed. A RAG system without governance is a sophisticated liability, not a capability.</p>
      <div className="art-block reveal"><div className="art-block-head"><span className="lbl">Pre-Deployment Governance Checklist</span>
      <span className="ttl">Six questions that must be answered before operational use</span></div>
      <div className="art-block-body"><div className="art-gate-items"><div className="art-gate-item"><span className="mark">→</span>
      <p>What is the corpus — which documents are approved, and who owns the process of adding, removing, and versioning them?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>Who has access to query the system, and what information is restricted by role, clearance, or sensitivity classification?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>What decision tasks are explicitly in scope — and which tasks require human expert review before any action is taken?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>How is retrieval quality tested and monitored? What precision and recall standard must be maintained before and after deployment?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>What is the protocol for unsafe, out-of-scope, or highly uncertain answers? How does the system signal its own limits?</p></div>
      <div className="art-gate-item"><span className="mark">→</span>
      <p>How are corpus updates versioned and communicated? Who monitors for output drift as source material changes over time?</p></div></div></div></div></div>
    </>
  );
}
