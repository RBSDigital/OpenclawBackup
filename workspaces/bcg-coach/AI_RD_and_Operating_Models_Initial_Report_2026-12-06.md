# AI R&D and Operating Models | 2026-12-06

## Initial research report and executive agenda

**Issue:** 1  
**Report date:** 2026-12-06  
**Audience:** Vincent Reynolds  
**Status:** Reviewed initial edition  
**Delivery cadence:** Tuesday and Thursday research updates, subject to automation status

## Executive summary

The central conclusion from the supplied material and current research is that enterprise AI is moving from isolated assistance towards the redesign of work, decisions and operating models. The most important distinction is between using AI to improve individual productivity and redesigning the enterprise so that humans, agents, data, rules and workflows operate as a coherent system.

The attached McKinsey article describes this as an AI operating system, or enterprise “second brain”. Its useful contribution is not the label itself, but the operating-model implications: reusable context, semantic understanding, agent orchestration, deterministic models, human judgement, guardrails and continuous feedback.

The evidence also argues against uncritical optimism. McKinsey’s 2026 survey reports that 80% of respondents see individual productivity improvement, while 37% report enterprise EBIT impact and approximately 6% qualify as AI high performers. This indicates a value-realisation gap. The priority should therefore be business-process redesign, measurable outcomes and controlled scaling rather than rapid accumulation of agents.

### Recommended focus

Prioritise three connected themes:

1. **AI-native operating-model design:** redesign work around outcomes, decisions and end-to-end journeys.
2. **Trusted enterprise context:** make data definitions, policies, business rules and institutional knowledge reusable by people and agents.
3. **Controlled autonomy:** match agent permissions, oversight and escalation to the risk and reversibility of the action.

## Top 15 areas of interest

| Rank | Area | Why it matters | Priority |
|---:|---|---|---|
| 1 | AI operating systems and enterprise orchestration | Connects strategy, data, agents, workflows and human decisions into a reusable management layer. | Immediate |
| 2 | End-to-end agentic process redesign | Converts AI adoption into business value by redesigning broken workflows rather than adding automation to them. | Immediate |
| 3 | Agent governance and runtime controls | Determines whether agents can be trusted with data, tools, decisions and enterprise actions. | Immediate |
| 4 | Semantic layers, ontologies and knowledge graphs | Gives AI consistent understanding of entities, relationships, policies and business meaning. | Immediate |
| 5 | Data products, lineage and data quality | Poorly governed data is likely to become a production failure point for agents. | Immediate |
| 6 | Human-agent operating models and organisation design | Changes roles, decision rights, management layers, skills and accountability. | Immediate |
| 7 | AI economics and value realisation | Token, model, integration and human-review costs can undermine apparently successful use cases. | Immediate |
| 8 | Coding agents and software delivery | Agentic engineering is changing how software is built, tested and maintained. | High |
| 9 | Multi-agent systems and interoperability | Coordination between agents creates new productivity opportunities and new systemic risks. | High |
| 10 | Enterprise AI platforms and vendor strategy | Platform choices affect portability, lock-in, governance, cost and speed of reuse. | High |
| 11 | Responsible AI, cybersecurity and regulation | Autonomy increases the importance of identity, access, auditability, privacy, safety and accountability. | High |
| 12 | AI in global business services and operations | Shared services may become the operational backbone for AI-enabled workflows and controls. | High |
| 13 | AI-native management rhythms | Leadership may shift from calendar-based information reviews to intervention based on live signals and exceptions. | Medium-high |
| 14 | Physical AI, edge AI and intelligent devices | AI is moving beyond software into locations, equipment and operational environments. | Medium-high |
| 15 | AI companies, open models and compounding knowledge systems | Market structure and reusable enterprise knowledge will shape long-term strategic advantage. | Medium-high |

## 1. AI operating systems and enterprise orchestration

### Finding

The emerging AI OS concept is a management and orchestration layer, not simply a dashboard or chatbot. It connects enterprise context, data, models, agents, workflows and people. Its value comes from reusing these assets across domains.

### Why it matters

Without a shared orchestration approach, organisations risk creating disconnected agents, duplicated data connections, inconsistent policies and competing definitions of business truth.

### Questions to track

- Which enterprise capabilities should be shared across use cases?
- Who owns the enterprise ontology and business definitions?
- What should be centralised, federated or domain-owned?
- How will value and reuse be measured?

### Judgement

The AI OS is a useful strategic framing, but it should not become a reason to delay delivery. Start with a small number of high-value domains and design reusable assets from the outset.

## 2. End-to-end agentic process redesign

### Finding

Research consistently indicates that AI delivers more value when organisations redesign work around outcomes rather than add AI to unchanged processes.

### Business implication

The unit of analysis should be the end-to-end decision or customer journey, including hand-offs, controls, data and exception paths. A successful pilot that leaves the surrounding process unchanged may produce little enterprise value.

### Practical method

1. Identify a high-value business outcome.
2. Map the current process and hand-offs.
3. Separate deterministic rules, judgement and exceptions.
4. Assign tasks to people, agents or systems.
5. Define controls and escalation points.
6. Measure cycle time, quality, cost and adoption.

## 3. Agent governance and runtime controls

### Finding

Agent governance must control what agents can access, what they can do, who is accountable and how actions are monitored. A governance committee that only reviews status after the event is insufficient.

### Required control themes

- Agent inventory and ownership
- Named identity and credentials
- Tool and data permissions
- Autonomy tiers
- Human approval and escalation
- Audit trails and observability
- Prompt, model and workflow versioning
- Incident response and rollback
- Testing against adversarial and exceptional cases

### Judgement

Governance should be proportionate to autonomy and impact. Read-only research agents need different controls from agents that can change customer, financial or operational records.

## 4. Semantic layers, ontologies and knowledge graphs

### Finding

The enterprise value of an agent depends on whether it understands business context, not merely whether it can retrieve text. Definitions, relationships, policies, rules and ownership need to be explicit and reusable.

### Evidence gap

The supplied AI OS article presents semantic understanding as foundational, but the practical maturity of ontologies and knowledge graphs varies significantly by enterprise. The next reports should distinguish proven implementation patterns from vendor positioning.

### Questions to track

- Which concepts are enterprise-wide and which are domain-specific?
- How are conflicting definitions resolved?
- Who approves business rules and semantic changes?
- How is lineage maintained from source data to agent output?

## 5. Data products, lineage and quality

### Finding

Agentic systems expose data-quality issues quickly. Data may exist but lack a trusted owner, common definition, current status or usable interface.

### Implication

Data readiness must be assessed before build decisions. The minimum control set includes authoritative sources, data owners, quality rules, lineage, access policies and exception handling.

### Recommended measure set

- Data completeness
- Timeliness
- Duplicate rate
- Reconciliation rate
- Definition consistency
- Agent answer accuracy against a known test set
- Human override rate caused by data quality

## 6. Human-agent operating models and organisation design

### Finding

The emerging organisational question is not simply how many jobs AI will replace. It is how work, decisions, roles and accountability should be recombined across humans and agents.

### Implications

- Roles may become broader and more outcome-oriented.
- Managers may spend less time transmitting information and more time exercising judgement, coaching and resolving exceptions.
- Coordination layers and routine meetings may reduce where information is continuously available.
- New roles may emerge around agent ownership, evaluation, data stewardship and workflow design.

### Risk

An organisation may remove human capacity before redesigning controls, skills and accountability. Workforce change should therefore follow validated process and value analysis.

## 7. AI economics and value realisation

### Finding

AI cost is broader than model-token cost. It includes data preparation, integration, evaluation, human review, security, support, change adoption and failure remediation.

### Required business case discipline

Every significant use case should define:

- Baseline cost and cycle time
- Expected outcome improvement
- Model and infrastructure cost
- Human review cost
- Failure and remediation cost
- Adoption assumptions
- Benefit owner and measurement date
- Exit criteria if value is not demonstrated

### Judgement

The correct question is not whether AI is cheap. It is whether the redesigned process produces a measurable improvement in value, speed, quality, resilience or growth after all costs are included.

## 8. Coding agents and software delivery

### Finding

Agentic coding is moving from code completion towards multi-step engineering work, including implementation, testing, debugging, documentation and repository navigation.

### Implications

- Requirements quality and acceptance tests become more important.
- Code review must evaluate behaviour, security and maintainability, not just syntax.
- Reproducible environments, version control and automated testing remain essential.
- Organisations may build more software internally, changing procurement and platform economics.

### Control question

How will the organisation verify that an agent-generated change is correct, secure, maintainable and appropriate for production?

## 9. Multi-agent systems and interoperability

### Finding

Multiple agents can specialise and collaborate, but their interaction introduces systemic risk. The combined behaviour may be difficult to predict even when each agent appears safe in isolation.

### Topics to monitor

- Agent-to-agent identity
- Delegation and authority propagation
- Shared memory and data leakage
- Conflicting goals
- Cross-company and supplier boundaries
- Coordination failures
- Runtime discovery and revocation
- Common protocols and evaluation methods

### Recommendation

Treat multi-agent deployment as a separate risk class. Pilot with bounded, observable workflows before allowing agents to coordinate across organisational boundaries.

## 10. Enterprise AI platforms and vendor strategy

### Finding

Platform decisions affect speed, governance, integration, portability and lock-in. A vendor demonstration is not sufficient evidence of production suitability.

### Evaluation dimensions

- Model choice and portability
- Data residency and training controls
- Tool and workflow integration
- Identity and permissions
- Evaluation and observability
- Cost transparency
- Extensibility and open standards
- Human approval and rollback
- Support and commercial resilience
- Ability to reuse enterprise context

### Strategic principle

Own the business context, rules, evaluations and reusable knowledge. Rent or replace model and infrastructure components where this improves economics or capability without surrendering strategic control.

## 11. Responsible AI, cybersecurity and regulation

### Finding

As agents gain access to systems and authority to act, responsible AI becomes an operational control problem, not only a policy problem.

### Priority controls

- Data classification and minimisation
- Least-privilege access
- Human accountability
- Explainable decision records where needed
- Model and prompt testing
- Privacy and retention controls
- Secure tool use
- Monitoring for misuse and drift
- Incident response
- Regulatory mapping by use case

## 12. AI in global business services and operations

### Finding

Global business services can become an operational backbone for AI transformation because they sit across processes, data and control points. However, the function must move beyond automating isolated service tasks.

### Opportunity areas

- Case and request management
- Finance operations
- Procurement and supplier management
- Service management
- Knowledge and policy support
- Workforce planning
- Quality assurance
- Cross-functional exception management

### Success condition

The service must own measurable business outcomes, not only automation activity or bot counts.

## 13. AI-native management rhythms

### Finding

Always-on sensing can reduce the need for meetings that primarily transfer information. Leadership attention may shift towards exception handling, judgement, intervention and commitment.

### Practical implications

- Define signals that trigger leadership intervention.
- Replace status meetings with decision forums where appropriate.
- Make assumptions and decisions visible.
- Ensure frontline users can act on the information they receive.
- Retain human forums for trust, judgement and complex trade-offs.

### Caution

Continuous information does not automatically produce continuous control. Decision rights and escalation rules must be redesigned explicitly.

## 14. Physical AI, edge AI and intelligent devices

### Finding

AI is expanding from software interfaces into locations, devices, equipment and operational environments.

### Topics to monitor

- Edge inference and connectivity constraints
- Robotics and autonomous equipment
- Safety assurance
- Digital twins
- Human-machine collaboration
- Physical security
- Maintenance and model drift
- Liability and incident investigation

This area should be followed selectively because technical capability may advance faster than business readiness, regulation and safety assurance.

## 15. AI companies, open models and compounding knowledge systems

### Finding

The AI market is evolving rapidly across foundation-model providers, infrastructure companies, agent platforms, specialist applications and open-source ecosystems.

### Strategic questions

- Which capabilities are becoming commodities?
- Which vendors control critical distribution or infrastructure?
- Which open models are sufficiently capable and supportable?
- Where can proprietary enterprise context create defensible advantage?
- How should the business avoid dependency on a single provider?

### Source approach

Vendor announcements and specialist YouTube channels are useful for discovery, but material claims should be validated against primary documentation, independent research, customer evidence or observed product behaviour.

## Research quality and source hierarchy

### Tier 1: primary and institutional sources

- Official product and platform documentation
- Regulatory and government publications
- Academic papers and benchmark methodologies
- Company filings and formal technical reports
- Direct interviews, demos and reproducible tests

### Tier 2: established research and consulting sources

- McKinsey QuantumBlack and McKinsey Global Institute
- BCG AI and technology research
- Deloitte, Gartner and World Economic Forum reports
- Stanford research and Stanford Online material

### Tier 3: specialist commentary and discovery sources

- Andrej Karpathy
- David Ondrej
- Chase-H-AI
- AI Honeycove
- Other specialist YouTube channels and newsletters

Tier 3 sources may identify useful ideas but should not be treated as sufficient evidence for investment, compliance or architecture decisions.

## Internal critique of the research themes

### What is coherent

The strongest themes reinforce one another: process redesign creates the value case; semantic context and data quality make agents reliable; governance controls autonomy; and operating-model change realises the benefit.

### What requires caution

- “AI operating system” is a strategic metaphor as well as an architecture concept. It should not be treated as a universally agreed product category.
- Consultant-reported benefits may reflect selected client situations and should not be generalised without context.
- Productivity improvement is not the same as EBIT impact.
- More autonomy is not always better; authority should reflect risk, reversibility and accountability.
- A large agent inventory may indicate uncontrolled proliferation rather than maturity.
- AI company valuations and product announcements are volatile and need date-stamped evidence.

### Recommended research test

Every topic included in future reports should answer:

1. What has changed?
2. What is the evidence?
3. Why does it matter to business processes or operating models?
4. What decision could it change?
5. What would falsify or weaken the claim?
6. What should be monitored next?

## Proposed recurring report format

Each Tuesday and Thursday edition should contain:

1. Executive summary
2. Top 15 areas of interest, with changed items highlighted
3. New evidence since the previous edition
4. One or two deeper research chapters
5. Implications for business processes and operating models
6. Technology and company developments
7. Risks, contradictions and evidence quality
8. Recommended actions or questions
9. Source register
10. Previously covered-item check

Each report should maintain a coverage register containing the source, date covered, topic, key claim and whether the item is new, updated or repeated. Repeated items should be omitted unless there is a material update.

## Initial recommendations

1. Build a practical AI operating-model research agenda rather than a general AI news digest.
2. Prioritise measurable business outcomes and redesigned workflows.
3. Treat semantic context, data ownership and runtime governance as core capabilities.
4. Track AI economics and human-review costs from the beginning.
5. Use a maturity model to identify the next capability required, not merely to score ambition.
6. Treat specialist commentary as a signal source and validate it before relying on it.
7. Maintain a dated evidence and coverage register to prevent repetition.

## Source register

1. McKinsey, *The AI operating system: A new way for CEOs to run the enterprise*, supplied PDF, October 2026.
2. McKinsey, [AI is changing work. Now it has to change the organization](https://www.mckinsey.com/capabilities/people-and-organization/our-insights/ai-is-changing-work-now-it-has-to-change-the-organization), 5 October 2026.
3. McKinsey, [The state of AI in 2026: On the road to ROI](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), 25 August 2026.
4. McKinsey, [Stacking the odds: A blueprint for successfully scaling agentic AI](https://www.mckinsey.com/capabilities/operations/our-insights/stacking-the-odds-a-blueprint-for-successfully-scaling-agentic-ai), 14 September 2026.
5. BCG, [Artificial Intelligence](https://www.bcg.com/capabilities/artificial-intelligence), accessed 6 December 2026.
6. Microsoft Learn, [Agentic AI adoption maturity model](https://learn.microsoft.com/en-us/agents/adoption-maturity-model/), accessed 6 December 2026.
7. World Economic Forum, [Governing Agentic AI: Managing Systemic Risk for Trusted Adoption](https://reports.weforum.org/docs/WEF_Agentic_AI_2026.pdf), November 2026.
8. Deloitte, [The State of AI in the Enterprise, 2026](https://www.deloitte.com/us/en/what-we-do/capabilities/applied-artificial-intelligence/content/state-of-ai-in-the-enterprise.html), accessed 6 December 2026.
9. Andrej Karpathy, [From Vibe Coding to Agentic Engineering](https://www.youtube.com/watch?v=96jN2OCOfLs), Sequoia Capital, 29 April 2026.
10. User-provided channels for ongoing discovery: David Ondrej, Stanford Online, Chase-H-AI and AI Honeycove.

## Review status

This initial report has been critically reviewed for:

- Separation of evidence and interpretation
- Relevance to business processes and operating models
- Source quality and date sensitivity
- Avoidance of unsupported certainty
- Duplication control for future editions

The report is an initial research baseline, not investment, legal, regulatory or architecture advice.
