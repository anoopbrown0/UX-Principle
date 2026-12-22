import type { InterviewQuestion } from './interviewData';

/**
 * 20 diverse senior-level Product Design & UX Designer interview questions
 * spanning industries, disciplines, and company archetypes for the "All" deck.
 */
export const SENIOR_ALL_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'sr-fintech-disputes',
    company: 'SeniorAll',
    productArea: 'FinTech · Disputes',
    cardOrgLabel: 'FinTech · Payments',
    level: 'Senior',
    roleTitle: 'Senior Product Designer',
    roundType: 'Product Design',
    topic: 'Chargeback & Dispute Resolution',
    shortTitle: 'Dispute UX',
    question:
      'Small online merchants lose revenue when they miss chargeback deadlines because evidence requirements read like legal briefs. How would you redesign the dispute submission flow to raise win rates and cut merchant anxiety?',
    scenarioContext:
      'A merchant sees a sudden frozen payout and has 7 days to assemble receipts, tracking logs, and customer messages.',
    idealAnswer: {
      thesis:
        'Translate opaque card-network rules into a guided evidence checklist tailored to the specific dispute reason, auto-pulling transaction data so merchants only supply what is genuinely missing.',
      points: [
        {
          heading: 'Auto-assemble existing proof before asking the user',
          detail:
            'Pre-populate order receipts, IP/AVS matches, and shipping confirmations from the platform so the user begins 60% complete rather than staring at a blank form.',
        },
        {
          heading: 'Map reason codes to plain-language checklists',
          detail:
            'Replace codes like "10.4" with clear prompts such as "Show the buyer received the item at their billing address" paired with live strength indicators.',
        },
        {
          heading: 'Expose deadline urgency without panic',
          detail:
            'Highlight the exact response window, recoverable amount, and expected resolution timeline up front with calm, predictable progress tracking.',
        },
        {
          heading: 'Offer a fast "Accept vs. Contest" decision aid',
          detail:
            'Show historical win probability and fee impact so low-value or unwinnable disputes do not waste hours of a small business owner’s time.',
        },
      ],
      topCandidateSignal:
        'Balances high-stakes financial stress, regulatory complexity, and smart default automation to optimize merchant outcomes.',
      commonTrap:
        'Just redesigning the visual layout of the legal PDF form without removing manual data entry or guiding evidence quality.',
    },
    relatedLawIds: ['goal-gradient-effect', 'cognitive-load', 'teslers-law'],
  },
  {
    id: 'sr-healthcare-icu-alerts',
    company: 'SeniorAll',
    productArea: 'Healthcare · EHR',
    cardOrgLabel: 'Healthcare · Clinical',
    level: 'Staff',
    roleTitle: 'Staff UX Designer',
    roundType: 'Safety-Critical Systems',
    topic: 'Clinical Alert Fatigue',
    shortTitle: 'ICU Alert UX',
    question:
      'ICU nurses and physicians override 85% of medication-interaction popups because most are low-risk noise, raising the chance they dismiss a fatal dosage error. How would you redesign clinical alerting?',
    scenarioContext:
      'Interruptions occur during rapid multi-patient rounds where every extra modal tap costs time and attention.',
    idealAnswer: {
      thesis:
        'Reserve hard-stop interruptions strictly for severe, irreversible harm—tiering everything else into calm inline context informed by real patient vitals and workflow timing.',
      points: [
        {
          heading: 'Establish strict clinical severity tiers with clear visual grammar',
          detail:
            'Separate passive informational notes, soft inline warnings, and rare hard-stop blockers so every red modal genuinely signals immediate danger.',
        },
        {
          heading: 'Pair alerts with immediate one-tap alternatives',
          detail:
            'Instead of forcing dismissal and re-entry, show the safer dose adjustment or lab check right inside the alert card based on the patient’s current chart.',
        },
        {
          heading: 'Suppress known low-signal triggers in patient context',
          detail:
            'Suppress duplicate warnings for chronic, already-monitored prescriptions while escalating immediately if kidney function or vitals shift.',
        },
        {
          heading: 'Measure override reasons, not just clicks',
          detail:
            'Partner with pharmacists and safety boards to audit which alerts drive true interventions vs. habitual overrides before adjusting thresholds.',
        },
      ],
      topCandidateSignal:
        'Demonstrates rigorous safety-critical thinking, alarm hierarchy discipline, and multi-stakeholder validation with clinical teams.',
      commonTrap:
        'Making the red warning popup bigger, louder, or adding a mandatory "Type CONFIRM to override" box across all alerts.',
    },
    relatedLawIds: ['von-restorff-effect', 'selective-attention', 'cognitive-load'],
  },
  {
    id: 'sr-cybersec-soc-triage',
    company: 'SeniorAll',
    productArea: 'Cybersecurity · SOC',
    cardOrgLabel: 'Security · SecOps',
    level: 'Senior',
    roleTitle: 'Senior Product Designer',
    roundType: 'Complex Workflows',
    topic: 'High-Volume Threat Triage',
    shortTitle: 'SOC Triage',
    question:
      'Security analysts face 10,000+ daily alerts across endpoint, cloud, and identity tools, often investigating incidents at 3 AM. How would you design the triage workspace so real breaches stand out instantly?',
    scenarioContext:
      'Analysts must stay confident when dismissing noise while escalating true lateral movement in under 5 minutes.',
    idealAnswer: {
      thesis:
        'Shift from flat alert logs to correlated incident stories centered on affected assets, attack blast radius, and clear explainable evidence.',
      points: [
        {
          heading: 'Cluster related alerts into unified incident timelines',
          detail:
            'Group 40 raw signals tied to the same compromised host and identity into one chronological narrative with a clear entry point and latest movement.',
        },
        {
          heading: 'Design keyboard-first rapid triage flows',
          detail:
            'Let experienced analysts inspect evidence, pivot across logs, assign owners, and close false positives without losing place or reaching for the mouse.',
        },
        {
          heading: 'Make risk scoring transparent and auditable',
          detail:
            'Show exact contributing signals (e.g., "Impossible travel + new IAM key + staging bucket read") rather than opaque numerical risk scores.',
        },
        {
          heading: 'Protect overnight handoffs across shifts',
          detail:
            'Include structured shift-handoff summaries highlighting open hypotheses, paused mitigations, and pending approvals.',
        },
      ],
      topCandidateSignal:
        'Respects expert speed, cognitive endurance in high-stress shifts, and transparent evidence clustering.',
      commonTrap:
        'Designing flashy 3D globe visualizations that impress executives in demos but slow down real 3 AM investigation.',
    },
    relatedLawIds: ['chunking', 'law-of-common-region', 'mental-model'],
  },
  {
    id: 'sr-marketplace-trust',
    company: 'SeniorAll',
    productArea: 'E-Commerce · Trust',
    cardOrgLabel: 'Marketplace · Trust',
    level: 'Senior',
    roleTitle: 'Senior Product Designer',
    roundType: 'Product Sense',
    topic: 'Two-Sided Marketplace Trust',
    shortTitle: 'Review Trust UX',
    question:
      'Buyers on a peer-to-peer marketplace are abandoning high-ticket purchases because they suspect reviews are fake and worry about getting scammed. How do you rebuild buyer trust without adding heavy friction for honest sellers?',
    scenarioContext:
      'Conversion drops sharply above $150, even though 97% of completed transactions go smoothly.',
    idealAnswer: {
      thesis:
        'Replace generic star averages with verifiable proof signals and concrete buyer-protection guarantees positioned right at the moment of checkout hesitation.',
      points: [
        {
          heading: 'Highlight verified transaction signals over raw ratings',
          detail:
            'Surface repeat buyer counts, response reliability, account tenure, and photo-verified reviews tied to real escrowed orders.',
        },
        {
          heading: 'Place plain-language protection promises near the CTA',
          detail:
            'State exactly what happens if an item never arrives or does not match photos ("Funds held safely until you confirm delivery"), avoiding legal links.',
        },
        {
          heading: 'Summarize review consensus transparently',
          detail:
            'Distill recurring pros and cons ("Fast shipping · Sizing runs slightly small") so shoppers scan real sentiment in seconds.',
        },
        {
          heading: 'Design lightweight verification for honest sellers',
          detail:
            'Offer progressive badges unlocked organically through on-time tracking and quick replies instead of blocking first listings behind slow ID walls.',
        },
      ],
      topCandidateSignal:
        'Balances both sides of the marketplace—raising buyer confidence without strangling new seller supply.',
      commonTrap:
        'Treating trust as a badge slapped in the footer or forcing every casual seller through heavy KYC before listing a $20 item.',
    },
    relatedLawIds: ['cognitive-bias', 'peak-end-rule', 'von-restorff-effect'],
  },
  {
    id: 'sr-climate-ev-charging',
    company: 'SeniorAll',
    productArea: 'Climate Tech · IoT',
    cardOrgLabel: 'Climate · Energy',
    level: 'Senior',
    roleTitle: 'Senior Product Designer',
    roundType: 'Consumer Systems',
    topic: 'Automated Home Energy Scheduling',
    shortTitle: 'EV Energy UX',
    question:
      'Homeowners with rooftop solar, a home battery, and an EV charger feel overwhelmed by utility time-of-use rates and disable smart scheduling. How would you design an energy app that saves money automatically while keeping drivers confident?',
    scenarioContext:
      'Most users care about two things: low monthly bills and waking up with enough range for tomorrow’s drive.',
    idealAnswer: {
      thesis:
        'Abstract kilowatt-hour math into one simple departure promise ("Ready by 7:30 AM at 80%") backed by clear, glanceable savings feedback and effortless manual override.',
      points: [
        {
          heading: 'Lead with outcomes, nest technical power graphs',
          detail:
            'Show current readiness, next scheduled charge window, and estimated monthly savings on the primary view; keep kW flow diagrams one tap deep for enthusiasts.',
        },
        {
          heading: 'Provide a calm one-tap "Charge Now" escape hatch',
          detail:
            'When unexpected travel pops up, overriding smart mode should take one tap and automatically restore optimal scheduling afterward.',
        },
        {
          heading: 'Explain smart decisions in one human sentence',
          detail:
            'Replace silent pauses with reassuring context: "Waiting for cheaper off-peak power at 11 PM · Still ready by 7:30 AM."',
        },
        {
          heading: 'Reinforce habit trust with concrete feedback',
          detail:
            'Compare actual bills against naive plug-in charging so homeowners see real dollars and carbon avoided every month.',
        },
      ],
      topCandidateSignal:
        'Translates complex automated IoT optimization into calm predictability and visible everyday value.',
      commonTrap:
        'Building an engineering dashboard filled with real-time voltage sliders and complex tariff matrices on the home screen.',
    },
    relatedLawIds: ['mental-model', 'occams-razor', 'hicks-law'],
  },
  {
    id: 'sr-travel-disruption',
    company: 'SeniorAll',
    productArea: 'Travel · Mobility',
    cardOrgLabel: 'Travel · Airlines',
    level: 'Senior',
    roleTitle: 'Senior Product Designer',
    roundType: 'High-Stress Mobile UX',
    topic: 'Flight Cancellation Rebooking',
    shortTitle: 'Rebooking UX',
    question:
      'A snowstorm cancels 400 flights, leaving anxious passengers on spotty airport Wi-Fi scrambling for alternatives. How would you design the mobile self-service rebooking flow?',
    scenarioContext:
      'Users are tired, standing in noisy terminals, switching between apps, and worried about losing scarce remaining seats.',
    idealAnswer: {
      thesis:
        'Design for high cortisol and low bandwidth: surface the single best confirmed alternative immediately with clear trade-offs, instant seat holds, and offline-resilient updates.',
      points: [
        {
          heading: 'Lead with a recommended best option, not 30 raw flights',
          detail:
            'Present the fastest reliable route up front alongside 2 distinct alternatives (e.g., "Earliest arrival" vs. "Direct tomorrow morning") with zero extra baggage fees clarified.',
        },
        {
          heading: 'Hold the selected seat while the user decides',
          detail:
            'Reserve the option temporarily with a calm timer so anxious travelers do not race through taps only to hit "Seat no longer available."',
        },
        {
          heading: 'Keep essentials accessible on weak connectivity',
          detail:
            'Cache confirmed boarding details, gate updates, and meal/hotel voucher barcodes locally so nothing breaks inside crowded terminals.',
        },
        {
          heading: 'Include honest human escalation without losing context',
          detail:
            'For complex itineraries (pets, wheelchairs, group bookings), hand passengers straight to support chat with their exact PNR and attempted choices attached.',
        },
      ],
      topCandidateSignal:
        'Designs deeply for emotional state, environmental constraints, and graceful error recovery under peak load.',
      commonTrap:
        'Showing a standard booking-engine search form full of promo banners and upsell seat upgrades during a cancellation crisis.',
    },
    relatedLawIds: ['choice-overload', 'peak-end-rule', 'hicks-law'],
  },
  {
    id: 'sr-logistics-warehouse',
    company: 'SeniorAll',
    productArea: 'Supply Chain · Ops',
    cardOrgLabel: 'Logistics · Field',
    level: 'Senior',
    roleTitle: 'Senior UX Designer',
    roundType: 'Contextual & Ergonomic UX',
    topic: 'Gloved Warehouse Scanner UX',
    shortTitle: 'Warehouse UX',
    question:
      'Warehouse pickers wearing thick gloves in dim aisles use rugged handheld scanners to fulfill 120 orders per hour. Error rates spike during peak shifts. How would you redesign the picking interface?',
    scenarioContext:
      'Workers rarely stop walking to read screens; they rely on quick glances, audio beeps, and muscle memory.',
    idealAnswer: {
      thesis:
        'Design for heads-up speed using oversized high-contrast targets, unmistakable multimodal cues (sound + haptic + color), and frictionless exception handling.',
      points: [
        {
          heading: 'Optimize typography and touch targets for motion and gloves',
          detail:
            'Show one clear instruction per screen (Aisle · Bin · Quantity) in bold high-contrast type readable from arm’s length with generous glove-friendly tap zones.',
        },
        {
          heading: 'Pair distinct audio and haptic patterns with visual states',
          detail:
            'Differentiate "Correct scan", "Wrong item", and "Last item of batch" by tone and vibration so pickers stay eyes-up on the shelves.',
        },
        {
          heading: 'Eliminate ambiguity on visually similar SKUs',
          detail:
            'Call out high-risk differentiators ("Pack of 6 vs. Single" or color swatch photo) right beside the expected quantity count.',
        },
        {
          heading: 'Make exceptions take two taps without calling a supervisor',
          detail:
            'Provide instant "Damaged / Missing / Wrong Bin" actions that log inventory discrepancies automatically and keep the picker’s route moving.',
        },
      ],
      topCandidateSignal:
        'Proves real field-research empathy—adapting UI ergonomics to physical environment, lighting, gloves, and noise.',
      commonTrap:
        'Applying delicate consumer-app minimalism (light gray text, tiny icons, hover menus) to industrial hardware.',
    },
    relatedLawIds: ['fitts-law', 'von-restorff-effect', 'working-memory'],
  },
  {
    id: 'sr-b2b-analytics-story',
    company: 'SeniorAll',
    productArea: 'B2B SaaS · Analytics',
    cardOrgLabel: 'Analytics · BI',
    level: 'Staff',
    roleTitle: 'Staff Product Designer',
    roundType: 'Information Architecture',
    topic: 'Self-Serve Executive Insights',
    shortTitle: 'BI Narrative UX',
    question:
      'Your BI platform is loved by data analysts, yet 70% of executives still ask analysts to export charts into slide decks because dashboards feel overwhelming and untrustworthy. How do you bridge both audiences?',
    scenarioContext:
      'Analysts demand exact query control and lineage; executives want clear answers and confidence in under 30 seconds.',
    idealAnswer: {
      thesis:
        'Pair curated narrative briefings with verifiable live drill-downs so executives read the takeaway fast while analysts maintain full lineage and zero-copy accuracy.',
      points: [
        {
          heading: 'Frame dashboards around questions and takeaways first',
          detail:
            'Surface a clear headline insight ("Q3 churn dropped 2.1 pts, driven by Enterprise onboarding") directly above the supporting chart rather than burying meaning in raw tables.',
        },
        {
          heading: 'Expose metric freshness and definitions in one click',
          detail:
            'Show subtle "Updated 12m ago · Certified by Data Team" indicators so executives trust the number before walking into a board meeting.',
        },
        {
          heading: 'Preserve seamless drill-through from summary to SQL',
          detail:
            'Let curious stakeholders slice by region or inspect the underlying query without breaking into a separate exported spreadsheet.',
        },
        {
          heading: 'Support annotation and presentation mode natively',
          detail:
            'Let analysts pin contextual callouts ("Pricing rollout launched here") and step cleanly through insights so teams stop screenshotting into static decks.',
        },
      ],
      topCandidateSignal:
        'Addresses organizational data trust and distinct cognitive modes between data producers and decision makers.',
      commonTrap:
        'Just adding an AI "Summarize dashboard" button without fixing uncertified metrics or messy information hierarchy.',
    },
    relatedLawIds: ['law-of-pragnanz', 'chunking', 'serial-position-effect'],
  },
  {
    id: 'sr-accessibility-datatables',
    company: 'SeniorAll',
    productArea: 'Accessibility · Enterprise',
    cardOrgLabel: 'Accessibility · SaaS',
    level: 'Senior',
    roleTitle: 'Senior UX Designer',
    roundType: 'Inclusive Design',
    topic: 'Accessible Complex Data Grids',
    shortTitle: 'A11y Data Grid',
    question:
      'An enterprise HR app relies on massive 20-column editable spreadsheets that are currently unusable via keyboard navigation or screen readers. How would you lead the redesign to meet WCAG AA/AAA standards without slowing sighted power users?',
    scenarioContext:
      'Enterprise government renewals depend on accessibility compliance within two quarters.',
    idealAnswer: {
      thesis:
        'Treat accessibility architecture as structural interaction clarity—roving focus, semantic relationships, and predictable announcements actually make complex grids faster for every power user.',
      points: [
        {
          heading: 'Implement roving tabindex and intuitive arrow-key navigation',
          detail:
            'Allow single-tab entry into the grid with Excel-familiar arrow, Home/End, and Escape patterns so keyboard users never tab through 400 cells to reach Save.',
        },
        {
          heading: 'Give screen readers exact spatial and state context',
          detail:
            'Use proper ARIA grid roles, row/column headers, sort states, and polite live regions for inline edits or validation errors ("Salary updated to $92,000").',
        },
        {
          heading: 'Provide high-contrast visible focus and non-color statuses',
          detail:
            'Pair status colors with clear icons and text labels, and design unmistakable focus rings that work across light, dark, and OS forced-colors modes.',
        },
        {
          heading: 'Test directly with assistive-technology users early',
          detail:
            'Run recurring NVDA, VoiceOver, and keyboard-only walkthroughs with real disabled users instead of relying solely on automated axe checks.',
        },
      ],
      topCandidateSignal:
        'Understands real AT workflows, pragmatic scoping, and how inclusive craft benefits power users universally.',
      commonTrap:
        'Treating accessibility as an automated contrast checker pass or hiding an outdated "Accessible Version" link.',
    },
    relatedLawIds: ['jakobs-law', 'law-of-proximity', 'mental-model'],
  },
  {
    id: 'sr-edtech-retention',
    company: 'SeniorAll',
    productArea: 'EdTech · Consumer',
    cardOrgLabel: 'EdTech · Learning',
    level: 'Senior',
    roleTitle: 'Senior Product Designer',
    roundType: 'Behavior & Growth',
    topic: 'Ethical Learning Retention',
    shortTitle: 'Ethical EdTech',
    question:
      'Working adults sign up enthusiastically for an upskilling course but 68% drop off by week 3. Leadership wants aggressive daily guilt streaks and push notifications. How would you solve retention ethically while improving real mastery?',
    scenarioContext:
      'Learners are busy parents and full-time employees studying in uneven 10-minute pockets.',
    idealAnswer: {
      thesis:
        'Optimize for resilient momentum and visible skill growth—not fragile daily streaks that trigger shame and abandonment the first time life gets busy.',
      points: [
        {
          heading: 'Shift from brittle daily streaks to weekly flexible goals',
          detail:
            'Celebrate sustainable cadence ("3 focused sessions this week") with guilt-free pause windows so missing Tuesday does not wipe out a month of progress.',
        },
        {
          heading: 'Chunk lessons into resumable 5–8 minute wins',
          detail:
            'Let learners finish one concrete concept on a commute and return cleanly to exact context without re-watching lengthy intros.',
        },
        {
          heading: 'Show tangible applied progress over arbitrary XP',
          detail:
            'Highlight unlocked real-world skills ("You can now build SQL joins from scratch") and portfolio-ready mini-challenges.',
        },
        {
          heading: 'Make reminders user-authored and genuinely helpful',
          detail:
            'Ask learners to pick their preferred study moment during onboarding and tie notifications to the next specific bite-sized milestone.',
        },
      ],
      topCandidateSignal:
        'Aligns business retention with genuine learner outcomes while pushing back tactfully on manipulative dark patterns.',
      commonTrap:
        'Adding confetti, loot boxes, and harsh "You broke your 12-day streak!" alerts that burn trust and spike churn.',
    },
    relatedLawIds: ['zeigarnik-effect', 'goal-gradient-effect', 'chunking'],
  },
  {
    id: 'sr-creator-mobile-editor',
    company: 'SeniorAll',
    productArea: 'Media · Creator Tools',
    cardOrgLabel: 'Creator · Video',
    level: 'Senior',
    roleTitle: 'Senior Product Designer',
    roundType: 'Interaction Design',
    topic: 'Pro Power in a Mobile Timeline',
    shortTitle: 'Mobile Editor',
    question:
      'Short-form creators love how fast your mobile video app is for quick trims, yet advancing creators leave for desktop editors because multi-track audio, keyframes, and precision cuts feel cramped. How do you raise the ceiling without bloating beginner flows?',
    scenarioContext:
      '80% of edits are simple 1-track cuts, while power creators generate 60% of viral community content.',
    idealAnswer: {
      thesis:
        'Keep the default editing canvas ultra-fast and clip-centric while progressively unfolding precision tracks, tactile snapping, and pro gestures exactly when complexity is invoked.',
      points: [
        {
          heading: 'Reveal multi-track depth contextually on demand',
          detail:
            'Start with one clean timeline ribbon and expand linked audio/overlay tracks smoothly only when a creator adds voiceover, music stems, or B-roll.',
        },
        {
          heading: 'Use tactile micro-interactions for frame precision',
          detail:
            'Combine pinch-to-zoom time expansion, magnetic beat/cut snapping, and crisp haptic ticks so thumb edits feel surprisingly exact.',
        },
        {
          heading: 'Build non-destructive editing and reliable undo',
          detail:
            'Let creators experiment freely with speed ramps or transitions knowing any single layer can be reset or stepped back cleanly.',
        },
        {
          heading: 'Bridge mobile drafts seamlessly to desktop when needed',
          detail:
            'Sync cloud project state cleanly so creators can rough-cut on their phone and finish color grading on a larger monitor without losing assets.',
        },
      ],
      topCandidateSignal:
        'Masters mobile ergonomic trade-offs, progressive disclosure, and creator workflow continuity across devices.',
      commonTrap:
        'Shrinking a cluttered desktop NLE interface with 40 microscopic icons onto a 6-inch phone screen.',
    },
    relatedLawIds: ['teslers-law', 'fitts-law', 'flow'],
  },
  {
    id: 'sr-legaltech-redlining',
    company: 'SeniorAll',
    productArea: 'LegalTech · Docs',
    cardOrgLabel: 'LegalTech · CLM',
    level: 'Staff',
    roleTitle: 'Staff Product Designer',
    roundType: 'Collaboration & IA',
    topic: 'Multi-Party Contract Redlining',
    shortTitle: 'Contract UX',
    question:
      'In-house counsel, sales reps, and external vendors pass Word contracts back and forth across 12 email threads—losing track of who changed what clause and delaying deal closure by weeks. How would you redesign contract negotiation?',
    scenarioContext:
      'External lawyers often refuse to adopt new platforms and insist on staying compatible with tracked `.docx` files.',
    idealAnswer: {
      thesis:
        'Separate human negotiation intent from noisy character-level diffs—combining clean clause-level summaries with seamless round-trip Word compatibility.',
      points: [
        {
          heading: 'Summarize changes semantically by clause risk',
          detail:
            'Group 300 scattered strikethroughs into scannable cards ("Liability cap lowered · Payment terms changed to Net 60") tagged by risk level.',
        },
        {
          heading: 'Distinguish internal discussion from external redlines',
          detail:
            'Maintain visually unmistakable swimlanes so sales and legal never accidentally expose internal fallback margins to the counterparty.',
        },
        {
          heading: 'Embrace frictionless `.docx` import and export',
          detail:
            'Meet external counsel where they work: ingest emailed Word edits directly back into the canonical version timeline without forcing logins.',
        },
        {
          heading: 'Tie negotiation directly to playbook approvals',
          detail:
            'Highlight pre-approved fallback language inline so routine deals move forward in hours instead of waiting days for manual legal review.',
        },
      ],
      topCandidateSignal:
        'Recognizes real-world ecosystem lock-in (Word), internal/external privacy boundaries, and deal-velocity economics.',
      commonTrap:
        'Assuming you can force every Fortune 500 outside counsel to abandon Word on day one.',
    },
    relatedLawIds: ['law-of-common-region', 'cognitive-load', 'chunking'],
  },
  {
    id: 'sr-design-leadership-conflict',
    company: 'SeniorAll',
    productArea: 'Leadership · Org',
    cardOrgLabel: 'Leadership · Strategy',
    level: 'Staff',
    roleTitle: 'Principal Product Designer',
    roundType: 'Behavioral & Leadership',
    topic: 'High-Stakes Scope Conflict',
    shortTitle: 'Scope Conflict',
    question:
      'Two weeks before a major launch, engineering warns that a core UX flow will slip the release by 6 weeks unless simplified drastically—while your PM insists on shipping everything as designed. How do you break the deadlock?',
    scenarioContext:
      'Executive marketing dates are locked, morale is tense, and user trust cannot afford a broken half-baked launch.',
    idealAnswer: {
      thesis:
        'Reframe the argument from opinions ("all vs. nothing") into shared user-risk milestones—protecting the core end-to-end outcome while sequencing secondary polish transparently.',
      points: [
        {
          heading: 'Separate non-negotiable user value from nice-to-have edge cases',
          detail:
            'Align the PM and tech lead on the one critical job users must complete smoothly on launch day—and explicitly inspect what breaks if each piece is cut.',
        },
        {
          heading: 'Propose a cohesive Phase 1 slice, not crippled craft',
          detail:
            'Design a complete, calm, shippable fallback flow (e.g., manual fallback for rare bulk actions) rather than shipping buggy half-built automation.',
        },
        {
          heading: 'Make trade-offs explicit with clear follow-up dates',
          detail:
            'Document deferred items with agreed engineering cost, customer impact, and post-launch sprint owners so trust between teams stays intact.',
        },
        {
          heading: 'Follow up with a blameless retro on discovery timing',
          detail:
            'Ask how technical feasibility checks can happen during early prototyping so similar late surprises do not repeat next quarter.',
        },
      ],
      topCandidateSignal:
        'Shows senior emotional maturity, crisp prioritization, and pragmatic ownership of both launch dates and user quality.',
      commonTrap:
        'Either stubbornly defending pixel-perfect specs at the expense of the team, or silently cutting UX quality without stakeholder alignment.',
    },
    relatedLawIds: ['pareto-principle', 'occams-razor', 'peak-end-rule'],
  },
  {
    id: 'sr-design-systems-adoption',
    company: 'SeniorAll',
    productArea: 'Design Systems · Scale',
    cardOrgLabel: 'Systems · Platform',
    level: 'Staff',
    roleTitle: 'Staff Systems Designer',
    roundType: 'Design Systems',
    topic: 'Scaling System Adoption',
    shortTitle: 'System Adoption',
    question:
      'Your design system covers 60 components in Figma and React, yet only 35% of product squads actively use it because teams say it feels rigid and slow to contribute to. How do you turn adoption around in 6 months?',
    scenarioContext:
      'You have a small core team of 3 and cannot mandate usage top-down without losing engineering goodwill.',
    idealAnswer: {
      thesis:
        'Run the design system like an internal product: measure real squad friction, lower contribution barriers, and earn adoption by making the right path the fastest path.',
      points: [
        {
          heading: 'Interview dissenting squads to diagnose real blockers',
          detail:
            'Find out whether low adoption stems from missing interaction patterns, poor API ergonomics, slow PR reviews, or outdated Figma-to-code parity.',
        },
        {
          heading: 'Open a clear federated contribution workflow',
          detail:
            'Publish lightweight RFC templates and pair core maintainers with product teams to promote battle-tested local patterns directly into shared components.',
        },
        {
          heading: 'Focus first on high-leverage primitives and accessibility',
          detail:
            'Deliver rock-solid forms, dialogs, tables, and semantic tokens that save engineers weeks of edge-case bugs instead of policing trivial icons.',
        },
        {
          heading: 'Track adoption alongside speed and defect reduction',
          detail:
            'Report realistic coverage, PR turnaround SLA, and accessibility bug drops rather than vanity Figma component insertion counts.',
        },
      ],
      topCandidateSignal:
        'Thinks like an enabler and product leader—winning hearts through leverage, fast feedback loops, and shared ownership.',
      commonTrap:
        'Acting like design-system police who reject squad exceptions without offering fast, pragmatic alternatives.',
    },
    relatedLawIds: ['law-of-similarity', 'jakobs-law', 'law-of-uniform-connectedness'],
  },
  {
    id: 'sr-research-conflicting-data',
    company: 'SeniorAll',
    productArea: 'UX Research · Strategy',
    cardOrgLabel: 'Research · Insights',
    level: 'Senior',
    roleTitle: 'Senior UX Designer',
    roundType: 'Research & Data',
    topic: 'Resolving Conflicting Signals',
    shortTitle: 'Data vs. Qual',
    question:
      'Analytics show your new simplified onboarding lifted completion rates by 14%, yet 10 user interviews and customer support tickets say the product now feels confusing once users land inside the app. How do you reconcile these findings?',
    scenarioContext:
      'Your PM wants to declare victory immediately and move on to the next quarterly OKR.',
    idealAnswer: {
      thesis:
        'Both signals are true at different horizons: removing onboarding steps sped up completion, but shifted unresolved cognitive debt into early retention and support load.',
      points: [
        {
          heading: 'Look past step-completion to downstream activation',
          detail:
            'Check Day-7 retention, first core-action rate, and support ticket volume per cohort—a 14% faster empty finish is a false win if users stall immediately after.',
        },
        {
          heading: 'Segment the funnel to locate where understanding breaks',
          detail:
            'Compare users who completed the old vs. new flow across roles and intent levels to verify whether novices lost essential mental-model framing.',
        },
        {
          heading: 'Redesign just-in-time guidance right inside the workspace',
          detail:
            'Keep onboarding short, then teach high-value concepts contextually with live starter states and interactive empty screens.',
        },
        {
          heading: 'Pair quantitative guardrails on every future experiment',
          detail:
            'Co-define paired success and guardrail metrics (e.g., activation + ticket volume + time-to-first-value) before shipping future flow cuts.',
        },
      ],
      topCandidateSignal:
        'Demonstrates mature product-analytics fluency—spotlighting metric shifting and uniting qual + quant into one actionable story.',
      commonTrap:
        'Blindly trusting either the chart ("only 10 interviews is anecdotal!") or the interviews ("analytics must be wrong").',
    },
    relatedLawIds: ['paradox-of-the-active-user', 'mental-model', 'cognitive-bias'],
  },
  {
    id: 'sr-civictech-benefits',
    company: 'SeniorAll',
    productArea: 'Civic Tech · Mobile',
    cardOrgLabel: 'Civic Tech · Gov',
    level: 'Senior',
    roleTitle: 'Lead UX Designer',
    roundType: 'Public Service UX',
    topic: 'High-Stakes Benefits Application',
    shortTitle: 'Civic Access UX',
    question:
      'Residents applying for emergency housing and food assistance abandon a 90-minute mobile government form—many on older Android phones, shared data plans, and varying literacy or language levels. How would you redesign it?',
    scenarioContext:
      'Every dropped form directly delays critical support for vulnerable families.',
    idealAnswer: {
      thesis:
        'Minimize cognitive, linguistic, and connectivity burdens relentlessly: break the journey into plain-language saveable chunks with photo uploads and clear human fallback.',
      points: [
        {
          heading: 'Rewrite legal jargon at a plain, respectful reading level',
          detail:
            'Replace bureaucratic terms with everyday questions in professionally translated languages (not brittle auto-translate) paired with clear examples of acceptable documents.',
        },
        {
          heading: 'Save progress continuously and support mobile camera proof',
          detail:
            'Persist answers server-side on every screen for intermittent connections and let applicants snap crisp photos of pay stubs with instant readability checks.',
        },
        {
          heading: 'Cut upfront friction using conditional eligibility logic',
          detail:
            'Ask only questions required for the applicant’s actual household scenario and let them submit partial urgent details while supplying remaining docs cleanly later.',
        },
        {
          heading: 'Provide unmistakable confirmation and status visibility',
          detail:
            'Send SMS confirmations with exact next dates and an easy tracking link so families do not call overwhelmed hotlines wondering if their form vanished.',
        },
      ],
      topCandidateSignal:
        'Shows deep inclusive empathy, low-bandwidth pragmatism, and rigorous plain-language content design.',
      commonTrap:
        'Designing a sleek desktop-first Figma layout dependent on heavy animations, PDF scanners, and English idioms.',
    },
    relatedLawIds: ['chunking', 'cognitive-load', 'peak-end-rule'],
  },
  {
    id: 'sr-social-trust-friction',
    company: 'SeniorAll',
    productArea: 'Social · Integrity',
    cardOrgLabel: 'Social · Safety',
    level: 'Staff',
    roleTitle: 'Staff Product Designer',
    roundType: 'Trust & Safety',
    topic: 'Healthy Friction Against Misinformation',
    shortTitle: 'Healthy Friction',
    question:
      'Viral unverified links spread fastest when people reshare headlines without opening them. How would you design thoughtful friction to slow harmful misinformation without censoring speech or ruining casual sharing?',
    scenarioContext:
      'Heavy-handed warning walls trigger backlash and distrust, while zero friction amplifies rapid harm.',
    idealAnswer: {
      thesis:
        'Introduce lightweight, respectful pauses only where signal quality warrants reflection—nudging deliberate judgment while preserving user agency.',
      points: [
        {
          heading: 'Use calibrated "read-before-sharing" gentle nudges',
          detail:
            'When a user taps Share on a link they have not opened, surface a non-blocking one-line prompt ("Want to read this first?") that measurably raises informed sharing.',
        },
        {
          heading: 'Provide neutral source and age context inline',
          detail:
            'Highlight when a viral article is 4 years old or links to an unverified outlet using factual, non-preachy metadata rather than partisan warning labels.',
        },
        {
          heading: 'Tailor friction proportionally to reach and risk',
          detail:
            'Keep private 1-on-1 DMs effortless while adding clear context prompts on mass-forwarded public posts or breaking-emergency topics.',
        },
        {
          heading: 'Measure share regret and informed engagement',
          detail:
            'Track post-prompt deletions, link reads prior to sharing, and appeal fairness alongside platform safety indicators.',
        },
      ],
      topCandidateSignal:
        'Demonstrates nuanced behavioral design, ethical restraint, and systems-level awareness of social incentives.',
      commonTrap:
        'Using alarming red "FAKE NEWS" stamps or silently throttling content with zero transparency to authors.',
    },
    relatedLawIds: ['cognitive-bias', 'selective-attention', 'mental-model'],
  },
  {
    id: 'sr-hrtech-fair-screening',
    company: 'SeniorAll',
    productArea: 'HRTech · Recruiting',
    cardOrgLabel: 'HRTech · Hiring',
    level: 'Senior',
    roleTitle: 'Senior Product Designer',
    roundType: 'Ethical Systems',
    topic: 'Bias-Aware Candidate Screening',
    shortTitle: 'Fair Hiring UX',
    question:
      'Recruiters reviewing 300 applications per role rely on quick scanning habits that amplify unconscious bias toward familiar school names and career gaps. How would you redesign the candidate review experience for fairer, higher-signal hiring?',
    scenarioContext:
      'Hiring managers still need to process pipelines efficiently without drowning in manual rubric paperwork.',
    idealAnswer: {
      thesis:
        'Structure the screening interface around job-relevant evidence first—making objective rubric comparison faster and easier than intuition-based resume skimming.',
      points: [
        {
          heading: 'Lead cards with skills, portfolio proof, and structured answers',
          detail:
            'Elevate role-relevant work samples and criterion tags cleanly while offering an optional anonymized initial-review mode that masks names, photos, and graduation years.',
        },
        {
          heading: 'Embed crisp scorecards directly beside review actions',
          detail:
            'Require brief criteria tagging ("Strong portfolio clarity · Missing B2B scale") before moving candidates to Advance/Archive, keeping review fast via keyboard shortcuts.',
        },
        {
          heading: 'Replace opaque AI "match scores" with inspectable criteria',
          detail:
            'Show exact evidence matched from a resume rather than ranking humans with black-box percentages recruiters blindly obey.',
        },
        {
          heading: 'Track pass-through consistency across cohorts',
          detail:
            'Surface aggregate calibration insights for talent leaders so teams spot inconsistent interviewers or skewed knockout questions early.',
        },
      ],
      topCandidateSignal:
        'Connects thoughtful UX defaults directly to fair, legally sound, efficient human decision-making.',
      commonTrap:
        'Plugging in a black-box "Top 10 Candidates" AI auto-rejector with no transparency or human accountability.',
    },
    relatedLawIds: ['cognitive-bias', 'law-of-proximity', 'chunking'],
  },
  {
    id: 'sr-b2b-multiseat-onboarding',
    company: 'SeniorAll',
    productArea: 'SaaS · Growth',
    cardOrgLabel: 'SaaS · Onboarding',
    level: 'Senior',
    roleTitle: 'Senior Product Designer',
    roundType: 'Product Growth',
    topic: 'Buyer vs. End-User Onboarding',
    shortTitle: 'Team Onboarding',
    question:
      'In your B2B project tool, VPs sign the annual contract, invite 40 employees on Friday, and half the team ignores the app by Monday because it feels empty and irrelevant to their daily role. How do you redesign multi-seat onboarding?',
    scenarioContext:
      'Renewal depends on active cross-functional usage within the first 30 days, not just signed seats.',
    idealAnswer: {
      thesis:
        'Decouple buyer setup from end-user activation—sending every invited teammate directly into a populated, role-relevant live task rather than a blank workspace tour.',
      points: [
        {
          heading: 'Give admins a lightweight "First Win" setup checklist',
          detail:
            'Guide the champion to seed one real project, connect one active integration, and invite a small pilot pod before blasting all 40 seats.',
        },
        {
          heading: 'Deep-link invited users straight to real context',
          detail:
            'Replace generic "Welcome! Watch this 3-minute video" modals with the exact task or mention awaiting their input, sent from a colleague’s real name.',
        },
        {
          heading: 'Personalize views by role without forcing long quizzes',
          detail:
            'Adapt default widgets cleanly for Designers vs. Engineers vs. PMs using invite context and smart role templates.',
        },
        {
          heading: 'Respect existing notification habits during transition',
          detail:
            'Let newcomers receive actionable context inside Slack/email first so early collaboration feels natural before full tool migration.',
        },
      ],
      topCandidateSignal:
        'Understands real B2B adoption physics, multi-persona timing, and value-first activation over tooltip tours.',
      commonTrap:
        'Adding a 12-step spotlight tour over an empty dashboard with dummy lorem-ipsum projects.',
    },
    relatedLawIds: ['paradox-of-the-active-user', 'goal-gradient-effect', 'zeigarnik-effect'],
  },
  {
    id: 'sr-legacy-migration',
    company: 'SeniorAll',
    productArea: 'Productivity · SaaS',
    cardOrgLabel: 'SaaS · Migration',
    level: 'Staff',
    roleTitle: 'Staff Product Designer',
    roundType: 'Product Strategy',
    topic: 'High-Stakes Legacy Redesign',
    shortTitle: 'Legacy Redesign',
    question:
      'You are redesigning a 10-year-old enterprise workflow tool whose visual debt hurts new sales, yet long-time customers rely on deeply memorized workflows and threaten to churn if anything moves. How do you plan the migration?',
    scenarioContext:
      'The redesign must lift new-user trial conversion while maintaining zero spike in churn among top 50 enterprise accounts.',
    idealAnswer: {
      thesis:
        'Deliver visual and structural modernization iteratively alongside parallel opt-in preview lanes—protecting mission-critical workflows through transparent co-design and instant rollback.',
      points: [
        {
          heading: 'Audit actual customer workflows before moving furniture',
          detail:
            'Shadow top enterprise admins to identify sacred muscle-memory paths and undocumented workarounds that analytics clicks miss.',
        },
        {
          heading: 'Launch behind a reversible "Try the new workspace" toggle',
          detail:
            'Let teams test safely on real data, submit contextual feedback in one click, and switch back anytime during the transition window.',
        },
        {
          heading: 'Bridge vocabulary with smart search and redirect cues',
          detail:
            'When settings or actions relocate, show crisp subtle wayfinding ("Moved here from Admin → Billing") and index both old and new names in global search.',
        },
        {
          heading: 'Pair rollout phases with account-level readiness tools',
          detail:
            'Give enterprise IT admins advance preview dates, short role-based transition guides, and dedicated cutover controls before deprecating legacy UI.',
        },
      ],
      topCandidateSignal:
        'Balances craft ambition with commercial empathy, change-management discipline, and measurable rollout safety.',
      commonTrap:
        'Shipping a big-bang "Surprise! Everything moved overnight" launch with a celebratory blog post.',
    },
    relatedLawIds: ['jakobs-law', 'mental-model', 'teslers-law'],
  },
];
