import Link from 'next/link';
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
    title: "Circular Economy for Construction | Knowledge Hub | Rankine Innovation Lab",
    description: "In construction, circular economy often gets reduced to better recycling. This explainer looks at how materials keep their value through repair, reuse and remanufacture as well.",
    badge: "Explainer · Sustainability & Circularity",
    heroTitle: <>Circular Economy<br />for{' '}
<em>Construction</em></>,
    dek: "In construction, circular economy often gets reduced to better recycling. This explainer looks at the whole system: how materials keep their value through repair, reuse, remanufacture and more, what gets in the way, and what a smaller firm can do now.",
    domain: "Sustainability & Circularity",
    readTime: "8 min read",
    level: "Practitioner Level",
    refs: [<>Abdulai, S. F., Nani, G., Taiwo, R., Antwi-Afari, P., Zayed, T. and Sojobi, A. O. (2024).{' '} <em>Modelling the relationship between circular economy barriers and drivers for sustainable construction industry.</em>{' '}Building and Environment, 254, 111388.{' '} <a href="https://doi.org/10.1016/j.buildenv.2024.111388" target="_blank" rel="noopener">doi.org/10.1016/j.buildenv.2024.111388</a></>, <>Ellen MacArthur Foundation: overview of the circular economy framework and how sectors apply it.</>, <>European Commission: Circular Economy Action Plan, on the built environment.</>, <>Related:{' '} <Link href="/knowledge-hub/frameworks/circularity-readiness-model-for-infrastructure-decisions">A Circularity Readiness Model for Infrastructure Decisions</Link>, Rankine Knowledge Hub.</>],
    metaItems: [{"main":"Sustainability & Circularity","sub":"Core domain · Featured resource"},{"main":"Practitioner Level","sub":"SMEs · Project teams · Decision-makers"},{"main":"8 min read · 5 infographics","sub":"Updated 2025"}],
    related: [{"tag":"Framework","title":"A Circularity Readiness Model for Infrastructure Decisions","href":"/knowledge-hub/frameworks/circularity-readiness-model-for-infrastructure-decisions"},{"tag":"Framework","title":"Screening Framework for Bio-Based Material Innovation","href":"/knowledge-hub/frameworks/screening-framework-for-bio-based-material-innovation"},{"tag":"Playbook","title":"How to Design a Low-Cost Environmental Monitoring Pilot","href":"/knowledge-hub/playbooks/how-to-design-a-low-cost-environmental-monitoring-pilot"}],
    engage: "This explainer connects to our Circularity Readiness programmes and research partnerships. If you are working on the circular economy in the built environment, we would like to hear from you.",
    Body: CircularEconomyForConstructionBody,
  },
  {
    slug: "climate-smart-agriculture-three-pillars",
    category: "explainers",
    categoryLabel: "Explainers",
    categorySingular: "Explainer",
    title: "Climate Smart Agriculture | Knowledge Hub | Rankine Innovation Lab",
    description: "Climate-smart agriculture is talked about everywhere and often left undefined. This explainer turns its three pillars into indicators you can measure.",
    badge: "Explainer · Smart Agriculture & Food Security",
    heroTitle: <>Climate-Smart<br />
<em>Agriculture</em></>,
    dek: "Climate-smart agriculture is talked about everywhere and often left undefined. This explainer turns its three pillars into indicators you can measure, trade-offs you can name and decisions you can make in the field.",
    domain: "Smart Agriculture & Food Security",
    readTime: "7 min read",
    level: "Practitioner · Field Teams",
    refs: [<>Food and Agriculture Organization of the United Nations (FAO): climate-smart agriculture concept and its three pillars. This is the main source for this explainer.</>, <>Related:{' '} <Link href="/knowledge-hub/playbooks/how-to-design-a-low-cost-environmental-monitoring-pilot">How to Design a Low-Cost Environmental Monitoring Pilot</Link>, Rankine Knowledge Hub.</>, <>Related:{' '} <Link href="/knowledge-hub/explainers/why-water-intelligence-is-becoming-a-strategic-capability">Why Water Intelligence Is Becoming a Strategic Capability</Link>, Rankine Knowledge Hub.</>],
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
    title: "Mycelium and Soil Resilience | Knowledge Hub | Rankine Innovation Lab",
    description: "What the research shows about mycelium and soil, where the evidence is strongest, and where it still needs testing in the field.",
    badge: "Explainer · Sustainability & Circularity",
    heroTitle: <>Mycelium and<br />
<em>Soil Resilience</em></>,
    dek: "Mycelium gets people excited, and it isn't always clear why, or how far the evidence goes. This explainer sets out what the research shows about mycelium and soil, where the evidence is strongest, and where it still needs testing in the field.",
    domain: "Sustainability & Circularity",
    readTime: "6 min read",
    level: "Practitioner · Research Teams",
    refs: [<>Nakaana, H., Adegoke, A. H. and Salifu, E. (2025).{' '} <em>Effect of Engineered Fungal Mycelium Growth on Infiltration and Erosion Resistance in Fire-Affected Soils.</em>{' '}Biogeotechnics, 100224.{' '} <a href="https://doi.org/10.1016/j.bgtech.2025.100224" target="_blank" rel="noopener">doi.org/10.1016/j.bgtech.2025.100224</a></>, <>Adegoke, A. H., Salifu, E., Taiwo, R., Zapata, C. E., Fini, E. and Green, M. (2026).{' '} <em>Mycelium-Based Leather-Like Materials for Sustainable Geotechnical Applications.</em>{' '}Biogeotechnics, 100234.{' '} <a href="https://doi.org/10.1016/j.bgtech.2026.100234" target="_blank" rel="noopener">doi.org/10.1016/j.bgtech.2026.100234</a></>, <>Related: Screening Framework for Bio-Based Material Innovation, Rankine Knowledge Hub.</>],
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
    title: "RAG for STEM Decision Support | Knowledge Hub | Rankine Innovation Lab",
    description: "Language models write persuasively but can't replace current, authoritative knowledge of a field. Retrieval-augmented generation is a practical way to narrow that gap.",
    badge: "Explainer · AI for STEM Innovation",
    heroTitle: <>RAG for STEM<br />
<em>Decision Support</em></>,
    dek: "Language models write persuasively, but they can't replace current, authoritative knowledge of a field. In technical work that leads to three problems: invented facts, answers nobody can trace, and answers that are out of date. Retrieval-augmented generation is a practical way to reduce all three.",
    domain: "AI for STEM Innovation",
    readTime: "8 min read",
    level: "Technical Practitioner",
    refs: [<>Lewis, P. et al. (2020).{' '} <em>Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks.</em>{' '}The paper that introduced RAG.</>, <>NIST: AI Risk Management Framework (Govern, Map, Measure, Manage).</>, <>Taiwo, R. et al. (2025).{' '} <em>Generative artificial intelligence in construction: A Delphi approach, framework, and case study.</em>{' '}Alexandria Engineering Journal, 116, 672-698.{' '} <a href="https://doi.org/10.1016/j.aej.2024.12.079" target="_blank" rel="noopener">doi.org/10.1016/j.aej.2024.12.079</a>. Tests RAG on contract documents for quality, relevance and reproducibility.</>],
    metaItems: [{"main":"AI for STEM Innovation","sub":"Core domain · Featured resource"},{"main":"Technical Practitioner","sub":"Research teams · Infrastructure orgs"},{"main":"8 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Framework","title":"AI Adoption Readiness for Research Teams","href":"/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"},{"tag":"Explainer","title":"Why RAG Matters for Technical Domains","href":"/knowledge-hub/explainers/why-retrieval-augmented-generation-matters-for-technical-domains"},{"tag":"Playbook","title":"How to Run a Small AI-for-STEM Capability Session","href":"/knowledge-hub/playbooks/how-to-run-a-small-ai-for-stem-capability-session"}],
    engage: "This explainer connects to our AI for STEM programmes and research translation work. If you are building or evaluating a RAG system for technical work, we would like to hear from you.",
    Body: RagForStemDecisionSupportBody,
  },
  {
    slug: "what-biogeotechnics-is-and-why-it-matters",
    category: "explainers",
    categoryLabel: "Explainers",
    categorySingular: "Explainer",
    title: "What Biogeotechnics Is and Why It Matters | Knowledge Hub | Rankine Innovation Lab",
    description: "How living systems, biological agents and biologically derived materials can change the way soil behaves, and how to tell when the effect is real.",
    badge: "Explainer · Cross-Disciplinary Innovation",
    heroTitle: <>What Biogeotechnics Is<br />and{' '}
<em>Why It Matters</em></>,
    dek: "Biogeotechnics brings together biology, soil behaviour, materials science and engineering. It asks how living systems, biological agents or biologically derived materials can change soil in ways that are useful, measurable and possibly more sustainable than conventional methods. This explainer shows what that means in practice.",
    domain: "Cross-Disciplinary Innovation",
    readTime: "7 min read",
    level: "Practitioner · Research Teams",
    refs: [<>Nakaana, H., Adegoke, A. H. and Salifu, E. (2025), Biogeotechnics, 100224,{' '} <a href="https://doi.org/10.1016/j.bgtech.2025.100224" target="_blank" rel="noopener">on fire-affected soils</a>. Adegoke, A. H. et al. (2026), Biogeotechnics, 100234,{' '} <a href="https://doi.org/10.1016/j.bgtech.2026.100234" target="_blank" rel="noopener">on mycelium-based leather-like materials</a>. Our{' '} <Link href="/research#featured-research">research page</Link>{' '}lists the lab's work on fibre-reinforced soil.</>, <>Related: Mycelium and Soil Resilience (Explainer) and Screening Framework for Bio-Based Material Innovation (Framework), Rankine Knowledge Hub.</>],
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
    title: "Why Retrieval-Augmented Generation Matters for Technical Domains | Knowledge Hub | Rankine Innovation Lab",
    description: "Language models sound confident whether or not they are right. Retrieval-augmented generation ties their answers to sources you can check.",
    badge: "Explainer · AI for STEM Innovation",
    heroTitle: <>Why Retrieval-Augmented<br />Generation Matters for<br />
<em>Technical Domains</em></>,
    dek: "Language models sound confident whether or not they are right. In technical work, people need answers grounded in specific documents, standards and records. Retrieval-augmented generation is a practical way to tie what a model writes to sources you can check.",
    domain: "AI for STEM Innovation",
    readTime: "7 min read",
    level: "Technical Practitioner",
    refs: [<>Lewis, P. et al. (2020).{' '} <em>Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks.</em>{' '}The paper that set out the retrieve-then-generate approach.</>, <>NIST: AI Risk Management Framework (Govern, Map, Measure, Manage).</>, <>Taiwo, R. et al. (2025), Alexandria Engineering Journal, 116, 672-698,{' '} <a href="https://doi.org/10.1016/j.aej.2024.12.079" target="_blank" rel="noopener">on generative AI in construction</a>. Taiwo, R., Yussif, A.-M. and Zayed, T. (2025), Water Research X, 28, 100316,{' '} <a href="https://doi.org/10.1016/j.wroa.2025.100316" target="_blank" rel="noopener">on generative AI in water distribution networks</a>.</>, <>Related: RAG for STEM Decision Support, Rankine Knowledge Hub. A step-by-step workflow for technical teams.</>, <>Related: AI Adoption Readiness for Research Teams, Rankine Knowledge Hub. Work through this before you deploy RAG.</>],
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
    title: "Why Water Intelligence Is Becoming a Strategic Capability | Knowledge Hub | Rankine Innovation Lab",
    description: "Water intelligence means seeing, interpreting and acting before a failure shows. Sensors alone won't get you there.",
    badge: "Explainer · Smart Agriculture & Food Security",
    heroTitle: <>Why Water Intelligence<br />Is Becoming a<br />
<em>Strategic Capability</em></>,
    dek: "Institutions, farms and field programmes all make decisions about water: how much there is, how clean it is, when it will come and what could go wrong. Often they make them with scattered data and weak monitoring. Water intelligence is the ability to see, interpret and act before a failure shows, and it takes more than sensors.",
    domain: "Smart Agriculture & Food Security",
    readTime: "6 min read",
    level: "Practitioner",
    refs: [<>Related: Where Smart-System Ambition Collides with Data Reality, Rankine Knowledge Hub. Covers how these projects fail.</>, <>Related: How to Design a Low-Cost Environmental Monitoring Pilot, Rankine Knowledge Hub. Turns this framework into a step-by-step pilot.</>, <>Related: Climate-Smart Agriculture: The Three Pillars, Rankine Knowledge Hub. Covers indicators for farming under climate pressure.</>],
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
    title: "AI Adoption Readiness for Research Teams | Knowledge Hub | Rankine Innovation Lab",
    description: "Many teams start using AI before they are ready to use it well. This framework shows where a team is strong, where it is weak and what to improve first.",
    badge: "Framework · AI for STEM Innovation",
    heroTitle: <>AI Adoption Readiness<br />for{' '}
<em>Research Teams</em></>,
    dek: "Many teams start using AI before they are ready to use it well. Having the tools is not the same as being able to use them responsibly, safely and sustainably. This framework scores six dimensions to show where a team is strong, where it is weak and which improvements will help most.",
    domain: "AI for STEM Innovation",
    readTime: "13 min read",
    level: "Institutional · Team Lead",
    refs: [<>Taiwo, R. et al. (2025), Alexandria Engineering Journal, 116, 672-698,{' '} <a href="https://doi.org/10.1016/j.aej.2024.12.079" target="_blank" rel="noopener">on generative AI in construction</a>. Taiwo, R., Yussif, A.-M. and Zayed, T. (2025), Water Research X, 28, 100316,{' '} <a href="https://doi.org/10.1016/j.wroa.2025.100316" target="_blank" rel="noopener">on generative AI in water distribution networks</a>.</>, <>NIST: AI Risk Management Framework (Govern, Map, Measure, Manage). A reference for governance at each stage of AI adoption.</>],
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
    title: "A Circularity Readiness Model for Infrastructure Decisions | Knowledge Hub | Rankine Innovation Lab",
    description: "Circularity often gets mentioned long before the conditions for it exist. This framework helps infrastructure teams check whether they are ready.",
    badge: "Framework · Sustainability & Circularity",
    heroTitle: <>A Circularity Readiness<br />Model for{' '}
<em>Infrastructure<br />Decisions</em></>,
    dek: "Circularity comes up in many infrastructure conversations, often long before the conditions for it exist. Believing in it is the easy part. This framework helps a team work out whether it is in a position to make circular decisions well.",
    domain: "Sustainability & Circularity",
    readTime: "8 min read",
    level: "Infrastructure Teams · Procurement Leads",
    refs: [<>Related: Circular Economy for Construction (Explainer), Rankine Knowledge Hub.</>, <>Ellen MacArthur Foundation: overview of the circular economy framework and its use in infrastructure.</>, <>European Commission: Circular Economy Action Plan, on the built environment.</>],
    metaItems: [{"main":"Sustainability & Circularity","sub":"Core domain · Featured resource"},{"main":"Infrastructure Teams · Procurement Leads","sub":"Project directors · Asset managers"},{"main":"8 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"Circular Economy for Construction","href":"/knowledge-hub/explainers/circular-economy-for-construction"},{"tag":"Framework","title":"Screening Framework for Bio-Based Material Innovation","href":"/knowledge-hub/frameworks/screening-framework-for-bio-based-material-innovation"},{"tag":"Lab Note","title":"What Mycelium-Based Engineering Changes About Sustainability Conversations","href":"/knowledge-hub/lab-notes/what-mycelium-based-engineering-changes-about-sustainability-conversations"}],
    engage: "This framework connects to our Circularity Readiness programmes and infrastructure research partnerships. If you are assessing or improving circular readiness, we would like to hear from you.",
    Body: CircularityReadinessModelForInfrastructureDecisionsBody,
  },
  {
    slug: "screening-framework-for-bio-based-material-innovation",
    category: "frameworks",
    categoryLabel: "Frameworks",
    categorySingular: "Framework",
    title: "A Screening Framework for Bio-Based Material Innovation | Knowledge Hub | Rankine Innovation Lab",
    description: "Bio-based materials win people over quickly, often before anyone has screened them properly. This framework gives researchers and practitioners a structured way to do it.",
    badge: "Framework · Sustainability & Circularity",
    heroTitle: <>A Screening Framework<br />for Bio-Based<br />
<em>Material Innovation</em></>,
    dek: "Bio-based materials win people over quickly, because they seem to answer several pressures at once. The promising language often arrives before the screening. This framework helps researchers, innovation teams and practitioners judge whether a material is ready to proceed, merely interesting or not yet responsible to deploy.",
    domain: "Sustainability & Circularity",
    readTime: "8 min read",
    level: "Practitioner",
    refs: [<>Nakaana, H., Adegoke, A. H. and Salifu, E. (2025).{' '} <em>Effect of Engineered Fungal Mycelium Growth on Infiltration and Erosion Resistance in Fire-Affected Soils.</em>{' '}Biogeotechnics, 100224.{' '} <a href="https://doi.org/10.1016/j.bgtech.2025.100224" target="_blank" rel="noopener">doi.org/10.1016/j.bgtech.2025.100224</a>. Main source for the worked example.</>, <>Related: Mycelium and Soil Resilience, Rankine Knowledge Hub. Grades the evidence behind the worked example.</>, <>Related: What Mycelium-Based Engineering Changes About Sustainability Conversations, Rankine Knowledge Hub.</>, <>Related: A Circularity Readiness Model for Infrastructure Decisions, Rankine Knowledge Hub. Covers the procurement and lifecycle conditions that bio-based materials also have to meet.</>],
    metaItems: [{"main":"Sustainability & Circularity","sub":"Core domain · Featured resource"},{"main":"Practitioners · Innovation Teams","sub":"Material innovators · sustainability leads"},{"main":"8 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"Mycelium and Soil Resilience","href":"/knowledge-hub/explainers/mycelium-and-soil-resilience"},{"tag":"Lab Note","title":"What Mycelium-Based Engineering Changes About Sustainability Conversations","href":"/knowledge-hub/lab-notes/what-mycelium-based-engineering-changes-about-sustainability-conversations"},{"tag":"Framework","title":"A Circularity Readiness Model for Infrastructure Decisions","href":"/knowledge-hub/frameworks/circularity-readiness-model-for-infrastructure-decisions"}],
    engage: "This framework connects to our sustainability research and bio-based material programmes. If you are evaluating a material based on mycelium, fibre or another biological source, we would like to hear from you.",
    Body: ScreeningFrameworkForBioBasedMaterialInnovationBody,
  },
  {
    slug: "what-mycelium-based-engineering-changes-about-sustainability-conversations",
    category: "lab-notes",
    categoryLabel: "Lab Notes",
    categorySingular: "Lab Note",
    title: "What Mycelium-Based Engineering Changes About Sustainability Conversations | Knowledge Hub | Rankine Innovation Lab",
    description: "Sustainability in engineering often gets stuck between small improvements and vague radical ideas. Mycelium changes the question.",
    badge: "Lab Note · Sustainability & Circularity",
    heroTitle: <>What Mycelium-Based Engineering<br />Changes About{' '}
<em>Sustainability<br />Conversations</em></>,
    dek: "Sustainability conversations in engineering often get stuck between two unsatisfying positions: small industrial improvements, or ideas that sound radical but stay vague. Mycelium doesn't settle that argument. It changes the question.",
    domain: "Sustainability & Circularity",
    readTime: "4 min read",
    level: "Field Observation · Lab Note",
    refs: [<>Related: Mycelium and Soil Resilience (Explainer) and Screening Framework for Bio-Based Material Innovation (Framework), Rankine Knowledge Hub.</>],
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
    title: "What Repeated Reading of GenAI Papers Is Revealing | Knowledge Hub | Rankine Innovation Lab",
    description: "One generative AI paper gives you a result. Reading a group of them closely shows you where the field is settling.",
    badge: "Lab Note · AI for STEM Innovation",
    heroTitle: <>What Repeated Reading of<br />GenAI Papers{' '}
<em>Is Revealing</em></>,
    dek: "One generative AI paper gives you a result. Reading a group of them closely shows you a pattern, and that is often worth more than any single headline claim. This note sets out the pattern, where the field is settling, and where it still sounds more certain than its evidence.",
    domain: "AI for STEM Innovation",
    readTime: "4 min read",
    level: "Field Observation · Lab Note",
    refs: [<>Taiwo, R. et al. (2025), Alexandria Engineering Journal, 116, 672-698,{' '} <a href="https://doi.org/10.1016/j.aej.2024.12.079" target="_blank" rel="noopener">on generative AI in construction</a>. Taiwo, R., Yussif, A.-M. and Zayed, T. (2025), Water Research X, 28, 100316,{' '} <a href="https://doi.org/10.1016/j.wroa.2025.100316" target="_blank" rel="noopener">on generative AI in water distribution networks</a>.</>],
    metaItems: [{"main":"AI for STEM Innovation","sub":"Core domain · Featured resource"},{"main":"Research Teams · Leads","sub":"For those reading and translating AI evidence"},{"main":"4 min read · Lab Note","sub":"Updated April 2026"}],
    related: [{"tag":"Framework","title":"AI Adoption Readiness for Research Teams","href":"/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"},{"tag":"Explainer","title":"Why RAG Matters for Technical Domains","href":"/knowledge-hub/explainers/why-retrieval-augmented-generation-matters-for-technical-domains"},{"tag":"Playbook","title":"How to Run a Small AI-for-STEM Capability Session","href":"/knowledge-hub/playbooks/how-to-run-a-small-ai-for-stem-capability-session"}],
    engage: "This lab note is part of Rankine's research translation programme. If your organisation is working through GenAI evidence and wants structured support, we would like to hear from you.",
    Body: WhatRepeatedReadingOfGenaiPapersIsRevealingBody,
  },
  {
    slug: "where-smart-system-ambition-collides-with-data-reality",
    category: "lab-notes",
    categoryLabel: "Lab Notes",
    categorySingular: "Lab Note",
    title: "Where Smart-System Ambition Collides with Data Reality | Knowledge Hub | Rankine Innovation Lab",
    description: "Smart-system projects usually have a clear ambition. The data underneath often can't support it.",
    badge: "Lab Note · Smart Agriculture & Food Security",
    heroTitle: <>Where Smart-System Ambition<br />
<em>Collides with Data Reality</em></>,
    dek: "The same thing keeps happening in smart-system projects across infrastructure, agriculture and environmental monitoring. The ambition is clear, and the data underneath can't support it. This note names the failures that show up before any modelling starts, and what to do about them.",
    domain: "Smart Agriculture & Food Security",
    readTime: "4 min read",
    level: "Field Observation · Lab Note",
    refs: [<>Related: How to Design a Low-Cost Environmental Monitoring Pilot, Rankine Knowledge Hub.</>],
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
    title: "How to Design a Low-Cost Environmental Monitoring Pilot | Knowledge Hub | Rankine Innovation Lab",
    description: "For when you know a monitoring problem is real but aren't ready to build a full platform. Eight steps, from the first decision to close-out.",
    badge: "Playbook · Smart Agriculture & Food Security",
    heroTitle: <>How to Design a Low-Cost<br />Environmental{' '}
<em>Monitoring Pilot</em></>,
    dek: "Use this playbook when you know a monitoring problem is real but aren't ready to build a full platform. It has eight steps, from the first decision to close-out, and is designed to prevent the most common failures before you buy a single sensor.",
    domain: "Smart Agriculture & Food Security",
    readTime: "8 min read",
    level: "Step-by-Step Playbook",
    refs: [<>Related: Why Water Intelligence Is Becoming a Strategic Capability, Rankine Knowledge Hub.</>, <>Related: Where Smart-System Ambition Collides with Data Reality, Rankine Knowledge Hub.</>],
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
    title: "How to Run a Small AI-for-STEM Capability Session | Knowledge Hub | Rankine Innovation Lab",
    description: "How to run a useful introductory AI-for-STEM session without pretending that one short workshop makes an institution ready.",
    badge: "Playbook · AI for STEM Innovation",
    heroTitle: <>How to Run a Small<br />AI-for-STEM{' '}
<em>Capability Session</em></>,
    dek: "How to run a useful introductory AI-for-STEM session without pretending that one short workshop makes an institution ready. People should leave with a clearer idea of where AI can help, where it brings risk and what comes next.",
    domain: "AI for STEM Innovation",
    readTime: "6 min read",
    level: "Step-by-Step Playbook",
    refs: [<>Taiwo, R. et al. (2025), Alexandria Engineering Journal, 116, 672-698,{' '} <a href="https://doi.org/10.1016/j.aej.2024.12.079" target="_blank" rel="noopener">on generative AI in construction</a>. Taiwo, R., Yussif, A.-M. and Zayed, T. (2025), Water Research X, 28, 100316,{' '} <a href="https://doi.org/10.1016/j.wroa.2025.100316" target="_blank" rel="noopener">on generative AI in water distribution networks</a>.</>],
    metaItems: [{"main":"AI for STEM Innovation","sub":"Core domain · Featured resource"},{"main":"Teams & Facilitators","sub":"Departments, labs, programme teams"},{"main":"6 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Framework","title":"AI Adoption Readiness for Research Teams","href":"/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"},{"tag":"Explainer","title":"RAG for STEM Decision Support","href":"/knowledge-hub/explainers/rag-for-stem-decision-support"},{"tag":"Lab Note","title":"What Repeated Reading of GenAI Papers Is Revealing","href":"/knowledge-hub/lab-notes/what-repeated-reading-of-genai-papers-is-revealing"}],
    engage: "This playbook connects to our AI for STEM programmes. If your team is ready to run a session, we can help with design, facilitation and follow-up planning.",
    Body: HowToRunASmallAiForStemCapabilitySessionBody,
  },
  {
    slug: "how-to-turn-a-research-paper-into-a-decision-brief",
    category: "playbooks",
    categoryLabel: "Playbooks",
    categorySingular: "Playbook",
    title: "How to Turn a Research Paper into a Decision Brief | Knowledge Hub | Rankine Innovation Lab",
    description: "Strong research often fails to change decisions because it stays in the form in which it was written. A decision brief is a different document with a different purpose.",
    badge: "Playbook · Cross-Disciplinary Innovation",
    heroTitle: <>How to Turn a Research Paper<br />into a{' '}
<em>Decision Brief</em></>,
    dek: "Strong research often fails to change decisions because it stays in the form in which it was written. A decision brief is a different document with a different purpose. It turns what was found into what a decision-maker needs to act, without flattening the evidence or hiding its limits.",
    domain: "Cross-Disciplinary Innovation",
    readTime: "6 min read",
    level: "Practitioner",
    refs: [<>Related: What Repeated Reading of GenAI Papers Is Revealing, Rankine Knowledge Hub. An example of reading research for decisions.</>, <>Related: AI Adoption Readiness for Research Teams, Rankine Knowledge Hub. Shows the kind of decision a brief on AI evidence might support.</>, <>Related: RAG for STEM Decision Support, Rankine Knowledge Hub. Shows how retrieved evidence can support a decision.</>],
    metaItems: [{"main":"Cross-Disciplinary Innovation","sub":"Core domain · Featured resource"},{"main":"Researchers · Programme Teams","sub":"Policy leads · partnership managers"},{"main":"6 min read · 5 modules","sub":"Updated 2025"}],
    related: [{"tag":"Explainer","title":"RAG for STEM Decision Support","href":"/knowledge-hub/explainers/rag-for-stem-decision-support"},{"tag":"Framework","title":"AI Adoption Readiness for Research Teams","href":"/knowledge-hub/frameworks/ai-adoption-readiness-for-research-teams"},{"tag":"Lab Note","title":"What Repeated Reading of GenAI Papers Is Revealing","href":"/knowledge-hub/lab-notes/what-repeated-reading-of-genai-papers-is-revealing"}],
    engage: "This playbook connects to our research translation and cross-disciplinary innovation programmes. If your team needs help turning evidence into decision briefs, we would like to hear from you.",
    Body: HowToTurnAResearchPaperIntoADecisionBriefBody,
  },
];

export const getArticle = (category: string, slug: string) =>
  ARTICLES.find((a) => a.category === category && a.slug === slug);
