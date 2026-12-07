import type { ReactNode } from 'react';
import type { ComponentType } from 'react';
import CircularEconomyForConstructionBody from './circular-economy-for-construction';
import ClimateSmartAgricultureThreePillarsBody from './climate-smart-agriculture-three-pillars';
import MyceliumAndSoilResilienceBody from './mycelium-and-soil-resilience';
import RagForStemDecisionSupportBody from './rag-for-stem-decision-support';
import WhatBiogeotechnicsIsAndWhyItMattersBody from './what-biogeotechnics-is-and-why-it-matters';
import WhyRetrievalAugmentedGenerationMattersForTechnicalDomainsBody from './why-retrieval-augmented-generation-matters-for-technical-domains';
import WhyWaterIntelligenceIsBecomingAStrategicCapabilityBody from './why-water-intelligence-is-becoming-a-strategic-capability';
import AiAdoptionReadinessForResearchTeamsBody from './ai-adoption-readiness-for-research-teams';
import CircularityReadinessModelForInfrastructureDecisionsBody from './circularity-readiness-model-for-infrastructure-decisions';
import ScreeningFrameworkForBioBasedMaterialInnovationBody from './screening-framework-for-bio-based-material-innovation';
import WhatMyceliumBasedEngineeringChangesAboutSustainabilityConversationsBody from './what-mycelium-based-engineering-changes-about-sustainability-conversations';
import WhatRepeatedReadingOfGenaiPapersIsRevealingBody from './what-repeated-reading-of-genai-papers-is-revealing';
import WhereSmartSystemAmbitionCollidesWithDataRealityBody from './where-smart-system-ambition-collides-with-data-reality';
import HowToDesignALowCostEnvironmentalMonitoringPilotBody from './how-to-design-a-low-cost-environmental-monitoring-pilot';
import HowToRunASmallAiForStemCapabilitySessionBody from './how-to-run-a-small-ai-for-stem-capability-session';
import HowToTurnAResearchPaperIntoADecisionBriefBody from './how-to-turn-a-research-paper-into-a-decision-brief';

export type ArticleCategory = 'explainers' | 'frameworks' | 'lab-notes' | 'playbooks';

export type Article = {
  slug: string;
  category: ArticleCategory;
  categoryLabel: string;
  categorySingular: string;
  title: string;
  description: string;
  badge: string;
  heroTitle: ReactNode;
  dek: string;
  domain: string;
  readTime: string;
  level: string;
  refs: ReactNode[];
  metaItems: { main: string; sub: string }[];
  related: { tag: string; title: string; href: string }[];
  engage: string;
  Body: ComponentType;
};

export const CATEGORY_LABELS: Record<ArticleCategory, { plural: string; singular: string }> = {
  explainers: { plural: 'Explainers', singular: 'Explainer' },
  frameworks: { plural: 'Frameworks', singular: 'Framework' },
  'lab-notes': { plural: 'Lab Notes', singular: 'Lab Note' },
  playbooks: { plural: 'Playbooks', singular: 'Playbook' },
};

export const ARTICLES: Article[] = [
  {
    slug: "circular-economy-for-construction",
    category: "explainers",
    categoryLabel: "Explainers",
    categorySingular: "Explainer",
    title: "Circular Economy for Construction — Knowledge Hub | Rankine Innovation Lab",
    description: "Circular economy is one of the most overused phrases in sustainability conversations. In construction, it is often reduced to better recycling.",
    badge: "Explainer · Sustainability & Circularity",
    heroTitle: <>Circular Economy<br />for{' '}
<em>Construction</em></>,
    dek: "Circular economy is one of the most overused phrases in sustainability conversations. In construction, it is often reduced to better recycling. This explainer pushes against that simplification — framing circularity as a full system in which materials retain value through repair, reuse, remanufacture, and more.",
    domain: "Sustainability & Circularity",
    readTime: "8 min read",
    level: "Practitioner Level",
    refs: [<>Founder-connected evidence:{' '}
<em>Modelling the relationship between circular economy barriers and drivers for the sustainable construction industry.</em></>, <>Ellen MacArthur Foundation: Circular economy framework overview and sector applications.</>, <>European Commission: Circular Economy Action Plan — built environment applications.</>, <>Related forthcoming resource:{' '}
<em>Circularity Readiness Matrix for SMEs</em>{' '}— Rankine Knowledge Hub.</>],
    metaItems: [{"main":"Sustainability & Circularity","sub":"Core domain · Featured resource"},{"main":"Practitioner Level","sub":"SMEs · Project teams · Decision-makers"},{"main":"8 min read · 5 infographics","sub":"Updated 2025"}],
    related: [{"tag":"Framework","title":"A Circularity Readiness Model for Infrastructure Decisions","href":"/knowledge-hub/frameworks/circularity-readiness-model-for-infrastructure-decisions"},{"tag":"Framework","title":"Screening Framework for Bio-Based Material Innovation","href":"/knowledge-hub/frameworks/screening-framework-for-bio-based-material-innovation"},{"tag":"Playbook","title":"How to Design a Low-Cost Environmental Monitoring Pilot","href":"/knowledge-hub/playbooks/how-to-design-a-low-cost-environmental-monitoring-pilot"}],
    engage: "This explainer connects to our Circularity Readiness programmes and research partnerships. If you are working on circular economy implementation in the built environment, we would like to hear from you.",
    Body: CircularEconomyForConstructionBody,
  },
  {
    slug: "climate-smart-agriculture-three-pillars",
    category: "explainers",
    categoryLabel: "Explainers",
    categorySingular: "Explainer",
    title: "Climate Smart Agriculture — Knowledge Hub | Rankine Innovation Lab",
    description: "Climate-smart agriculture is widely referenced in agriculture and sustainability conversations but is often used without operational clarity. This explainer translates the three-pillar framing into measurable indicators.",
    badge: "Explainer · Smart Agriculture & Food Security",
    heroTitle: <>Climate-Smart<br />
<em>Agriculture</em></>,
    dek: "Climate-smart agriculture is widely referenced in agriculture and sustainability conversations but is often used without operational clarity. This explainer translates the familiar three-pillar framing into measurable indicators, real-world trade-offs, and field decisions — the moves that turn a label into a planning tool.",
    domain: "Smart Agriculture & Food Security",
    readTime: "7 min read",
    level: "Practitioner · Field Teams",
    refs: [<>FAO climate-smart agriculture concept framing and three-pillar structure — primary reference spine.</>, <>Related forward resource:{' '}
<em>Playbook for a Climate-Smart Agriculture Monitoring Dashboard</em>{' '}— Rankine Knowledge Hub.</>, <>Related resource: food systems mapping and indicator/governance resources in the Rankine resource library.</>],
    metaItems: [{"main":"Smart Agriculture & Food Security","sub":"Core domain · Featured resource"},{"main":"Field Teams · Programme Leads","sub":"Practitioners · Funders · Policy teams"},{"main":"7 min read · 4 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"Why Water Intelligence Is Becoming a Strategic Capability","href":"/knowledge-hub/explainers/why-water-intelligence-is-becoming-a-strategic-capability"},{"tag":"Playbook","title":"How to Design a Low-Cost Environmental Monitoring Pilot","href":"/knowledge-hub/playbooks/how-to-design-a-low-cost-environmental-monitoring-pilot"},{"tag":"Lab Note","title":"Where Smart-System Ambition Collides with Data Reality","href":"/knowledge-hub/lab-notes/where-smart-system-ambition-collides-with-data-reality"}],
    engage: "This explainer connects to our Smart Agriculture programmes and field partnerships. If you are designing or evaluating a CSA initiative, we would like to hear from you.",
    Body: ClimateSmartAgricultureThreePillarsBody,
  },
  {
    slug: "mycelium-and-soil-resilience",
    category: "explainers",
    categoryLabel: "Explainers",
    categorySingular: "Explainer",
    title: "Mycelium and Soil Resilience — Knowledge Hub | Rankine Innovation Lab",
    description: "Mycelium sits at the intersection of biology, materials, and sustainability. This explainer anchors the conversation in what the research actually shows, and where field validation is still needed.",
    badge: "Explainer · Sustainability & Circularity",
    heroTitle: <>Mycelium and<br />
<em>Soil Resilience</em></>,
    dek: "Mycelium is sometimes discussed with excitement because it sits at the intersection of biology, materials, and sustainability — yet many audiences lack a clear picture of where the evidence is strongest and where it remains provisional. This explainer anchors the conversation in what the research actually shows, and where field validation is still needed.",
    domain: "Sustainability & Circularity",
    readTime: "6 min read",
    level: "Practitioner · Research Teams",
    refs: [<>Founder-connected evidence:{' '}
<em>Effect of Engineered Fungal Mycelium Growth on Infiltration and Erosion Resistance in Fire-Affected Soils.</em></>, <>Supporting trajectory:{' '}
<em>Mycelium-Based Leather-Like Materials for Sustainable Geotechnical Applications</em>{' '}— Rankine research synthesis inventory.</>, <>Companion resource: Screening Framework for Bio-Based Material Innovation — Rankine Knowledge Hub.</>],
    metaItems: [{"main":"Sustainability & Circularity","sub":"Core domain · Featured resource"},{"main":"Practitioner · Research Teams","sub":"Geotechnics · Environmental design"},{"main":"6 min read · 4 modules","sub":"Updated 2025"}],
    related: [{"tag":"Framework","title":"Screening Framework for Bio-Based Material Innovation","href":"/knowledge-hub/frameworks/screening-framework-for-bio-based-material-innovation"},{"tag":"Lab Note","title":"What Mycelium-Based Engineering Changes About Sustainability Conversations","href":"/knowledge-hub/lab-notes/what-mycelium-based-engineering-changes-about-sustainability-conversations"},{"tag":"Explainer","title":"What Biogeotechnics Is and Why It Matters","href":"/knowledge-hub/explainers/what-biogeotechnics-is-and-why-it-matters"}],
    engage: "This explainer connects to our sustainability research and bio-based material programmes. If you are working on mycelium-linked or biogeotechnical interventions, we would like to hear from you.",
    Body: MyceliumAndSoilResilienceBody,
  },
  {
    slug: "rag-for-stem-decision-support",
    category: "explainers",
    categoryLabel: "Explainers",
    categorySingular: "Explainer",
    title: "RAG for STEM Decision Support — Knowledge Hub | Rankine Innovation Lab",
    description: "Large language models are persuasive pattern generators, but they are poor substitutes for current, authoritative, domain-specific knowledge. Retrieval-augmented generation is the practical pattern for reducing that gap.",
    badge: "Explainer · AI for STEM Innovation",
    heroTitle: <>RAG for STEM<br />
<em>Decision Support</em></>,
    dek: "Large language models are persuasive pattern generators, but they are poor substitutes for current, authoritative, domain-specific knowledge. In technical environments, that gap creates three problems at once: hallucinated facts, weak traceability, and stale responses. Retrieval-augmented generation is the practical pattern for reducing those weaknesses.",
    domain: "AI for STEM Innovation",
    readTime: "8 min read",
    level: "Technical Practitioner",
    refs: [<>Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks — Lewis et al. (foundational RAG architecture paper).</>, <>NIST AI Risk Management Framework: Govern, Map, Measure, Manage — applied to AI assurance in institutional contexts.</>, <>Applied evidence from construction-sector generative AI studies on quality, relevance, reproducibility, and retrieval discipline.</>],
    metaItems: [{"main":"AI for STEM Innovation","sub":"Core domain · Featured resource"},{"main":"Technical Practitioner","sub":"Research teams · Infrastructure orgs"},{"main":"8 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Framework","title":"AI Adoption Readiness for Research Teams","href":"/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"},{"tag":"Explainer","title":"Why RAG Matters for Technical Domains","href":"/knowledge-hub/explainers/why-retrieval-augmented-generation-matters-for-technical-domains"},{"tag":"Playbook","title":"How to Run a Small AI-for-STEM Capability Session","href":"/knowledge-hub/playbooks/how-to-run-a-small-ai-for-stem-capability-session"}],
    engage: "This explainer connects to our AI for STEM programmes and research translation work. If you are building or evaluating retrieval-grounded systems for technical environments, we would like to hear from you.",
    Body: RagForStemDecisionSupportBody,
  },
  {
    slug: "what-biogeotechnics-is-and-why-it-matters",
    category: "explainers",
    categoryLabel: "Explainers",
    categorySingular: "Explainer",
    title: "What Biogeotechnics Is and Why It Matters — Knowledge Hub | Rankine Innovation Lab",
    description: "Biogeotechnics sits at the intersection of biology, soil behaviour, materials science, and engineering performance. It asks how living systems, b",
    badge: "Explainer · Cross-Disciplinary Innovation",
    heroTitle: <>What Biogeotechnics Is<br />and{' '}
<em>Why It Matters</em></>,
    dek: "Biogeotechnics sits at the intersection of biology, soil behaviour, materials science, and engineering performance. It asks how living systems, biological agents, or biologically derived materials can change the properties of soil and related geotechnical systems in ways that are useful, measurable, and potentially more sustainable than conventional approaches. This explainer makes that intersection practical.",
    domain: "Cross-Disciplinary Innovation",
    readTime: "7 min read",
    level: "Practitioner · Research Teams",
    refs: [<>Founder-connected evidence base: fire-affected soils paper, fibre-reinforced soil work, and the mycelium-based leather-like materials review.</>, <>Companion resources: Mycelium and Soil Resilience (Explainer), Screening Framework for Bio-Based Material Innovation (Framework) — Rankine Knowledge Hub.</>],
    metaItems: [{"main":"Cross-Disciplinary Innovation","sub":"Core domain · Featured resource"},{"main":"Practitioner · Research Teams","sub":"Geotechnics · Environmental engineering"},{"main":"7 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"Mycelium and Soil Resilience: What the Evidence Shows","href":"/knowledge-hub/explainers/mycelium-and-soil-resilience"},{"tag":"Framework","title":"A Screening Framework for Bio-Based Material Innovation","href":"/knowledge-hub/frameworks/screening-framework-for-bio-based-material-innovation"},{"tag":"Lab Note","title":"What Mycelium-Based Engineering Changes About Sustainability Conversations","href":"/knowledge-hub/lab-notes/what-mycelium-based-engineering-changes-about-sustainability-conversations"}],
    engage: "This explainer connects to our cross-disciplinary innovation and sustainability programmes. If you are working on biogeotechnical research or bio-based material applications, we would like to hear from you.",
    Body: WhatBiogeotechnicsIsAndWhyItMattersBody,
  },
  {
    slug: "why-retrieval-augmented-generation-matters-for-technical-domains",
    category: "explainers",
    categoryLabel: "Explainers",
    categorySingular: "Explainer",
    title: "Why Retrieval-Augmented Generation Matters for Technical Domains — Knowledge Hub | Rankine Innovation Lab",
    description: "Large language models are fluent and confident, but fluency is not accuracy. Retrieval-augmented generation is the practical pattern that narrows the gap between persuasive generation and source-grounded decision support.",
    badge: "Explainer · AI for STEM Innovation",
    heroTitle: <>Why Retrieval-Augmented<br />Generation Matters for<br />
<em>Technical Domains</em></>,
    dek: "Large language models are fluent and confident — but fluency is not accuracy, and confidence is not traceability. In technical work, users need answers grounded in specific documents, standards, and institutional records. Retrieval-augmented generation is the practical pattern that narrows that gap between persuasive generation and source-grounded decision support.",
    domain: "AI for STEM Innovation",
    readTime: "7 min read",
    level: "Technical Practitioner",
    refs: [<>Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks — Lewis et al. (foundational RAG architecture paper establishing the retrieval-then-generate pattern).</>, <>NIST AI Risk Management Framework: Govern, Map, Measure, Manage — applied to AI assurance in institutional deployment contexts.</>, <>Applied evidence from construction-sector and water-domain generative AI studies on quality, relevance, reproducibility, and retrieval discipline.</>, <>Related resource: RAG for STEM Decision Support — Rankine Knowledge Hub. Provides a practitioner-focused workflow treatment of RAG implementation for technical teams.</>, <>Related resource: AI Adoption Readiness for Research Teams — Rankine Knowledge Hub. The readiness framework that precedes responsible RAG deployment.</>],
    metaItems: [{"main":"AI for STEM Innovation","sub":"Core domain · Featured resource"},{"main":"Technical Practitioner","sub":"Research teams · Infrastructure orgs"},{"main":"7 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"RAG for STEM Decision Support","href":"/knowledge-hub/explainers/rag-for-stem-decision-support"},{"tag":"Framework","title":"AI Adoption Readiness for Research Teams","href":"/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"},{"tag":"Playbook","title":"How to Run a Small AI-for-STEM Capability Session","href":"/knowledge-hub/playbooks/how-to-run-a-small-ai-for-stem-capability-session"}],
    engage: "This explainer connects to our AI for STEM programmes and research translation work. If you are building or evaluating retrieval-grounded systems for technical environments, we would like to hear from you.",
    Body: WhyRetrievalAugmentedGenerationMattersForTechnicalDomainsBody,
  },
  {
    slug: "why-water-intelligence-is-becoming-a-strategic-capability",
    category: "explainers",
    categoryLabel: "Explainers",
    categorySingular: "Explainer",
    title: "Why Water Intelligence Is Becoming a Strategic Capability — Knowledge Hub | Rankine Innovation Lab",
    description: "Water is often treated as an infrastructure service issue when it is really a strategic capability issue. Water intelligence reframes the question from having sensors to observing, interpreting, and acting before failure becomes visible.",
    badge: "Explainer · Smart Agriculture & Food Security",
    heroTitle: <>Why Water Intelligence<br />Is Becoming a<br />
<em>Strategic Capability</em></>,
    dek: "Water is often treated as an infrastructure service issue when it is really a strategic capability issue. Institutions, farms, and field programmes all make critical decisions about availability, quality, timing, and risk — yet those decisions are often made with fragmented data and weak monitoring. Water intelligence reframes the question from “do we have sensors?” to “can we observe, interpret, and act before failure becomes visible?”",
    domain: "Smart Agriculture & Food Security",
    readTime: "6 min read",
    level: "Practitioner",
    refs: [<>Related resource: Where Smart-System Ambition Collides with Data Reality — Rankine Knowledge Hub. Provides the implementation-failure context that motivates this capability framing.</>, <>Related resource: How to Design a Low-Cost Environmental Monitoring Pilot — Rankine Knowledge Hub. Translates this framework into a step-by-step pilot design process.</>, <>Supporting context: smart agriculture and water-systems monitoring disciplines.</>],
    metaItems: [{"main":"Smart Agriculture & Food Security","sub":"Core domain · Featured resource"},{"main":"Practitioners · Institutions","sub":"Utilities · farms · programme teams"},{"main":"6 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"Climate-Smart Agriculture: The Three Pillars","href":"/knowledge-hub/explainers/climate-smart-agriculture-three-pillars"},{"tag":"Playbook","title":"How to Design a Low-Cost Environmental Monitoring Pilot","href":"/knowledge-hub/playbooks/how-to-design-a-low-cost-environmental-monitoring-pilot"},{"tag":"Lab Note","title":"Where Smart-System Ambition Collides with Data Reality","href":"/knowledge-hub/lab-notes/where-smart-system-ambition-collides-with-data-reality"}],
    engage: "This explainer connects to our Smart Agriculture and water-systems programmes. If you are designing or reviewing a water monitoring initiative, we would like to hear from you.",
    Body: WhyWaterIntelligenceIsBecomingAStrategicCapabilityBody,
  },
  {
    slug: "ai-adoption-readiness-for-research-teams",
    category: "frameworks",
    categoryLabel: "Frameworks",
    categorySingular: "Framework",
    title: "AI Adoption Readiness for Research Teams — Knowledge Hub | Rankine Innovation Lab",
    description: "Many teams are experimenting with AI before they are ready to use it well. This six-dimension framework reveals where a team is strong, where it is weak, and which improvements will create the biggest increase in real-world readiness.",
    badge: "Framework · AI for STEM Innovation",
    heroTitle: <>AI Adoption Readiness<br />for{' '}
<em>Research Teams</em></>,
    dek: "Many teams are experimenting with AI before they are ready to use it well. Access to tools is not the same as the conditions needed to use those tools responsibly, safely, and sustainably. This six-dimension framework reveals where a team is strong, where it is weak, and which improvements will create the biggest increase in real-world readiness.",
    domain: "AI for STEM Innovation",
    readTime: "13 min read",
    level: "Institutional · Team Lead",
    refs: [<>Founder-connected GenAI evidence base: Construction and water-systems papers on grounded use cases and review-oriented adoption patterns.</>, <>NIST AI Risk Management Framework: Govern, Map, Measure, Manage — assurance spine for governance design across AI adoption stages.</>],
    metaItems: [{"main":"AI for STEM Innovation","sub":"Core domain · Featured resource"},{"main":"Institutional · Team Lead","sub":"Research orgs · Programme teams"},{"main":"13 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"RAG for STEM Decision Support","href":"/knowledge-hub/explainers/rag-for-stem-decision-support"},{"tag":"Playbook","title":"How to Run a Small AI-for-STEM Capability Session","href":"/knowledge-hub/playbooks/how-to-run-a-small-ai-for-stem-capability-session"},{"tag":"Lab Note","title":"What Repeated Reading of GenAI Papers Is Revealing","href":"/knowledge-hub/lab-notes/what-repeated-reading-of-genai-papers-is-revealing"}],
    engage: "This framework connects to our AI for STEM programmes. If you are assessing your organisation's readiness to adopt AI tools responsibly, we would like to hear from you.",
    Body: AiAdoptionReadinessForResearchTeamsBody,
  },
  {
    slug: "circularity-readiness-model-for-infrastructure-decisions",
    category: "frameworks",
    categoryLabel: "Frameworks",
    categorySingular: "Framework",
    title: "A Circularity Readiness Model for Infrastructure Decisions — Knowledge Hub | Rankine Innovation Lab",
    description: "Circularity is now used in many infrastructure conversations, but it is often invoked long before the conditions for circular action actually exist. This framework shifts the question from belief to readiness.",
    badge: "Framework · Sustainability & Circularity",
    heroTitle: <>A Circularity Readiness<br />Model for{' '}
<em>Infrastructure<br />Decisions</em></>,
    dek: "Circularity is now used in many infrastructure conversations — but it is often invoked long before the conditions for circular action actually exist. This framework shifts the question from “Do we believe in circularity?” to “Are we currently positioned to make circular decisions well?” That shift is more useful, more honest, and more actionable.",
    domain: "Sustainability & Circularity",
    readTime: "8 min read",
    level: "Infrastructure Teams · Procurement Leads",
    refs: [<>Companion resource: Circular Economy for Construction — Explainer · Rankine Knowledge Hub.</>, <>Ellen MacArthur Foundation: Circular economy framework overview and infrastructure applications.</>, <>European Commission: Circular Economy Action Plan — built environment sector application.</>],
    metaItems: [{"main":"Sustainability & Circularity","sub":"Core domain · Featured resource"},{"main":"Infrastructure Teams · Procurement Leads","sub":"Project directors · Asset managers"},{"main":"8 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"Circular Economy for Construction","href":"/knowledge-hub/explainers/circular-economy-for-construction"},{"tag":"Framework","title":"Screening Framework for Bio-Based Material Innovation","href":"/knowledge-hub/frameworks/screening-framework-for-bio-based-material-innovation"},{"tag":"Lab Note","title":"What Mycelium-Based Engineering Changes About Sustainability Conversations","href":"/knowledge-hub/lab-notes/what-mycelium-based-engineering-changes-about-sustainability-conversations"}],
    engage: "This framework connects to our Circularity Readiness programmes and infrastructure research partnerships. If you are assessing or improving circular readiness in your organisation, we would like to hear from you.",
    Body: CircularityReadinessModelForInfrastructureDecisionsBody,
  },
  {
    slug: "screening-framework-for-bio-based-material-innovation",
    category: "frameworks",
    categoryLabel: "Frameworks",
    categorySingular: "Framework",
    title: "A Screening Framework for Bio-Based Material Innovation — Knowledge Hub | Rankine Innovation Lab",
    description: "Bio-based materials attract enthusiasm quickly, but promising language often arrives before disciplined screening. This framework gives researchers and practitioners a structured way to judge readiness.",
    badge: "Framework · Sustainability & Circularity",
    heroTitle: <>A Screening Framework<br />for Bio-Based<br />
<em>Material Innovation</em></>,
    dek: "Bio-based materials attract enthusiasm quickly — they appear to answer several pressures at once. But promising language often arrives before disciplined screening. This framework gives researchers, innovation teams, and practitioners a structured way to judge whether a material is genuinely ready to proceed, merely interesting, or not yet responsible to deploy.",
    domain: "Sustainability & Circularity",
    readTime: "8 min read",
    level: "Practitioner",
    refs: [<>Founder-connected evidence: Effect of Engineered Fungal Mycelium Growth on Infiltration and Erosion Resistance in Fire-Affected Soils — primary worked-example source.</>, <>Related resource: Mycelium and Soil Resilience — Rankine Knowledge Hub. Provides the evidence-graded explainer that underpins the worked example in this framework.</>, <>Related resource: What Mycelium-Based Engineering Changes About Sustainability Conversations — Rankine Knowledge Hub. Provides the framing context for applying this screening approach to frontier materials.</>, <>Related resource: A Circularity Readiness Model for Infrastructure Decisions — Rankine Knowledge Hub. Complementary readiness framework covering the procurement and lifecycle conditions that bio-based materials must satisfy.</>],
    metaItems: [{"main":"Sustainability & Circularity","sub":"Core domain · Featured resource"},{"main":"Practitioners · Innovation Teams","sub":"Material innovators · sustainability leads"},{"main":"8 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"Mycelium and Soil Resilience","href":"/knowledge-hub/explainers/mycelium-and-soil-resilience"},{"tag":"Lab Note","title":"What Mycelium-Based Engineering Changes About Sustainability Conversations","href":"/knowledge-hub/lab-notes/what-mycelium-based-engineering-changes-about-sustainability-conversations"},{"tag":"Framework","title":"A Circularity Readiness Model for Infrastructure Decisions","href":"/knowledge-hub/frameworks/circularity-readiness-model-for-infrastructure-decisions"}],
    engage: "This framework connects to our sustainability research and bio-based material programmes. If you are evaluating a mycelium-linked, fibre-based, or other bio-derived material concept, we would like to hear from you.",
    Body: ScreeningFrameworkForBioBasedMaterialInnovationBody,
  },
  {
    slug: "what-mycelium-based-engineering-changes-about-sustainability-conversations",
    category: "lab-notes",
    categoryLabel: "Lab Notes",
    categorySingular: "Lab Note",
    title: "What Mycelium-Based Engineering Changes About Sustainability Conversations — Knowledge Hub | Rankine Innovation Lab",
    description: "Sustainability conversations in engineering often stay trapped between incremental improvement and vague radical innovation. Mycelium-based engineering disrupts both by changing the question itself.",
    badge: "Lab Note · Sustainability & Circularity",
    heroTitle: <>What Mycelium-Based Engineering<br />Changes About{' '}
<em>Sustainability<br />Conversations</em></>,
    dek: "Sustainability conversations in engineering often stay trapped between two unsatisfying positions: incremental industrial improvement, or radical-sounding innovation that remains vague. Mycelium-based engineering disrupts both — not by offering a universal answer, but by changing the question itself.",
    domain: "Sustainability & Circularity",
    readTime: "4 min read",
    level: "Field Observation · Lab Note",
    refs: [<>Companion resources: Mycelium and Soil Resilience (Explainer), Screening Framework for Bio-Based Material Innovation (Framework) — Rankine Knowledge Hub.</>],
    metaItems: [{"main":"Sustainability & Circularity","sub":"Core domain · Featured resource"},{"main":"Researchers · Innovation Teams","sub":"Biogeotechnics · Environmental design"},{"main":"4 min read · Lab Note","sub":"Updated April 2026"}],
    related: [{"tag":"Explainer","title":"Mycelium and Soil Resilience: What the Evidence Shows","href":"/knowledge-hub/explainers/mycelium-and-soil-resilience"},{"tag":"Framework","title":"A Screening Framework for Bio-Based Material Innovation","href":"/knowledge-hub/frameworks/screening-framework-for-bio-based-material-innovation"},{"tag":"Explainer","title":"What Biogeotechnics Is and Why It Matters","href":"/knowledge-hub/explainers/what-biogeotechnics-is-and-why-it-matters"}],
    engage: "This lab note is part of Rankine's sustainability and cross-disciplinary innovation work. If you are exploring mycelium-based or bio-material applications, we would like to hear from you.",
    Body: WhatMyceliumBasedEngineeringChangesAboutSustainabilityConversationsBody,
  },
  {
    slug: "what-repeated-reading-of-genai-papers-is-revealing",
    category: "lab-notes",
    categoryLabel: "Lab Notes",
    categorySingular: "Lab Note",
    title: "What Repeated Reading of GenAI Papers Is Revealing — Knowledge Hub | Rankine Innovation Lab",
    description: "Reading one generative AI paper gives you a result. Reading a cluster of them closely starts to reveal a pattern — one that is often more valuable than the headline claim of any single paper.",
    badge: "Lab Note · AI for STEM Innovation",
    heroTitle: <>What Repeated Reading of<br />GenAI Papers{' '}
<em>Is Revealing</em></>,
    dek: "Reading one generative AI paper gives you a result. Reading a cluster of them closely starts to reveal a pattern — one that is often more valuable than the headline claim of any single paper. This note captures what that pattern is, where it is stabilising, and where the field is still performing confidence theatre.",
    domain: "AI for STEM Innovation",
    readTime: "4 min read",
    level: "Field Observation · Lab Note",
    refs: [<>Rankine positioning: research translation, practical systems, and implementation-aware innovation as the framing lens for AI evidence review.</>],
    metaItems: [{"main":"AI for STEM Innovation","sub":"Core domain · Featured resource"},{"main":"Research Teams · Leads","sub":"For those reading and translating AI evidence"},{"main":"4 min read · Lab Note","sub":"Updated April 2026"}],
    related: [{"tag":"Framework","title":"AI Adoption Readiness for Research Teams","href":"/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"},{"tag":"Explainer","title":"Why RAG Matters for Technical Domains","href":"/knowledge-hub/explainers/why-retrieval-augmented-generation-matters-for-technical-domains"},{"tag":"Playbook","title":"How to Run a Small AI-for-STEM Capability Session","href":"/knowledge-hub/playbooks/how-to-run-a-small-ai-for-stem-capability-session"}],
    engage: "This lab note is part of Rankine's ongoing research translation programme. If your organisation is navigating GenAI evidence and needs structured support, we would like to hear from you.",
    Body: WhatRepeatedReadingOfGenaiPapersIsRevealingBody,
  },
  {
    slug: "where-smart-system-ambition-collides-with-data-reality",
    category: "lab-notes",
    categoryLabel: "Lab Notes",
    categorySingular: "Lab Note",
    title: "Where Smart-System Ambition Collides with Data Reality — Knowledge Hub | Rankine Innovation Lab",
    description: "A recurring pattern appears in smart-system projects across infrastructure, agriculture, and environmental monitoring. The ambition is usually clear. The data reality underneath is not.",
    badge: "Lab Note · Smart Agriculture & Food Security",
    heroTitle: <>Where Smart-System Ambition<br />
<em>Collides with Data Reality</em></>,
    dek: "A recurring pattern appears in smart-system projects across infrastructure, agriculture, and environmental monitoring. The ambition is usually clear. The data reality underneath is not. This note names the failure modes that appear before modelling even starts — and offers a disciplined response.",
    domain: "Smart Agriculture & Food Security",
    readTime: "4 min read",
    level: "Field Observation · Lab Note",
    refs: [<>Related resource: How to Design a Low-Cost Environmental Monitoring Pilot — Rankine Knowledge Hub.</>],
    metaItems: [{"main":"Smart Agriculture & Food Security","sub":"Core domain · Featured resource"},{"main":"Programme Teams · System Designers","sub":"Infrastructure · Agri · Env monitoring"},{"main":"4 min read · Lab Note","sub":"Updated April 2026"}],
    related: [{"tag":"Explainer","title":"Why Water Intelligence Is Becoming a Strategic Capability","href":"/knowledge-hub/explainers/why-water-intelligence-is-becoming-a-strategic-capability"},{"tag":"Playbook","title":"How to Design a Low-Cost Environmental Monitoring Pilot","href":"/knowledge-hub/playbooks/how-to-design-a-low-cost-environmental-monitoring-pilot"},{"tag":"Framework","title":"A Circularity Readiness Model for Infrastructure Decisions","href":"/knowledge-hub/frameworks/circularity-readiness-model-for-infrastructure-decisions"}],
    engage: "This lab note connects to our Smart Agriculture and environmental monitoring work. If your organisation is designing or reviewing a smart-system initiative, we would like to hear from you.",
    Body: WhereSmartSystemAmbitionCollidesWithDataRealityBody,
  },
  {
    slug: "how-to-design-a-low-cost-environmental-monitoring-pilot",
    category: "playbooks",
    categoryLabel: "Playbooks",
    categorySingular: "Playbook",
    title: "How to Design a Low-Cost Environmental Monitoring Pilot — Knowledge Hub | Rankine Innovation Lab",
    description: "Use this playbook when you know a monitoring problem is real but you are not ready to build a full platform. Eight disciplined steps from decision definition to close-out.",
    badge: "Playbook · Smart Agriculture & Food Security",
    heroTitle: <>How to Design a Low-Cost<br />Environmental{' '}
<em>Monitoring Pilot</em></>,
    dek: "Use this playbook when you know a monitoring problem is real but you are not ready to build a full platform. Eight disciplined steps from decision definition to close-out — structured to avoid the most common failure modes before a single sensor is purchased.",
    domain: "Smart Agriculture & Food Security",
    readTime: "8 min read",
    level: "Step-by-Step Playbook",
    refs: [<>Founder-connected evidence base: smart agriculture, water-network monitoring, and sensor deployment disciplines informing pilot design.</>, <>Related resource: Where Smart-System Ambition Collides with Data Reality — Rankine Knowledge Hub.</>],
    metaItems: [{"main":"Smart Agriculture & Food Security","sub":"Core domain · Featured resource"},{"main":"Field Teams · Programme Designers","sub":"Infrastructure · Agri · Env monitoring"},{"main":"8 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"Climate Smart Agriculture: The Three Pillars","href":"/knowledge-hub/explainers/climate-smart-agriculture-three-pillars"},{"tag":"Explainer","title":"Why Water Intelligence Is Becoming a Strategic Capability","href":"/knowledge-hub/explainers/why-water-intelligence-is-becoming-a-strategic-capability"},{"tag":"Lab Note","title":"Where Smart-System Ambition Collides with Data Reality","href":"/knowledge-hub/lab-notes/where-smart-system-ambition-collides-with-data-reality"}],
    engage: "This playbook connects to our Smart Agriculture and environmental monitoring programmes. If your organisation is designing a monitoring pilot, we can support scoping and validation.",
    Body: HowToDesignALowCostEnvironmentalMonitoringPilotBody,
  },
  {
    slug: "how-to-run-a-small-ai-for-stem-capability-session",
    category: "playbooks",
    categoryLabel: "Playbooks",
    categorySingular: "Playbook",
    title: "How to Run a Small AI-for-STEM Capability Session — Knowledge Hub | Rankine Innovation Lab",
    description: "A focused playbook for running an introductory AI-for-STEM session without pretending that a short workshop will solve institutional readiness.",
    badge: "Playbook · AI for STEM Innovation",
    heroTitle: <>How to Run a Small<br />AI-for-STEM{' '}
<em>Capability Session</em></>,
    dek: "A focused playbook for running an introductory AI-for-STEM session without pretending that a short workshop will solve institutional readiness. The goal is not to impress with tools — it is to leave participants more precise about where AI can help, where it introduces risk, and what comes next.",
    domain: "AI for STEM Innovation",
    readTime: "6 min read",
    level: "Step-by-Step Playbook",
    refs: [<>Founder-connected work on generative AI and retrieval-grounded technical support across construction and water-systems domains.</>],
    metaItems: [{"main":"AI for STEM Innovation","sub":"Core domain · Featured resource"},{"main":"Teams & Facilitators","sub":"Departments, labs, programme teams"},{"main":"6 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Framework","title":"AI Adoption Readiness for Research Teams","href":"/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"},{"tag":"Explainer","title":"RAG for STEM Decision Support","href":"/knowledge-hub/explainers/rag-for-stem-decision-support"},{"tag":"Lab Note","title":"What Repeated Reading of GenAI Papers Is Revealing","href":"/knowledge-hub/lab-notes/what-repeated-reading-of-genai-papers-is-revealing"}],
    engage: "This playbook connects to our AI for STEM programmes. If your team is ready to run a disciplined capability session, we can support design, facilitation, and follow-up planning.",
    Body: HowToRunASmallAiForStemCapabilitySessionBody,
  },
  {
    slug: "how-to-turn-a-research-paper-into-a-decision-brief",
    category: "playbooks",
    categoryLabel: "Playbooks",
    categorySingular: "Playbook",
    title: "How to Turn a Research Paper into a Decision Brief — Knowledge Hub | Rankine Innovation Lab",
    description: "Strong research routinely fails to change decisions — not because it is wrong, but because it stays in the form in which it was produced. A decision brief is a different document with a different purpose.",
    badge: "Playbook · Cross-Disciplinary Innovation",
    heroTitle: <>How to Turn a Research Paper<br />into a{' '}
<em>Decision Brief</em></>,
    dek: "Strong research routinely fails to change decisions — not because it is wrong, but because it stays in the form in which it was produced. A decision brief is not a shorter summary. It is a different document with a different purpose: translating what was found into what a decision-maker needs to act, without flattening the evidence or hiding its limits.",
    domain: "Cross-Disciplinary Innovation",
    readTime: "6 min read",
    level: "Practitioner",
    refs: [<>Related resource: What Repeated Reading of GenAI Papers Is Revealing — Rankine Knowledge Hub. Provides an applied example of reading research for decision-relevance rather than academic form.</>, <>Related resource: AI Adoption Readiness for Research Teams — Rankine Knowledge Hub. Shows the kind of decision context that a brief built on AI evidence might be designed to support.</>, <>Related resource: RAG for STEM Decision Support — Rankine Knowledge Hub. Illustrates how retrieved evidence can be translated into usable decision-support language.</>],
    metaItems: [{"main":"Cross-Disciplinary Innovation","sub":"Core domain · Featured resource"},{"main":"Researchers · Programme Teams","sub":"Policy leads · partnership managers"},{"main":"6 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"RAG for STEM Decision Support","href":"/knowledge-hub/explainers/rag-for-stem-decision-support"},{"tag":"Framework","title":"AI Adoption Readiness for Research Teams","href":"/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"},{"tag":"Lab Note","title":"What Repeated Reading of GenAI Papers Is Revealing","href":"/knowledge-hub/lab-notes/what-repeated-reading-of-genai-papers-is-revealing"}],
    engage: "This playbook connects to our research translation and cross-disciplinary innovation programmes. If your team needs support turning evidence into decision-ready documents, we would like to hear from you.",
    Body: HowToTurnAResearchPaperIntoADecisionBriefBody,
  },
];

export const getArticle = (category: string, slug: string) =>
  ARTICLES.find((a) => a.category === category && a.slug === slug);
