export type MncCompany = 'Microsoft' | 'Google' | 'Meta' | 'Tesla' | 'Nvidia';
export type QuestionBankKey = MncCompany | 'Beginner' | 'SeniorAll';

export interface InterviewAnswerPoint {
  heading: string;
  detail: string;
}

export interface InterviewQuestion {
  id: string;
  company: QuestionBankKey;
  productArea: string;
  cardOrgLabel: string;
  level: string;
  roleTitle: string;
  roundType: string;
  topic: string;
  shortTitle: string;
  question: string;
  scenarioContext: string;
  idealAnswer: {
    thesis: string;
    points: InterviewAnswerPoint[];
    topCandidateSignal: string;
    commonTrap: string;
  };
  relatedLawIds: string[];
}

export const MNC_COMPANIES: MncCompany[] = [
  'Microsoft',
  'Google',
  'Meta',
  'Tesla',
  'Nvidia',
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  // ===================== MICROSOFT (10) =====================
  {
    id: 'ms-teams-notification-calm',
    company: 'Microsoft',
    productArea: 'Microsoft Teams',
    cardOrgLabel: 'Microsoft · Teams',
    level: 'L60',
    roleTitle: 'Product Designer',
    roundType: 'Design Exercise',
    topic: 'Hybrid Focus & Notification Triage',
    shortTitle: 'Teams Focus UX',
    question:
      'Hybrid employees in Microsoft Teams belong to 30+ channels and receive hundreds of pings daily, leading to notification fatigue and missed urgent blockers from their lead. How would you redesign notification triage and focus protection?',
    scenarioContext:
      'Employees currently mute entire channels out of overwhelm—and then miss high-priority launch escalations.',
    idealAnswer: {
      thesis:
        'Treat human attention as a structured budget rather than an unfiltered chronological stream. Separate synchronous urgent interruptions from batched asynchronous digests using clear sender, thread, and calendar context.',
      points: [
        {
          heading: 'Introduce human-meaningful priority tiers by default',
          detail:
            'Automatically elevate direct mentions from close collaborators and active project threads while softly grouping low-urgency channel chatter and reactions into calm digests.',
        },
        {
          heading: 'Design a scannable "Catch Up" triage inbox',
          detail:
            'Group unread activity into "Needs your reply" vs. "FYI updates" so returning from a 2-hour deep-work block takes 60 seconds instead of chasing 14 red badge dots.',
        },
        {
          heading: 'Bridge calendar focus status with sender transparency',
          detail:
            'Suppress non-urgent toast popups during scheduled Focus Time or live screen sharing, while informing senders inline ("In Focus until 2 PM · Notify anyway if urgent").',
        },
        {
          heading: 'Measure attention health alongside response speed',
          detail:
            'Track reductions in hourly context switches, fewer muted core channels, and faster response times on genuinely urgent mentions.',
        },
      ],
      topCandidateSignal:
        'Demonstrates Microsoft’s human-centered workplace empathy—solving deep-work protection without hurting team responsiveness.',
      commonTrap:
        'Adding 20 granular checkboxes buried in Settings that overwhelmed employees never configure.',
    },
    relatedLawIds: ['chunking', 'cognitive-load', 'von-restorff-effect'],
  },
  {
    id: 'ms-copilot-autonomy-boundary',
    company: 'Microsoft',
    productArea: 'M365 Copilot',
    cardOrgLabel: 'Microsoft · Copilot',
    level: 'L62',
    roleTitle: 'Senior Product Designer',
    roundType: 'AI Product Sense',
    topic: 'Copilot Autonomy & Oversight',
    shortTitle: 'Copilot Trust',
    question:
      'You are designing autonomous agent workflows in Microsoft 365 Copilot that can draft client emails, reschedule executive calendars, and update shared Excel forecasts. How do you design the boundary between autonomy and human approval without creating confirmation fatigue?',
    scenarioContext:
      'Enterprise buyers adopt Copilot to save hours weekly, yet a single hallucinated client email or altered budget breaks organizational trust.',
    idealAnswer: {
      thesis:
        'Autonomy must be calibrated by blast radius and reversibility—not a binary switch. Auto-execute reversible internal prep silently with an audit log, while surfacing inspectable one-glance pre-flight previews for external or high-stakes actions.',
      points: [
        {
          heading: 'Classify every action into three clear risk zones',
          detail:
            'Zone 1 (drafting, summarizing, tagging): auto-execute silently. Zone 2 (internal calendar moves, file sorting): execute with an effortless undo bar. Zone 3 (external emails, shared financial edits, permissions): explicit checkpoint approval.',
        },
        {
          heading: 'Replace step-by-step popups with scannable execution plans',
          detail:
            'Show one crisp preview card listing exact recipients, cell diffs, and grounded source documents so users can edit one parameter and approve in a single glance.',
        },
        {
          heading: 'Earn progressive delegation over time',
          detail:
            'Start conservative on unfamiliar workflows, surface transparent citations, and let users promote proven recurring routines into delegated auto-run rules.',
        },
        {
          heading: 'Make auditability and instant rollback first-class',
          detail:
            'Provide deterministic activity trails showing which SharePoint/email sources grounded the decision, paired with one-click reversal.',
        },
      ],
      topCandidateSignal:
        'Frames enterprise AI trust through risk architecture, grounding transparency, and organizational accountability rather than surface chat polish.',
      commonTrap:
        'Forcing modal confirmations on every tiny step (destroying productivity) or displaying vague "92% confidence" scores users cannot act on.',
    },
    relatedLawIds: ['mental-model', 'teslers-law', 'peak-end-rule'],
  },
  {
    id: 'ms-azure-rbac-architecture',
    company: 'Microsoft',
    productArea: 'Microsoft Azure',
    cardOrgLabel: 'Microsoft · Azure',
    level: 'L63',
    roleTitle: 'Senior Product Designer',
    roundType: 'Enterprise Systems & IA',
    topic: 'Cloud RBAC & Blast Radius',
    shortTitle: 'Azure RBAC IA',
    question:
      'Enterprise cloud admins in Microsoft Azure manage 50+ granular role-based permissions cascading across tenants, subscriptions, and resource groups—frequently causing accidental lockouts or over-privileged access leaks. How do you redesign this permission experience?',
    scenarioContext:
      'Fortune 500 security teams require strict least-privilege compliance; you cannot simplify away granular control.',
    idealAnswer: {
      thesis:
        'Admins think in concrete human scenarios ("Can Priya deploy to staging?"), not 50-row boolean matrices. Keep the policy engine expressive underneath while leading with legible role archetypes, inheritance tracing, and live blast-radius previews.',
      points: [
        {
          heading: 'Lead with 4 opinionated role presets; nest custom policies cleanly',
          detail:
            'Cover 90% of assignments with crystal-clear archetypes (Reader, Contributor, Operator, Owner) written in plain capability statements, reserving custom role builders for explicit advanced creation.',
        },
        {
          heading: 'Make inheritance and "Effective Access" immediately inspectable',
          detail:
            'Clearly trace which parent group or subscription granted or denied a permission, and embed a "View access as [User]" simulator so admins verify real outcomes before saving.',
        },
        {
          heading: 'Show explicit blast-radius summaries before high-risk saves',
          detail:
            'Surface human impact counts prior to committing changes: "Grants write access to 18 production clusters" or "Revokes deployment access for 6 active engineers."',
        },
        {
          heading: 'Encourage just-in-time elevated access by default',
          detail:
            'Build time-bound elevation (e.g., 4-hour incident access with automatic expiry) straight into the primary assignment flow to prevent permanent privilege creep.',
        },
      ],
      topCandidateSignal:
        'Demonstrates deep enterprise systems thinking—solving complex B2B error prevention through inspectability and mental-model clarity.',
      commonTrap:
        'Just reorganizing 50 checkboxes into cleaner accordion groups without solving cascading inheritance confusion.',
    },
    relatedLawIds: ['mental-model', 'law-of-common-region', 'teslers-law'],
  },
  {
    id: 'ms-excel-legacy-power-users',
    company: 'Microsoft',
    productArea: 'Microsoft Excel',
    cardOrgLabel: 'Microsoft · Excel',
    level: 'L63',
    roleTitle: 'Senior Product Designer',
    roundType: 'Product Strategy',
    topic: 'Simplifying Power-User Chrome',
    shortTitle: 'Excel Ribbon UX',
    question:
      'Only 5% of Microsoft Excel users touch deep Ribbon tabs like Power Query and Data Modeling, yet those 5% are your loudest enterprise champions driving 35% of ARR. Meanwhile, new-user activation is falling because the workspace feels overwhelming. How do you redesign for simplicity without causing an enterprise revolt?',
    scenarioContext:
      'Financial analysts depend on 15-year-old Alt-key shortcuts and exact toolbar muscle memory to operate at high speed.',
    idealAnswer: {
      thesis:
        'Simplicity never means stripping capability—it means structuring progressive disclosure so beginners encounter a calm default path while power users retain zero-compromise keyboard speed and density.',
      points: [
        {
          heading: 'Treat expert muscle memory as a non-negotiable invariant',
          detail:
            'Preserve legacy keyboard chord sequences untouched, and offer an instant "Dense / Classic Ribbon" workspace preference alongside a fast universal command palette.',
        },
        {
          heading: 'Reveal specialized tools contextually on structured selection',
          detail:
            'Open on a clean, uncluttered primary bar for the 95%, and surface contextual pivot, formula-audit, or Power Query panels smoothly when a user selects a table or external data query.',
        },
        {
          heading: 'Co-design and benchmark task speed with enterprise champions',
          detail:
            'Run early opt-in flights with power analysts, instrumenting completion time on real financial models to validate zero speed regression before broad rollout.',
        },
        {
          heading: 'Solve novice activation through goal-matched live workbooks',
          detail:
            'Eliminate blank-grid intimidation with interactive starter templates rather than dumbing down Excel’s ceiling.',
        },
      ],
      topCandidateSignal:
        'Balances Tesler’s Law, enterprise revenue realities, and expert ergonomics with thoughtful change-management execution.',
      commonTrap:
        'Assuming "only 5% click it, so hide or remove it" or proposing two completely separate codebases for Lite vs. Pro Excel.',
    },
    relatedLawIds: ['teslers-law', 'pareto-principle', 'hicks-law'],
  },
  {
    id: 'ms-fluent-design-system-scale',
    company: 'Microsoft',
    productArea: 'Fluent System',
    cardOrgLabel: 'Microsoft · Fluent',
    level: 'L64',
    roleTitle: 'Principal Product Designer',
    roundType: 'Design Systems & Org',
    topic: 'Unifying Fluent Across Suites',
    shortTitle: 'Fluent at Scale',
    question:
      'Across Microsoft’s portfolio (M365, Azure, GitHub, Windows, LinkedIn), teams ship on different stacks, cadences, and brand dialects. How would you lead a Fluent 2 convergence strategy without freezing squad velocity or flattening each product’s distinct identity?',
    scenarioContext:
      'Engineering VPs will reject a stop-the-world rewrite, while enterprise customers expect coherent navigation, theming, and accessibility across apps.',
    idealAnswer: {
      thesis:
        'Unify from the outside in on accessibility, semantic design tokens, and cross-product seams—not by forcing distinct products into sterile visual clones.',
      points: [
        {
          heading: 'Standardize universal foundations while respecting domain dialects',
          detail:
            'Lock down semantic tokens (contrast, spacing rhythm, high-contrast/dark modes, focus rings) and WCAG AA/AAA keyboard primitives while letting Azure stay data-dense and Windows stay spatial.',
        },
        {
          heading: 'Execute a strangler-fig migration tied to active roadmaps',
          detail:
            'Never ask squads to pause features for a rewrite. Require net-new surfaces and high-traffic shared workflows (auth, app switcher, billing, settings) to adopt unified components first.',
        },
        {
          heading: 'Run federated governance instead of a central bottleneck',
          detail:
            'Maintain core primitives centrally while empowering product-embedded designers and engineers to co-own domain patterns through lightweight RFCs.',
        },
        {
          heading: 'Sell systems investment via engineering velocity & compliance ROI',
          detail:
            'Quantify reduced accessibility bug backlogs, faster UI shipping times, and lower duplicate maintenance to earn durable VP engineering sponsorship.',
        },
      ],
      topCandidateSignal:
        'Operates with Principal-level organizational pragmatism—connecting design systems directly to engineering leverage and enterprise customer cohesion.',
      commonTrap:
        'Mandating a strict central approval gate or a 6-month Figma-and-code rewrite before shipping customer value.',
    },
    relatedLawIds: ['jakobs-law', 'law-of-similarity', 'pareto-principle'],
  },
  {
    id: 'ms-windows-privacy-recall-trust',
    company: 'Microsoft',
    productArea: 'Windows 11',
    cardOrgLabel: 'Microsoft · Windows',
    level: 'L62',
    roleTitle: 'Senior Product Designer',
    roundType: 'Privacy & Trust UX',
    topic: 'OS-Level AI Privacy Controls',
    shortTitle: 'Windows AI Trust',
    question:
      'You are designing an on-device Windows 11 semantic memory feature that lets users search anything they previously saw on screen. Privacy backlash is high because people fear silent background capture of banking, health, or private chats. How do you design trust, consent, and control from first boot?',
    scenarioContext:
      'Power users love instant visual recall, yet default opt-in or opaque capture indicators spark immediate distrust.',
    idealAnswer: {
      thesis:
        'OS-level trust is won through explicit opt-in, visible real-time status, and effortless exclusion—never buried toggles. Users adopt ambient AI only when they feel 100% sovereign over what is remembered and what is never touched.',
      points: [
        {
          heading: 'Make activation explicitly opt-in with plain-English value exchange',
          detail:
            'Explain clearly during setup that data stays encrypted locally on-device, never trains cloud models, and requires Windows Hello biometric unlock—with an equally prominent "Keep Off" choice.',
        },
        {
          heading: 'Provide unmistakable ambient status and instant one-click pause',
          detail:
            'Show a quiet, always-reachable taskbar indicator when capture is active so users can pause capture, wipe the last hour, or exclude the active window in two seconds.',
        },
        {
          heading: 'Ship smart privacy-first automatic exclusions by default',
          detail:
            'Automatically skip InPrivate browser windows, password managers, DRM content, and sensitive banking/credential fields out of the box—and visibly confirm "Paused · Private window detected."',
        },
        {
          heading: 'Make timeline inspection and deletion painless',
          detail:
            'Let users scrub, filter by app/website, and permanently purge slices with crisp confirmation so memory never feels like an uncontrollable black box.',
        },
      ],
      topCandidateSignal:
        'Treats privacy and human agency as foundational UX craft—directly anticipating real-world security and brand trust risks.',
      commonTrap:
        'Defaulting the feature ON with a dense legal paragraph and hiding delete controls four layers deep in Windows Settings.',
    },
    relatedLawIds: ['mental-model', 'chunking', 'peak-end-rule'],
  },
  {
    id: 'ms-teams-inclusive-meetings',
    company: 'Microsoft',
    productArea: 'Microsoft Teams',
    cardOrgLabel: 'Microsoft · Teams',
    level: 'L61',
    roleTitle: 'Product Designer II',
    roundType: 'Inclusive Design',
    topic: 'Inclusive Live Meetings',
    shortTitle: 'Inclusive Meetings',
    question:
      'Microsoft deeply values Inclusive Design ("Solve for one, extend to many"). How would you redesign Microsoft Teams live meetings so deaf/hard-of-hearing, neurodivergent, and non-native English participants contribute as effortlessly as native speakers in fast-paced meetings?',
    scenarioContext:
      'In fast group calls, rapid cross-talk makes live captions unreadable and leaves quieter or remote participants unable to jump into the conversation.',
    idealAnswer: {
      thesis:
        'Solve the structural pacing and attribution barriers of live calls—not just bolting on subtitles. Clear speaker identification, turn-taking equity, and asynchronous catch-up elevate the meeting for everyone, including people joining from noisy airports.',
      points: [
        {
          heading: 'Redesign live captions for readability, attribution, and pace',
          detail:
            'Anchor captions cleanly without covering shared slides, pair clear speaker avatars with real-time translation options, and allow a scrollable 2-minute live transcript buffer so nobody misses a fast phrase.',
        },
        {
          heading: 'Create equitable, low-anxiety turn-taking affordances',
          detail:
            'Upgrade "Raise Hand" into a visible, ordered speaker queue paired with lightweight non-verbal cues ("Agree," "Follow-up question") so neurodivergent or non-native participants don’t have to interrupt aggressively to be heard.',
        },
        {
          heading: 'Design sensory-calm modes for cognitive overload',
          detail:
            'Offer a one-click Focus View that pins only the active speaker + interpreter/slides while softening moving video tiles and noisy reaction bursts.',
        },
        {
          heading: 'Validate with assistive-tech users early, not as a late QA check',
          detail:
            'Co-design with deaf, screen-reader, and ADHD participants, testing full keyboard navigation, screen-reader announcement pacing, and real multi-speaker overlap.',
        },
      ],
      topCandidateSignal:
        'Embodies Microsoft’s Inclusive Design methodology—demonstrating how designing for permanent and situational disabilities makes the core product dramatically better for all.',
      commonTrap:
        'Reducing accessibility to merely checking color contrast ratios and turning on basic auto-captions.',
    },
    relatedLawIds: ['cognitive-load', 'selective-attention', 'law-of-proximity'],
  },
  {
    id: 'ms-outlook-focused-inbox-trust',
    company: 'Microsoft',
    productArea: 'Microsoft Outlook',
    cardOrgLabel: 'Microsoft · Outlook',
    level: 'L61',
    roleTitle: 'Product Designer II',
    roundType: 'App Critique & Metrics',
    topic: 'Smart Triage & False Negatives',
    shortTitle: 'Outlook Triage',
    question:
      'Microsoft Outlook’s Focused Inbox uses ML to separate important mail from "Other," yet 38% of enterprise users turn it off because they once missed a critical invoice or recruiter email routed to Other. How do you redesign ML email triage to rebuild confidence?',
    scenarioContext:
      'A single costly false negative permanently breaks trust in automated inbox sorting, even if the model is 97% accurate.',
    idealAnswer: {
      thesis:
        'Users abandon opaque sorting algorithms because one silent miss is far costlier than ten spam emails. Make sorting boundaries legible, surface uncertain edge cases transparently, and turn quick corrections into instant visible learning.',
      points: [
        {
          heading: 'Expose a calm "Review uncertain" bridge instead of black-box hiding',
          detail:
            'Rather than burying borderline messages silently in Other, show a crisp 1-line inline summary ("3 new senders in Other · Invoice from Acme") so users verify exceptions in two seconds without tab-switching anxiety.',
        },
        {
          heading: 'Explain why a message landed where it did and make training 1-tap',
          detail:
            'Pair clean inline feedback ("Move to Focused · Always prioritize Acme") with immediate confirmation so users feel direct ownership over the model’s behavior.',
        },
        {
          heading: 'Design high-precision signal detection for critical domains',
          detail:
            'Partner with ML engineers to bias recall heavily toward never demoting receipts, calendar invites, travel confirmations, security codes, or replies from first-time human senders.',
        },
        {
          heading: 'Track opt-out rate and "rescue from Other" rate as primary KPIs',
          detail:
            'Measure how rarely users have to hunt in Other and 90-day retention of Focused Inbox rather than just raw classifier precision.',
        },
      ],
      topCandidateSignal:
        'Understands asymmetric error costs in ML UX—where a single false negative outweighs dozens of true positives.',
      commonTrap:
        'Blaming the ML team to "improve model accuracy from 97% to 99%" without designing the human safety net for the remaining 1%.',
    },
    relatedLawIds: ['mental-model', 'peak-end-rule', 'cognitive-bias'],
  },
  {
    id: 'ms-loop-multiplayer-components',
    company: 'Microsoft',
    productArea: 'Microsoft Loop',
    cardOrgLabel: 'Microsoft · Loop',
    level: 'L63',
    roleTitle: 'Senior Product Designer',
    roundType: 'Systems & Collaboration',
    topic: 'Cross-App Live Components',
    shortTitle: 'Loop Live Sync',
    question:
      'Microsoft Loop lets a live table or task list stay synced simultaneously inside a Teams chat, an Outlook email, and a Word doc. Users get anxious about who can see edits, where the "source of truth" lives, and accidentally editing finalized content. How do you design clarity into distributed multiplayer objects?',
    scenarioContext:
      'People are used to static copy-paste; live-synced embeds across apps break their traditional mental model of files.',
    idealAnswer: {
      thesis:
        'Distributed live components fail when users lose track of boundaries. Make live-sync scope, audience visibility, and safe version checkpoints immediately legible right on the component frame without bloating the host document.',
      points: [
        {
          heading: 'Communicate "live vs. static" unmistakably at a glance',
          detail:
            'Give synced Loop blocks a calm, consistent container cue showing live sync status and active surfaces ("Synced in 3 places · 4 people can edit") so nobody is surprised when an email table updates.',
        },
        {
          heading: 'Make audience & permission drift transparent before pasting',
          detail:
            'When a user pastes a Loop table into an email with external recipients, surface an inline guard ("2 recipients don’t have access · Grant view access or paste static snapshot") rather than sending broken frames.',
        },
        {
          heading: 'Provide instant "Freeze / Snapshot" and safe revision history',
          detail:
            'Let authors convert a live block into a locked final snapshot for executive sign-off, and inspect per-cell edit history cleanly right in place.',
        },
        {
          heading: 'Preserve calm focus during simultaneous edits',
          detail:
            'Keep collaborator presence subtle inside embedded emails/chats and support lightweight draft/comment handoffs before publishing changes.',
        },
      ],
      topCandidateSignal:
        'Solves a genuinely novel Microsoft mental-model problem (transclusion across apps) with crisp boundary and permission clarity.',
      commonTrap:
        'Treating Loop like a standalone Notion clone and ignoring the cross-app anxiety of pasting live tables inside Outlook emails.',
    },
    relatedLawIds: ['mental-model', 'law-of-common-region', 'cognitive-load'],
  },
  {
    id: 'ms-github-ai-code-review',
    company: 'Microsoft',
    productArea: 'GitHub',
    cardOrgLabel: 'Microsoft · GitHub',
    level: 'L62',
    roleTitle: 'Senior Product Designer',
    roundType: 'Developer UX & Craft',
    topic: 'AI Code Review & Signal Noise',
    shortTitle: 'GitHub Copilot PR',
    question:
      'You are designing GitHub Copilot Pull Request Reviews. Engineers ignore automated review comments when the bot leaves 15 nitpicky style suggestions per PR, yet miss subtle security bugs hidden at comment #11. How do you design high-signal AI code reviews engineers actually respect?',
    scenarioContext:
      'Senior engineers value speed and precision; noisy AI bots get disabled across entire repositories within a week.',
    idealAnswer: {
      thesis:
        'In developer tools, signal-to-noise ratio IS trust. Suppress stylistic nitpicks aggressively, rank findings strictly by severity (security/correctness first), and make verified fixes one-click inspectable diffs.',
      points: [
        {
          heading: 'Enforce a strict severity ceiling and concise inline footprint',
          detail:
            'Surface only high-confidence correctness, concurrency, or security issues inline on the diff—folding minor readability hints into an optional collapsed summary so PR threads stay clean for human discussion.',
        },
        {
          heading: 'Show concrete evidence and one-click verifiable suggestions',
          detail:
            'Pair every flagged bug with a crisp 2-line explanation of the exact failure path plus a clean, copyable/committable code diff block that respects repo linting conventions.',
        },
        {
          heading: 'Give engineering teams fast repo-level calibration',
          detail:
            'Let reviewers mark false positives ("Not relevant in this repo") in one click to tune future noise down without leaving the PR screen.',
        },
        {
          heading: 'Measure suggestion acceptance rate, not total comments posted',
          detail:
            'Optimize for high commit-acceptance ratio and low comment-dismissal rate rather than vanity volume of AI comments.',
        },
      ],
      topCandidateSignal:
        'Understands developer skepticism, high-craft technical ergonomics, and signal-to-noise discipline.',
      commonTrap:
        'Designing verbose multi-paragraph AI explanations on every file that drown out human peer reviewers.',
    },
    relatedLawIds: ['von-restorff-effect', 'occams-razor', 'selective-attention'],
  },

  // ===================== GOOGLE (6) =====================
  {
    id: 'google-maps-disruption',
    company: 'Google',
    productArea: 'Google Maps',
    cardOrgLabel: 'Google · Maps',
    level: 'L4',
    roleTitle: 'Product Designer',
    roundType: 'Interaction & Craft',
    topic: 'Live Transit Rerouting',
    shortTitle: 'Maps Rerouting',
    question:
      'You are a Product Designer on Google Maps. A commuter’s train is suddenly canceled mid-journey while they are walking in a crowded station holding a bag in one hand. How do you design the real-time disruption alert and one-handed rerouting flow?',
    scenarioContext:
      'Users panic when schedules break; dense comparison tables cause missed backup buses within 90 seconds.',
    idealAnswer: {
      thesis:
        'Under time-critical physical stress, eliminate multi-route comparison paralysis. Surface one decisive "best recovery route" immediately at thumb reach while keeping alternative trade-offs one lightweight swipe away.',
      points: [
        {
          heading: 'Lead with actionable clarity, not raw delay telemetry',
          detail:
            'Replace dense red warning banners with a calm, high-contrast bottom card: "Train canceled · Bus 42 leaves in 4 min from Exit B" paired with a single primary "Switch route" CTA sized for thumb reach.',
        },
        {
          heading: 'Design for glanceability and walking ergonomics',
          detail:
            'Use clear spatial direction cues (compass/AR arrow or unmistakable exit label) and haptic confirmation so users don’t have to stare at dense map labels while navigating stairs.',
        },
        {
          heading: 'Preserve fallback transparency without crowding the screen',
          detail:
            'Show 2 secondary options collapsed cleanly beneath the fold (e.g., Wait 18m for next train vs. Rideshare estimate) so cautious commuters still feel in control.',
        },
        {
          heading: 'Handle underground signal loss gracefully',
          detail:
            'Cache the immediate next 3 walking turns and station exit instructions locally so guidance never blanks out inside subway tunnels.',
        },
      ],
      topCandidateSignal:
        'Designs around real physical ergonomics (one-handed grip, walking pace, tunnel connectivity) and strict visual hierarchy.',
      commonTrap:
        'Showing 5 competing reroute cards with detailed transit breakdowns that take 30 seconds to read while the commuter misses the bus.',
    },
    relatedLawIds: ['fitts-law', 'hicks-law', 'cognitive-load'],
  },
  {
    id: 'google-docs-gemini-collab',
    company: 'Google',
    productArea: 'Google Workspace',
    cardOrgLabel: 'Google · Docs',
    level: 'L5',
    roleTitle: 'Senior Product Designer',
    roundType: 'AI Product Sense',
    topic: 'Collaborative AI Canvas',
    shortTitle: 'Docs + Gemini UX',
    question:
      'You are designing inline Gemini drafting and rewriting controls inside Google Docs while five teammates are actively editing the same document. How do you preserve authorship trust, live cursor clarity, and calm writing flow without turning the editor into a noisy prompt box?',
    scenarioContext:
      'Writers complain that floating AI toolbars interrupt flow, and collaborators cannot tell whether a paragraph was human-written or AI-generated.',
    idealAnswer: {
      thesis:
        'AI in a collaborative document should behave like a quiet, inspectable co-editor—never an intrusive popup. Anchor AI actions on explicit user selection and render edits as reviewable suggestions rather than silent overwrites.',
      points: [
        {
          heading: 'Keep the writing canvas calm until intent is signaled',
          detail:
            'Suppress unsolicited floating sparkles over every blank line. Reveal subtle contextual entry points on highlighted text or via a quiet margin trigger so focused writing stays uninterrupted.',
        },
        {
          heading: 'Make AI revisions visually distinct in multiplayer mode',
          detail:
            'Show a soft temporary drafting boundary visible to teammates so nobody edits on top of a streaming generation, then land changes as trackable suggestions with clear attribution.',
        },
        {
          heading: 'Support surgical refinement instead of full regeneration',
          detail:
            'Offer lightweight inline refinements (tighten, clarify tone, cite linked doc) with instant diff preview and single-click undo rather than forcing multi-turn chat conversations.',
        },
        {
          heading: 'Measure accepted retention, not raw AI trigger clicks',
          detail:
            'Track the percentage of AI-inserted text that survives 24 hours later alongside collaborative undo rate and editor focus time.',
        },
      ],
      topCandidateSignal:
        'Solves the social and multiplayer tension of AI in shared workspaces—protecting writing flow and human accountability.',
      commonTrap:
        'Slapping a persistent right-hand chatbot sidebar onto Docs without considering multiplayer cursor collisions.',
    },
    relatedLawIds: ['flow', 'mental-model', 'cognitive-load'],
  },
  {
    id: 'google-search-ai-latency',
    company: 'Google',
    productArea: 'Google Search',
    cardOrgLabel: 'Google · Search',
    level: 'L6',
    roleTitle: 'Staff Product Designer',
    roundType: 'Systems & Latency UX',
    topic: 'Probabilistic Search UX',
    shortTitle: 'Search Latency',
    question:
      'As a Staff Product Designer on Google Search, classic results return in under 150ms while synthesized AI overviews take 3–8 seconds and vary in confidence. How do you design a unified results page that preserves sub-second trust, zero layout shift, and seamless source verification?',
    scenarioContext:
      'Users hate when the page jumps down right as they tap the first link, yet they also abandon slow blank skeletons.',
    idealAnswer: {
      thesis:
        'Never hijack an already-usable deterministic interface with late-arriving probabilistic content. Reserve deterministic geometry or progressive opt-in anchoring so fast navigational users are never disrupted while exploratory users get verifiable synthesis.',
      points: [
        {
          heading: 'Route by query intent before rendering',
          detail:
            'For navigational or single-fact queries, keep instant deterministic results front and center with zero AI delay. Trigger synthesized overviews only when multi-source complexity justifies a few seconds.',
        },
        {
          heading: 'Eliminate cumulative layout shift ruthlessly',
          detail:
            'Reserve a crisp, predictable container or dock the overview smoothly on intent—never pushing clickable links down mid-tap.',
        },
        {
          heading: 'Design citation verification as a first-class interaction',
          detail:
            'Pair every synthesized claim with inline, hoverable source cards showing publication date and excerpt highlight so users can inspect sources without losing their place.',
        },
        {
          heading: 'Balance speed and depth metrics across cohorts',
          detail:
            'Track misclick/rage-click rate from layout shift, source click-through health, and task abandonment alongside answer satisfaction.',
        },
      ],
      topCandidateSignal:
        'Bridges perceptual latency psychology (Doherty Threshold), front-end layout stability, and epistemic trust at web scale.',
      commonTrap:
        'Designing a sleek skeleton shimmer without addressing layout shift on fast links or how users verify uncertain answers.',
    },
    relatedLawIds: ['doherty-threshold', 'fitts-law', 'selective-attention'],
  },
  {
    id: 'google-youtube-cross-surface',
    company: 'Google',
    productArea: 'YouTube',
    cardOrgLabel: 'Google · YouTube',
    level: 'L6',
    roleTitle: 'Staff Product Designer',
    roundType: 'Ecosystem Design',
    topic: 'Multi-Surface Video UX',
    shortTitle: 'YouTube TV/Mobile',
    question:
      'YouTube usage on living-room TVs is growing faster than mobile, yet commenting, creator shopping, and playlist curation feel painfully clunky with a 4-way TV remote. How do you design a unified cross-device experience without bloating the TV interface?',
    scenarioContext:
      'Stakeholders keep requesting "100% mobile feature parity on TV" to hit engagement and commerce KPIs.',
    idealAnswer: {
      thesis:
        'Stop forcing lean-forward mobile interactions onto a 10-foot lean-back screen. Treat the TV as the effortless shared cinema stage and the user’s phone as the silent companion controller for high-precision interactions.',
      points: [
        {
          heading: 'Design for physical posture and D-pad ergonomics',
          detail:
            'Keep TV navigation anchored on large, predictable horizontal shelves and minimal depth levels so every action takes 1–3 directional clicks without on-screen keyboard torture.',
        },
        {
          heading: 'Use seamless companion-device handoff for complex tasks',
          detail:
            'When a viewer wants to read comments, buy featured gear, or curate playlists while watching on TV, surface a quiet, instant phone-sync prompt rather than cramming dense drawers over the video.',
        },
        {
          heading: 'Adapt social and monetization pacing to shared rooms',
          detail:
            'Living-room TVs are often watched with family—keep account switching fast, personalize gently, and avoid intrusive overlays.',
        },
        {
          heading: 'Reframe parity metrics around household session completion',
          detail:
            'Measure combined TV + companion-phone engagement and long-term living-room retention instead of forcing raw TV-remote comment clicks.',
        },
      ],
      topCandidateSignal:
        'Distinguishes conceptual consistency from literal feature parity, turning two devices into one cohesive interaction model.',
      commonTrap:
        'Designing a miniature mobile sidebar on the right edge of the TV screen that requires 14 remote clicks to navigate.',
    },
    relatedLawIds: ['mental-model', 'fitts-law', 'occams-razor'],
  },
  {
    id: 'google-ecosystem-language',
    company: 'Google',
    productArea: 'Google Ecosystem',
    cardOrgLabel: 'Google · Workspace',
    level: 'L7',
    roleTitle: 'Principal Product Designer',
    roundType: 'Org Vision & Systems',
    topic: 'Cross-App Design Language',
    shortTitle: 'Ecosystem System',
    question:
      'As a Principal Product Designer overseeing 12 flagship Google apps (Gmail, Calendar, Drive, Meet, Docs, Chat), each VP owns distinct OKRs and ships independent navigation experiments. How do you establish a coherent cross-product interaction model without becoming a bureaucratic bottleneck?',
    scenarioContext:
      'Enterprise Workspace customers complain that switching between apps feels like using five unrelated vendors.',
    idealAnswer: {
      thesis:
        'Standardize the seams users cross every five minutes; leave product-specific canvases free to innovate. Pair a lean architectural contract with shared production code primitives so coherence is the fastest path to ship.',
      points: [
        {
          heading: 'Define strict invariants vs. flexible domain zones',
          detail:
            'Lock down the shared outer shell—app switcher, search bar semantics, account identity, notifications, and sharing modal—while giving individual teams full latitude inside their core creation canvas.',
        },
        {
          heading: 'Ship federated reference code, not PDF guidelines',
          detail:
            'Static Figma decks fail at Google scale. Co-fund a cross-org shell & token library with Staff Engineers so adopting unified navigation saves squads engineering quarters.',
        },
        {
          heading: 'Align VP incentives with suite-level customer telemetry',
          detail:
            'Instrument cross-app journey completion (email → meeting → shared doc) and tie suite NPS and enterprise renewal health into quarterly executive reviews.',
        },
        {
          heading: 'Run high-trust federated design council reviews',
          detail:
            'Embed Principal/Staff peers from each product area into shared pattern stewardship so teams co-author standards instead of feeling policed.',
        },
      ],
      topCandidateSignal:
        'Operates effortlessly at organizational and architectural altitude—balancing autonomy, engineering leverage, and customer-visible unity.',
      commonTrap:
        'Proposing a strict central design approval gate that slows down 12 orgs and gets bypassed within two quarters.',
    },
    relatedLawIds: ['jakobs-law', 'law-of-similarity', 'pareto-principle'],
  },
  {
    id: 'google-android-personalization-ia',
    company: 'Google',
    productArea: 'Android & Pixel',
    cardOrgLabel: 'Google · Android',
    level: 'L5',
    roleTitle: 'Senior Product Designer',
    roundType: 'IA & Cognition',
    topic: 'ML Personalization vs. Memory',
    shortTitle: 'Spatial Memory IA',
    question:
      'Machine learning can dynamically reorder Android quick settings, home-screen suggestions, and navigation shortcuts based on predicted intent. Where do you draw the line between adaptive personalization and stable spatial memory?',
    scenarioContext:
      '14-day tests showed a +6% click-through lift on adaptive menus, yet qualitative sessions reveal users saying they can never find where anything moved.',
    idealAnswer: {
      thesis:
        'Never move structural landmarks beneath a user’s thumb. Keep primary navigation and core controls spatially invariant to protect motor memory, and confine ML adaptation strictly to clearly bounded suggestion zones.',
      points: [
        {
          heading: 'Anchor the skeleton; personalize only bounded discovery slots',
          detail:
            'Users build sub-second spatial memory for persistent tiles within days. Shifting them forces conscious visual scanning every unlock, raising cognitive load even when short-term CTR rises.',
        },
        {
          heading: 'Signal dynamic vs. fixed regions unambiguously',
          detail:
            'Give adaptive slots a quiet, consistent visual boundary ("Suggested now") while guaranteeing that pinned tiles and primary nav never move unless the user drags them.',
        },
        {
          heading: 'Challenge CTR as a navigation quality metric',
          detail:
            'Pair CTR with time-to-target, mis-tap rate, backtrack frequency, and 60-day retention to uncover hidden navigation friction.',
        },
        {
          heading: 'Offer instant pinning and one-tap dismissal',
          detail:
            'Let users lock helpful predictions into permanent slots or turn adaptation off effortlessly.',
        },
      ],
      topCandidateSignal:
        'Applies spatial cognition deeply and challenges misleading local ML optimization metrics.',
      commonTrap:
        'Letting algorithms reshuffle primary controls purely because short-term clicks went up.',
    },
    relatedLawIds: ['serial-position-effect', 'working-memory', 'mental-model'],
  },

  // ===================== META (6) =====================
  {
    id: 'meta-instagram-creator-editing',
    company: 'Meta',
    productArea: 'Instagram Reels',
    cardOrgLabel: 'Meta · Instagram',
    level: 'IC4',
    roleTitle: 'Product Designer',
    roundType: 'Product Execution',
    topic: 'Mobile Creator Editing',
    shortTitle: 'Reels Editing UX',
    question:
      'You are a Product Designer on Instagram Reels. First-time creators drop off during video trimming and audio syncing because the timeline feels intimidating, while pro creators say simplified controls are too limiting. How do you design the editing canvas for both?',
    scenarioContext:
      '48% of new creators abandon draft creation before publishing their first edited clip.',
    idealAnswer: {
      thesis:
        'Progressive disclosure in creation tools starts with an effortless, opinionated first draft and reveals precision timeline tools smoothly when the creator leans in.',
      points: [
        {
          heading: 'Lead with direct, forgiving clip manipulation',
          detail:
            'Open on a clean, full-bleed preview with automatic beat-synced cut suggestions and large thumb-friendly trim handles so beginners get a publishable clip in 20 seconds.',
        },
        {
          heading: 'Layer precision multi-track controls one gesture deeper',
          detail:
            'Provide an unmistakable "Expand timeline" toggle or pinch-to-zoom gesture that reveals frame-accurate scrubbing, keyframe audio ducking, and layered text tracks for pro creators.',
        },
        {
          heading: 'Make experimentation risk-free with instant undo/compare',
          detail:
            'Beginners freeze out of fear of ruining their footage. Keep persistent one-tap undo and non-destructive clip trimming visible without cluttering the viewport.',
        },
        {
          heading: 'Track draft-to-publish rate segmented by creator tenure',
          detail:
            'Verify that first-time publish completion rises while pro-creator edit session depth and export quality remain strong.',
        },
      ],
      topCandidateSignal:
        'Balances beginner time-to-magic with pro-creator ceiling using gesture-native progressive disclosure.',
      commonTrap:
        'Hiding every advanced control behind tiny unlabeled icons or building a rigid template wizard that strips creative control.',
    },
    relatedLawIds: ['teslers-law', 'fitts-law', 'goal-gradient-effect'],
  },
  {
    id: 'meta-whatsapp-emerging-markets',
    company: 'Meta',
    productArea: 'WhatsApp',
    cardOrgLabel: 'Meta · WhatsApp',
    level: 'IC5',
    roleTitle: 'Senior Product Designer',
    roundType: 'Inclusive Product Design',
    topic: 'Global Messaging & Pay',
    shortTitle: 'WhatsApp Global',
    question:
      'You are designing WhatsApp Payments and business discovery for emerging markets where users rely on 2GB RAM Android phones, intermittent 3G connections, shared family devices, and varied literacy levels. How does this reshape your core interaction architecture?',
    scenarioContext:
      'Engineering maintains a single global codebase across flagship iOS users and entry-level Android devices.',
    idealAnswer: {
      thesis:
        'Constraint-driven architecture makes the global product stronger everywhere. Design deterministic payment certainty on flaky networks, voice-friendly comprehension, and quick privacy protection for shared household phones.',
      points: [
        {
          heading: 'Eliminate financial ambiguity on intermittent 3G',
          detail:
            'Never leave users staring at an infinite spinner while moving money. Use idempotent local transaction queues, unmistakable pending vs. settled receipt states, and offline confirmation fallbacks to prevent double-sends.',
        },
        {
          heading: 'Design beyond text-heavy literacy assumptions',
          detail:
            'Pair plain, locally validated terminology with clear visual hierarchy, audio read-back options for transaction amounts, and layouts engineered for 40% multilingual text expansion and RTL scripts.',
        },
        {
          heading: 'Protect personal financial privacy on shared phones',
          detail:
            'Allow one-tap balance masking and unobtrusive PIN verification scoped strictly to money movement without forcing cumbersome full-app sign-outs.',
        },
        {
          heading: 'Use progressive enhancement inside one codebase',
          detail:
            'Build a crisp, vector-first, minimal-DOM baseline that stays instant on low-RAM Androids while layering richer media conditionally on capable networks.',
        },
      ],
      topCandidateSignal:
        'Connects real socio-technical realities (financial anxiety, shared phones, RAM budgets) directly to interaction states and engineering architecture.',
      commonTrap:
        'Treating global design as merely translating copy and compressing thumbnail images.',
    },
    relatedLawIds: ['postels-law', 'cognitive-load', 'law-of-pragnanz'],
  },
  {
    id: 'meta-feed-engagement-drop',
    company: 'Meta',
    productArea: 'Instagram Feed',
    cardOrgLabel: 'Meta · Feed',
    level: 'IC5',
    roleTitle: 'Senior Product Designer',
    roundType: 'App Critique & Data',
    topic: 'Redesign Metric Drop',
    shortTitle: 'Feed Diagnostics',
    question:
      'Two weeks after shipping a cleaner, minimalist redesign of a high-frequency Meta consumer feed that scored 94% in usability labs, daily sessions drop 12% and time-to-first-interaction slows down. How do you diagnose whether this is novelty aversion or a genuine design regression?',
    scenarioContext:
      'Leadership is deciding on Friday whether to roll back the entire release.',
    idealAnswer: {
      thesis:
        'Lab usability tests measure first-time learnability; high-frequency feeds depend on sub-second visual scent and muscle memory. Immediately segment by tenure and micro-behavior before defending or rolling back the work.',
      points: [
        {
          heading: 'Cohort new sign-ups against tenured daily users',
          detail:
            'If brand-new users outperform control while tenured users dip and trend upward by Day 14, muscle-memory relearning is likely. If both cohorts drop—or tenured recovery stays flat—it is a real regression.',
        },
        {
          heading: 'Audit information density and visual affordances per viewport',
          detail:
            'Minimalist redesigns frequently increase padding, push primary content below the fold, soften contrast on action icons, or hide high-frequency triggers in overflow menus—directly slowing time-to-first-action.',
        },
        {
          heading: 'Inspect technical regressions alongside UX telemetry',
          detail:
            'Rule out frame drops, slower image hydration, or tap-target misses on mid-tier devices before drawing purely visual conclusions.',
        },
        {
          heading: 'Recommend a surgical patch and controlled holdback',
          detail:
            'Isolate and restore the specific high-friction pattern while keeping a small holdback cohort to verify true long-term learning curves.',
        },
      ],
      topCandidateSignal:
        'Demonstrates rigorous product judgment and humility—bridging qualitative design craft with cohort experimentation.',
      commonTrap:
        'Dismissing a 12% drop as "users always hate change" without cohort proof, or blindly reverting without identifying root cause.',
    },
    relatedLawIds: ['jakobs-law', 'selective-attention', 'fitts-law'],
  },
  {
    id: 'meta-threads-trust-safety',
    company: 'Meta',
    productArea: 'Threads',
    cardOrgLabel: 'Meta · Threads',
    level: 'IC6',
    roleTitle: 'Staff Product Designer',
    roundType: 'Product Strategy & Ethics',
    topic: 'Social Safety Mechanics',
    shortTitle: 'Trust & Safety',
    question:
      'Coordinated pile-ons and hostile replies are driving mid-sized creators off Threads, yet aggressive automated removals cause backlash over false censorship. How would you redesign the upstream reply and visibility architecture to make conversations healthier by default?',
    scenarioContext:
      'Human moderation cannot scale linearly with viral spikes, and victims only report abuse after the damage is done.',
    idealAnswer: {
      thesis:
        'Healthier social platforms redesign the physics of amplification and creator boundaries upstream, removing the public reward loop for harassment instead of relying solely on reactive report modals.',
      points: [
        {
          heading: 'Give creators effortless proactive audience controls',
          detail:
            'Let creators set reply boundaries in one tap—and offer automatic "Surge Shield" protection that quietly throttles replies from unfollowed accounts when a post unexpectedly goes viral.',
        },
        {
          heading: 'Introduce calm pre-publish reflection friction',
          detail:
            'When toxicity classifiers flag an aggressive reply, pause briefly with a non-preachy prompt ("Take a second look before posting?")—proven to shift impulsive hostility without hard censorship.',
        },
        {
          heading: 'Decouple hostile replies from algorithmic visibility',
          detail:
            'Demote low-signal pile-on replies in thread ranking and bundle noisy notifications for targets so harassers lose oxygen while legitimate discussion stays prominent.',
        },
        {
          heading: 'Build transparent appeal and safety status feedback',
          detail:
            'Whenever automated actions trigger, explain clearly which guideline applied with a fast, legible appeal flow to preserve platform legitimacy.',
        },
      ],
      topCandidateSignal:
        'Thinks in socio-technical incentive systems—designing preventative interaction mechanics rather than just polishing report forms.',
      commonTrap:
        'Proposing a fancier "Report Harassment" flow, which still forces targets to absorb abuse before taking action.',
    },
    relatedLawIds: ['cognitive-bias', 'choice-overload', 'peak-end-rule'],
  },
  {
    id: 'meta-spatial-ar-os',
    company: 'Meta',
    productArea: 'Meta Reality Labs',
    cardOrgLabel: 'Meta · AR OS',
    level: 'IC7',
    roleTitle: 'Principal Product Designer',
    roundType: '0-to-1 Vision',
    topic: 'Spatial & AR Interaction',
    shortTitle: 'Spatial AR OS',
    question:
      'You are defining the core interaction model for all-day AR glasses where users have no touchscreen, social norms discourage loud voice commands in public, and battery life restricts heavy rendering. How do you design input, feedback, and spatial UI hierarchy?',
    scenarioContext:
      'Early prototypes suffer from arm fatigue ("gorilla arm") and visual clutter blocking the wearer’s real-world field of view.',
    idealAnswer: {
      thesis:
        'All-day AR succeeds when the interface disappears until needed. Design around effortless micro-gestures at resting hand posture, peripheral ambient cues, and strict respect for the real world as the primary canvas.',
      points: [
        {
          heading: 'Replace raised-arm gestures with subtle resting-hand input',
          detail:
            'Anchor core navigation on micro-pinch, wrist/neural-band flicks, or temple touch gestures performed comfortably at waist level—preserving both physical endurance and social discreetness.',
        },
        {
          heading: 'Protect central vision with a peripheral-first visual hierarchy',
          detail:
            'Keep the center of sight unobstructed during walking or conversation. Place glanceable notifications in soft peripheral anchors and expand high-contrast cards only on intentional dwell or gesture confirm.',
        },
        {
          heading: 'Pair multimodal inputs by social context',
          detail:
            'Seamlessly blend quiet gaze-and-pinch in public spaces with optional voice dictation in private settings and instant phone handoff for dense typing.',
        },
        {
          heading: 'Design graceful environmental failure states',
          detail:
            'Account for bright sunlight contrast, low-battery minimal display mode, and unmistakable privacy indicators so both wearers and bystanders feel safe.',
        },
      ],
      topCandidateSignal:
        'Deeply grounded in human ergonomics, social acceptability, and hardware physics rather than sci-fi floating hologram tropes.',
      commonTrap:
        'Porting floating 2D iOS windows directly into the middle of the user’s eyes and requiring constant mid-air pointing.',
    },
    relatedLawIds: ['selective-attention', 'fitts-law', 'occams-razor'],
  },
  {
    id: 'meta-marketplace-trust-scams',
    company: 'Meta',
    productArea: 'Facebook Marketplace',
    cardOrgLabel: 'Meta · Marketplace',
    level: 'IC5',
    roleTitle: 'Senior Product Designer',
    roundType: 'Trust & Safety UX',
    topic: 'Peer-to-Peer Scam Friction',
    shortTitle: 'Marketplace Trust',
    question:
      'Buyers on Facebook Marketplace are getting tricked into moving conversations off-platform and sending irreversible instant transfers to scammers. How do you design protective, context-aware friction inside chat and listings without hurting legitimate local buyers and sellers?',
    scenarioContext:
      'Victims routinely click past static warning banners because scammers create urgency ("Someone else is on their way").',
    idealAnswer: {
      thesis:
        'Static banners fail under social-engineering urgency. Trigger pattern-breaking inline interventions strictly on high-risk behavioral signals (off-platform phone links, prepayment requests, new accounts) while keeping safe local cash/escrow meetups frictionless.',
      points: [
        {
          heading: 'Trigger contextual speed bumps on specific scam patterns',
          detail:
            'When a brand-new account asks for an off-platform deposit or sends a suspicious payment link in Messenger, pause cleanly with a crisp scenario-specific cue ("Never pay deposits before seeing the item in person").',
        },
        {
          heading: 'Elevate safe meetup and protected payment defaults',
          detail:
            'Embed one-tap public meetup suggestions, verified seller tenure signals, and protected checkout right inside the chat action bar so the safest path is also the easiest path.',
        },
        {
          heading: 'Make buyer/seller reputation legible without clutter',
          detail:
            'Highlight meaningful trust proof (account age, completed local pickups, response consistency) instead of opaque star averages easily gamed by bots.',
        },
        {
          heading: 'Balance fraud-loss prevented against legitimate meetup completion',
          detail:
            'Track scam report reduction alongside healthy local transaction completion so risk friction never stalls honest neighbors.',
        },
      ],
      topCandidateSignal:
        'Applies behavioral risk psychology to protect vulnerable users without degrading marketplace liquidity.',
      commonTrap:
        'Placing a generic red warning banner permanently at the top of every chat thread until users go blind to it.',
    },
    relatedLawIds: ['cognitive-bias', 'selective-attention', 'hicks-law'],
  },

  // ===================== TESLA (6) =====================
  {
    id: 'tesla-center-screen-ergonomics',
    company: 'Tesla',
    productArea: 'Tesla In-Vehicle UI',
    cardOrgLabel: 'Tesla · Cabin UI',
    level: 'IC3',
    roleTitle: 'Product Designer',
    roundType: 'Hardware-Software Craft',
    topic: '2-Second Cabin Controls',
    shortTitle: 'In-Car Controls',
    question:
      'You are a Product Designer on Tesla’s In-Vehicle UI team. Drivers must adjust climate, wipers, and defrost on a single center touchscreen without physical buttons while traveling at 70 mph. How do you design these controls to guarantee sub-2-second eyes-off-road safety?',
    scenarioContext:
      'Recent updates buried wiper speed and seat heaters behind sub-menus, triggering vocal driver frustration and safety concerns.',
    idealAnswer: {
      thesis:
        'In a moving vehicle, spatial invariance and blind muscle memory are safety requirements. High-frequency cabin controls must stay anchored in fixed, oversized bottom-edge targets reachable without visual hunting.',
      points: [
        {
          heading: 'Anchor safety-critical controls to fixed spatial edges',
          detail:
            'Pin climate temperature, defrost, and wiper triggers to invariant corners/edges of the bottom dock so drivers exploit Fitts’s Law and peripheral muscle memory without scanning nested menus.',
        },
        {
          heading: 'Design generous hit targets and forgiving gesture tolerances',
          detail:
            'Road vibration makes tiny sliders unusable. Use large ≥56px touch regions, forgiving drag-anywhere temperature scrubs, and clear tactile/audio feedback so eyes return to the road immediately.',
        },
        {
          heading: 'Pair smart automation with effortless manual override',
          detail:
            'Auto-wipers and auto-climate should handle 90% of driving quietly, while a single steering-wheel scroll press or fixed tap overrides instantly with zero modal friction.',
        },
        {
          heading: 'Validate with eyes-off-road glance telemetry, not desk demos',
          detail:
            'Test designs in motion simulators measuring total glance duration (<1.5s), mis-tap rate over road vibration, and night-mode legibility.',
        },
      ],
      topCandidateSignal:
        'Applies Fitts’s Law, road vibration physics, and human visual attention directly to physical automotive safety.',
      commonTrap:
        'Optimizing for a sleek minimalist showroom screenshot at the expense of glanceable, vibration-proof driving ergonomics.',
    },
    relatedLawIds: ['fitts-law', 'serial-position-effect', 'hicks-law'],
  },
  {
    id: 'tesla-fsd-handover-trust',
    company: 'Tesla',
    productArea: 'Tesla Autopilot & FSD',
    cardOrgLabel: 'Tesla · FSD UX',
    level: 'IC4',
    roleTitle: 'Senior Product Designer',
    roundType: 'Safety & Trust UX',
    topic: 'Autonomous Handover UX',
    shortTitle: 'FSD Trust & Cues',
    question:
      'When designing Tesla’s Full Self-Driving (Supervised) visualization and takeover alerts, how do you communicate what the car perceives and intends to do next so drivers stay appropriately vigilant—neither terrified by visual noise nor lulled into dangerous over-trust?',
    scenarioContext:
      'Showing every raw neural-net bounding box overwhelms drivers, while hiding uncertainty causes startling last-second takeovers.',
    idealAnswer: {
      thesis:
        'Calibrated trust comes from showing intent and confidence boundaries, not raw sensor telemetry. Visualize the car’s planned path cleanly and escalate sensory cues progressively before an edge case demands human intervention.',
      points: [
        {
          heading: 'Prioritize intent over raw perception clutter',
          detail:
            'Highlight only safety-relevant actors (merging vehicle, cyclist, pedestrian crosswalk) and render a calm, unmistakable trajectory ribbon showing where the car plans to move in the next 3–5 seconds.',
        },
        {
          heading: 'Design progressive multi-sensory escalation for takeovers',
          detail:
            'Move smoothly from calm visual cue (construction zone ahead) → soft directional audio chime → unmistakable visual + acoustic + steering haptic alert for urgent handover, avoiding sudden startle responses.',
        },
        {
          heading: 'Make system boundaries unmistakable at a glance',
          detail:
            'Clearly distinguish active supervised driving vs. manual control using redundant coding (color, spatial indicator, subtle tone) so mode confusion never occurs.',
        },
        {
          heading: 'Prevent alert habituation through strict signal hygiene',
          detail:
            'Keep chimes rare and meaningful—measuring driver takeover reaction time, false-alarm rate, and post-ride confidence scores.',
        },
      ],
      topCandidateSignal:
        'Understands calibrated human-automation trust (neither under-trust nor over-trust) and multi-sensory automotive ergonomics.',
      commonTrap:
        'Packing the visualization with technical ML debug overlays or relying purely on loud red alarm banners.',
    },
    relatedLawIds: ['selective-attention', 'mental-model', 'von-restorff-effect'],
  },
  {
    id: 'tesla-supercharger-anxiety',
    company: 'Tesla',
    productArea: 'Tesla Supercharger',
    cardOrgLabel: 'Tesla · Charging',
    level: 'IC4',
    roleTitle: 'Senior Product Designer',
    roundType: 'End-to-End Journey',
    topic: 'EV Charging & Queues',
    shortTitle: 'Supercharger UX',
    question:
      'During holiday road-trip peaks, Tesla Supercharger stations develop physical queues, variable charging speeds, and dynamic congestion pricing. How do you design the in-car and mobile charging experience to eliminate range anxiety and queue fairness frustration?',
    scenarioContext:
      'Drivers arrive with 8% battery expecting an open stall, only to discover an unmarked physical line and unclear wait times.',
    idealAnswer: {
      thesis:
        'Range anxiety is primarily uncertainty anxiety. Shift drivers from reactive arrival surprises to transparent, end-to-end trip orchestration—combining predictive rerouting, fair virtual queuing, and honest time-to-continue estimates.',
      points: [
        {
          heading: 'Predict congestion 30 minutes before arrival',
          detail:
            'While the driver still has battery margin, proactively offer a calm reroute to a nearby open station ("Save 14 min total · 6 open stalls") with automatic battery preconditioning.',
        },
        {
          heading: 'Replace awkward parking-lot guesswork with a virtual queue',
          detail:
            'When a station hits 100% capacity, automatically check arriving vehicles into an in-car digital queue showing live position ("2nd in line · ~9 min wait") and highlight the exact assigned stall upon opening.',
        },
        {
          heading: 'Frame charging progress around the next destination, not 100%',
          detail:
            'Clearly show the optimal "Ready to continue trip (12 min)" milestone alongside congestion-fee thresholds so drivers leave faster and free stalls organically.',
        },
        {
          heading: 'Unify in-car and mobile notifications seamlessly',
          detail:
            'Keep wait updates and stall-ready alerts synced to the driver’s phone when they step inside for coffee, preventing awkward idle-fee surprises.',
        },
      ],
      topCandidateSignal:
        'Connects physical-world logistics, fairness psychology, and seamless car-to-phone continuity.',
      commonTrap:
        'Only displaying a static "4/12 stalls available" pin on the map without solving real-time physical queue fairness.',
    },
    relatedLawIds: ['goal-gradient-effect', 'peak-end-rule', 'mental-model'],
  },
  {
    id: 'tesla-cybercab-rider-trust',
    company: 'Tesla',
    productArea: 'Tesla Cybercab',
    cardOrgLabel: 'Tesla · Cybercab',
    level: 'IC5',
    roleTitle: 'Staff Product Designer',
    roundType: '0-to-1 Product Sense',
    topic: 'Driverless Rider UX',
    shortTitle: 'Cybercab Rider UX',
    question:
      'You are designing the end-to-end rider experience for Tesla’s Cybercab—a vehicle with no steering wheel, no pedals, and no human driver. How do you design vehicle pickup identification, first-ride psychological safety, and mid-trip emergency control?',
    scenarioContext:
      'First-time riders feel anxious stepping into an empty autonomous cabin, especially at night or in dense airport pickup zones.',
    idealAnswer: {
      thesis:
        'When you remove the human driver, the interface must take over every social trust cue—greeting the rider unambiguously at the curb, narrating calm competence inside the cabin, and guaranteeing unmistakable human-override safety.',
      points: [
        {
          heading: 'Make curb-side vehicle matching effortless from 30 feet away',
          detail:
            'Combine phone-guided spatial proximity, personalized exterior light signatures, and seamless auto-unlock on approach so riders never tug on the wrong car door.',
        },
        {
          heading: 'Give the rider explicit "Start Ride" agency inside the cabin',
          detail:
            'Never let the car pull away unexpectedly the second the door shuts. Greet the rider by name, verify destination on the cabin display, and let them tap a reassuring "Start Ride" button once buckled.',
        },
        {
          heading: 'Provide calm situational transparency + always-accessible stop/help',
          detail:
            'Show a clean, soothing route & maneuver preview paired with an unmistakable, permanently anchored "Pull Over Safely" and 24/7 live human support button.',
        },
        {
          heading: 'Design considerate drop-off and forgotten-item recovery',
          detail:
            'Verify safe curb exit (checking approaching cyclists before door unlock) and trigger instant cabin-sensor reminders if a phone or bag is left on the seat.',
        },
      ],
      topCandidateSignal:
        'Deeply empathetic to human vulnerability in an unprecedented physical-digital product—designing emotional reassurance alongside edge-case safety.',
      commonTrap:
        'Treating Cybercab like a standard ride-hailing phone app while ignoring the physical curb handoff and in-cabin psychological trust.',
    },
    relatedLawIds: ['peak-end-rule', 'mental-model', 'fitts-law'],
  },
  {
    id: 'tesla-home-energy-ecosystem',
    company: 'Tesla',
    productArea: 'Tesla Energy',
    cardOrgLabel: 'Tesla · Energy',
    level: 'IC6',
    roleTitle: 'Principal Product Designer',
    roundType: 'Systems & Vision',
    topic: 'Home Energy Ecosystem',
    shortTitle: 'Energy Ecosystem',
    question:
      'Homeowners with Tesla Solar, Powerwall, and an EV struggle to understand kilowatt-hours, time-of-use utility tariffs, and storm reserve settings. How do you unify vehicle and home energy into one intuitive mental model that works autonomously yet feels transparent?',
    scenarioContext:
      'Most users never touch advanced tariff schedules, leaving thousands in energy savings on the table—or panicking during grid outages.',
    idealAnswer: {
      thesis:
        'Translate electrical engineering metrics into human outcomes: dollars saved, hours of backup security, and miles of morning range. Make automation the calm default while letting curious owners inspect the live energy flow.',
      points: [
        {
          heading: 'Shift the primary language from kWh to human outcomes',
          detail:
            'Lead with "Backup ready for 26 hours" and "Projected $142 saved this month" instead of dense inverter watt graphs—keeping technical telemetry one tap deeper for enthusiasts.',
        },
        {
          heading: 'Replace complex schedules with goal-based intent sliders',
          detail:
            'Let homeowners set one intuitive balance between "Maximize Savings" and "Storm Backup Security," allowing the system to orchestrate solar, Powerwall, and EV charging automatically.',
        },
        {
          heading: 'Design an unmistakable "Grid Outage" calm mode',
          detail:
            'During a blackout, switch cleanly to a focused resilience view showing remaining home runtime, which high-draw appliances are paused, and simple toggles to extend backup hours.',
        },
        {
          heading: 'Show transparent cause-and-effect for autonomous decisions',
          detail:
            'Add concise 1-line explanations ("Charging Powerwall early due to incoming Storm Watch") so users trust why the system acted without needing to micromanage it.',
        },
      ],
      topCandidateSignal:
        'Transforms complex cyber-physical infrastructure into a calm, outcome-oriented mental model accessible to everyday families.',
      commonTrap:
        'Designing a sleek engineering dashboard filled with real-time kilowatt charts that normal homeowners cannot act on.',
    },
    relatedLawIds: ['mental-model', 'chunking', 'occams-razor'],
  },
  {
    id: 'tesla-service-diagnostics-app',
    company: 'Tesla',
    productArea: 'Tesla Mobile App',
    cardOrgLabel: 'Tesla · Service',
    level: 'IC4',
    roleTitle: 'Senior Product Designer',
    roundType: 'Service Design & Trust',
    topic: 'Self-Service Vehicle Repair',
    shortTitle: 'Mobile Service UX',
    question:
      'When a warning alert pops up in a Tesla, owners open the mobile app anxious about safety, repair costs, and how long they will lose their car. How do you design the end-to-end diagnostic, cost estimate, and mobile-service booking experience?',
    scenarioContext:
      'Vague error codes drive unnecessary service-center visits for issues solvable via software reset or mobile driveway repair.',
    idealAnswer: {
      thesis:
        'Answer the owner’s three immediate anxiety questions in 5 seconds: "Is it safe to drive?", "Can it be fixed without visiting a center?", and "What will it cost and take?"',
      points: [
        {
          heading: 'Translate diagnostic codes into calm, plain-English safety status',
          detail:
            'Lead unmistakably with "Safe to drive · Tire pressure sensor needs recalibration" versus "Pull over safely" so owners never Google cryptic hex codes on the shoulder.',
        },
        {
          heading: 'Auto-triage remote diagnostics before booking shop bays',
          detail:
            'Run automated vehicle telemetry checks immediately on tap—resolving software-fixable alerts inline or automatically recommending Mobile Service at the owner’s driveway.',
        },
        {
          heading: 'Provide transparent upfront estimates and real-time repair milestones',
          detail:
            'Show warranty coverage vs. itemized cost before approval, paired with live status tracking ("Parts ready · Technician arriving 2:15 PM") and contactless trunk unlock.',
        },
        {
          heading: 'Measure resolution without center visit and owner trust score',
          detail:
            'Track deflection to remote/mobile fixes, estimate-approval speed, and post-service confidence.',
        },
      ],
      topCandidateSignal:
        'Combines hardware telemetry intelligence with deeply empathetic service-design clarity during high-anxiety moments.',
      commonTrap:
        'Designing a generic appointment calendar picker without leveraging live vehicle diagnostics or addressing safety anxiety.',
    },
    relatedLawIds: ['peak-end-rule', 'cognitive-load', 'goal-gradient-effect'],
  },

  // ===================== NVIDIA (6) =====================
  {
    id: 'nvidia-geforce-overlay',
    company: 'Nvidia',
    productArea: 'Nvidia GeForce',
    cardOrgLabel: 'Nvidia · GeForce',
    level: 'IC3',
    roleTitle: 'Product Designer',
    roundType: 'Interaction & Craft',
    topic: 'Zero-Friction Game HUD',
    shortTitle: 'GeForce Overlay',
    question:
      'You are a Product Designer on Nvidia’s GeForce overlay. Gamers want instant access to frame-rate diagnostics, instant replay clips, and GPU tuning mid-match without blocking gameplay or dropping frames. How do you design a zero-distraction overlay architecture?',
    scenarioContext:
      'Competitive players disable existing overlays because bulky menus obscure HUD corners and interrupt keyboard/controller focus.',
    idealAnswer: {
      thesis:
        'A gaming overlay must respect the game as the undisputed hero. Anchor lightweight telemetry to customizable non-occluding margins and keep capture or tuning controls reachable via instant reflex shortcuts.',
      points: [
        {
          heading: 'Design tiered telemetry density from whisper-quiet to diagnostic',
          detail:
            'Offer a minimal 1-line corner strip (FPS + 1% low latency) with customizable opacity and corner anchoring so players never cover in-game minimaps or health bars.',
        },
        {
          heading: 'Optimize for split-second reflex triggers and controller parity',
          detail:
            'Ensure "Save Last 30s" and mic toggle fire cleanly via single hotkeys or controller chords with a tiny peripheral confirmation toast—never stealing input focus away from a live match.',
        },
        {
          heading: 'Separate quick toggles from deep tuning cleanly',
          detail:
            'Keep the in-game drawer focused on 4 high-frequency controls while deferring complex voltage/fan curves to explicit expandable panels.',
        },
        {
          heading: 'Maintain strict visual contrast across wildly shifting game frames',
          detail:
            'Use measured adaptive frosted scrims and crisp tabular monospace numerals so numbers stay legible whether the game scene is blinding snow or pitch-black dungeon.',
        },
      ],
      topCandidateSignal:
        'Shows sharp craft awareness—respecting input focus, shifting luminance contrast, and zero-interruption flow state.',
      commonTrap:
        'Building a heavy full-screen dashboard modal that pauses input or covers the center of the game.',
    },
    relatedLawIds: ['flow', 'selective-attention', 'fitts-law'],
  },
  {
    id: 'nvidia-omniverse-multiplayer',
    company: 'Nvidia',
    productArea: 'Nvidia Omniverse',
    cardOrgLabel: 'Nvidia · Omniverse',
    level: 'IC4',
    roleTitle: 'Senior Product Designer',
    roundType: 'Collaborative Systems',
    topic: 'Real-Time 3D Multiplayer',
    shortTitle: 'Omniverse Collab',
    question:
      'You are designing real-time multiplayer collaboration inside Nvidia Omniverse where industrial designers, lighting artists, and simulation engineers edit a massive shared 3D factory scene simultaneously. Beyond floating avatars, what hard workflow, locking, and conflict problems must you solve?',
    scenarioContext:
      'Lighting artists hesitate to experiment live because changing global illumination disrupts engineers testing robotics paths in the same scene.',
    idealAnswer: {
      thesis:
        'True 3D multiplayer requires layered isolation and calm synchronization—not forcing every discipline into one chaotic live canvas. Give specialists safe local sandboxes, explicit layer ownership, and visual diff merging.',
      points: [
        {
          heading: 'Design discipline-scoped live layers and private sandboxes',
          detail:
            'Let artists iterate on lighting or materials in a private live branch without blinding coworkers, then publish or preview changes selectively onto the shared master scene.',
        },
        {
          heading: 'Make presence informative without cluttering 3D space',
          detail:
            'Show subtle viewport frustums or outliner badges indicating who owns or is editing a specific asset, with a quick "Focus / Hide collaborators" toggle during precision work.',
        },
        {
          heading: 'Prevent destructive collisions with soft locking & visual diffs',
          detail:
            'When two specialists edit the same assembly transform or material, surface a clean visual side-by-side comparison and checkpoint rollback rather than silent last-write-wins overwrites.',
        },
        {
          heading: 'Answer "What changed since yesterday?" semantically',
          detail:
            'Summarize scene updates by human intent ("Updated conveyor lighting · Moved Bay 4 robot") with clickable camera bookmarks that fly straight to each change.',
        },
      ],
      topCandidateSignal:
        'Addresses the psychological safety and multi-discipline realities of enterprise 3D collaboration rather than superficial cursor toys.',
      commonTrap:
        'Only designing colorful 3D avatars and a chat box while ignoring scene locking, branching, and cross-discipline interference.',
    },
    relatedLawIds: ['flow', 'cognitive-load', 'law-of-common-region'],
  },
  {
    id: 'nvidia-gpu-cluster-observability',
    company: 'Nvidia',
    productArea: 'Nvidia AI Infra',
    cardOrgLabel: 'Nvidia · AI Infra',
    level: 'IC5',
    roleTitle: 'Staff Product Designer',
    roundType: 'Data-Dense Systems',
    topic: 'AI Cluster Observability',
    shortTitle: 'GPU Cluster UX',
    question:
      'ML infrastructure engineers monitor training runs across 4,096 Nvidia GPUs where a single silent straggler node wastes $50,000 a day in stalled compute. How do you design an observability workspace that makes one anomalous GPU unmistakable inside massive high-frequency telemetry?',
    scenarioContext:
      'Current dashboards display 80 scrolling charts; engineers spend 45 minutes hunting for root cause during incidents.',
    idealAnswer: {
      thesis:
        'High-scale observability should invert the workflow from "hunt through 80 charts" to "anomaly-first progressive drill-down." Compress healthy baseline noise into a calm overview and pull the exact bottleneck to the foreground with actionable context.',
      points: [
        {
          heading: 'Visualize fleet health through outlier-first aggregation',
          detail:
            'Replace walls of identical line charts with a compact cluster heatmap showing healthy nodes quietly while surfacing straggler GPUs, thermal throttling, or interconnect drops via clear dual-coded visual markers and explicit labels.',
        },
        {
          heading: 'Build a smooth 3-step zoom path: Fleet → Rack → Kernel Trace',
          detail:
            'Let engineers click a flagged cluster anomaly and drill smoothly into node memory/NVLink telemetry and correlated job logs without losing the shared timeline scrubber.',
        },
        {
          heading: 'Pair diagnostic signals with direct operational actions',
          detail:
            'Surface safe one-click mitigations (cordon faulty node, resume from last checkpoint) right beside the verified root cause rather than forcing tab-hopping into CLI windows.',
        },
        {
          heading: 'Measure Mean Time to Detection (MTTD) and Triage Speed',
          detail:
            'Validate designs with realistic incident simulations tracking how quickly engineers isolate a simulated interconnect stall versus the legacy dashboard.',
        },
      ],
      topCandidateSignal:
        'Commands high-density technical UX—using pre-attentive visual encoding, progressive disclosure, and incident-response workflows.',
      commonTrap:
        'Oversimplifying the UI into 3 giant vanity KPI cards that hide the real diagnostic depth ML engineers actually need.',
    },
    relatedLawIds: ['von-restorff-effect', 'chunking', 'law-of-proximity'],
  },
  {
    id: 'nvidia-generative-studio-latency',
    company: 'Nvidia',
    productArea: 'Nvidia Studio',
    cardOrgLabel: 'Nvidia · Studio',
    level: 'IC5',
    roleTitle: 'Staff Product Designer',
    roundType: 'Creative AI Workflows',
    topic: 'Generative Direct Control',
    shortTitle: 'Generative Studio',
    question:
      'Creative directors using Nvidia’s generative 3D and video synthesis tools complain that tweaking text prompts feels like pulling a slot machine—each render takes 12 seconds and alters things they wanted to keep. How do you redesign the workflow to restore creative precision and momentum?',
    scenarioContext:
      'Pro studio artists are abandoning the generative tool mid-project and returning to traditional manual pipelines.',
    idealAnswer: {
      thesis:
        'Pro creators demand deterministic control, not slot-machine prompts. Bridge generative speed with direct manipulation: lock approved elements, allow regional surgical edits, and preview fast low-res iterations before committing full renders.',
      points: [
        {
          heading: 'Separate fast structural previews from final high-res renders',
          detail:
            'Give artists a sub-second coarse preview for composition, camera angle, and lighting direction before spending 12 seconds on full photoreal synthesis.',
        },
        {
          heading: 'Replace text-only prompting with spatial & visual anchors',
          detail:
            'Let artists mask specific regions to regenerate, lock seeds/characters/camera paths, and adjust tangible visual sliders (focal length, rim light, style weight) directly on the canvas.',
        },
        {
          heading: 'Make branching and non-destructive comparison effortless',
          detail:
            'Display an inline visual take-strip so creators can queue 3 variations asynchronously, scrub side-by-side diffs, and mix attributes from different takes without losing work.',
        },
        {
          heading: 'Respect studio pipeline interoperability',
          detail:
            'Ensure clean layered exports (depth maps, alpha mattes, USD assets) so generative output slots smoothly into existing production tools.',
        },
      ],
      topCandidateSignal:
        'Understands the psychology of creative mastery—transforming probabilistic generation into a controllable pro instrument.',
      commonTrap:
        'Just adding a "prompt enhancer" button or prettier loading animation while leaving artists trapped inside a single text prompt box.',
    },
    relatedLawIds: ['doherty-threshold', 'flow', 'mental-model'],
  },
  {
    id: 'nvidia-autonomous-robotics-fleet',
    company: 'Nvidia',
    productArea: 'Nvidia Isaac Robotics',
    cardOrgLabel: 'Nvidia · Robotics',
    level: 'IC6',
    roleTitle: 'Principal Product Designer',
    roundType: 'Human-in-the-Loop Systems',
    topic: 'Robotics Fleet Supervision',
    shortTitle: 'Robotics Fleet UX',
    question:
      'One human operator supervises 40 autonomous warehouse robots powered by Nvidia Isaac. Normally the fleet runs smoothly, until three robots encounter unfamiliar spilled cargo or blocked aisles simultaneously. How do you design the supervisory interface for calm triage and safe tele-operation?',
    scenarioContext:
      'Operators suffer severe cognitive overload when multiple exceptions spike at once, causing unsafe manual interventions.',
    idealAnswer: {
      thesis:
        'Supervisory robotics UX must excel at the transition from quiet monitoring to urgent multi-exception triage. Automate safe pausing first, rank exceptions by operational severity, and provide instant spatial context when an operator steps in.',
      points: [
        {
          heading: 'Default every robot anomaly to a safe, calm hold state',
          detail:
            'Ensure operators never feel panic that 3 machines are about to crash while they help the first one—robots auto-pause safely, and the UI ranks the queue by safety risk and floor throughput impact.',
        },
        {
          heading: 'Compress context-load time to under 3 seconds on handoff',
          detail:
            'When an operator selects a stuck robot, immediately orient them with a synchronized top-down floor map, live forward camera feed, and the robot’s exact stated confusion.',
        },
        {
          heading: 'Prefer high-level waypoint guidance over fragile joystick driving',
          detail:
            'Instead of forcing high-latency raw remote driving, let the operator draw a clean safe detour path or approve a suggested alternate route that the robot executes autonomously.',
        },
        {
          heading: 'Close the learning loop cleanly after resolution',
          detail:
            'Provide one-click incident tagging ("Temporary spill" vs. "Permanent rack move") so the fleet updates shared maps and avoids repeating the same stall across the other 39 robots.',
        },
      ],
      topCandidateSignal:
        'Thinks rigorously about human cognitive limits under crisis load, safe-by-default autonomy, and fleet-wide learning loops.',
      commonTrap:
        'Displaying 40 live video feeds on one wall of monitors—guaranteeing operator fatigue and missed hazards.',
    },
    relatedLawIds: ['cognitive-load', 'working-memory', 'von-restorff-effect'],
  },
  {
    id: 'nvidia-nim-developer-onboarding',
    company: 'Nvidia',
    productArea: 'Nvidia NIM & Cloud',
    cardOrgLabel: 'Nvidia · Developer',
    level: 'IC4',
    roleTitle: 'Senior Product Designer',
    roundType: 'Developer Experience',
    topic: 'AI Model Deployment UX',
    shortTitle: 'NIM Deploy UX',
    question:
      'Enterprise developers evaluating Nvidia NIM microservices face dozens of foundation models, quantization choices, and GPU memory specs—causing 58% to drop off before running their first inference endpoint. How do you simplify model selection and deployment without dumbing down hardware transparency?',
    scenarioContext:
      'Senior ML engineers need exact throughput/VRAM numbers, while app developers just want a working endpoint in 3 minutes.',
    idealAnswer: {
      thesis:
        'Bridge two developer personas by starting from the target workload and hardware budget, surfacing clean side-by-side latency/cost trade-offs with a runnable live sandbox before requiring cluster provisioning.',
      points: [
        {
          heading: 'Guide selection by workload constraints, not raw parameter acronyms',
          detail:
            'Let developers filter cleanly by primary use case (low-latency chat, vision, code) and target GPU hardware, automatically highlighting compatible quantizations instead of forcing guesswork across 40 variants.',
        },
        {
          heading: 'Provide instant zero-setup browser playground + copyable deploy snippet',
          detail:
            'Let users test real latency and output quality immediately, then generate a clean, pre-configured Docker/Helm deployment command tailored to their selected GPU tier.',
        },
        {
          heading: 'Expose transparent VRAM, tokens/sec, and cost trade-offs cleanly',
          detail:
            'Present crisp tabular comparisons so ML engineers immediately verify throughput and memory headroom without opening PDF benchmarks.',
        },
        {
          heading: 'Track time-to-first-successful-API-call as the north-star activation metric',
          detail:
            'Measure drop-off between model view, playground run, and first production container pull.',
        },
      ],
      topCandidateSignal:
        'Balances developer activation velocity with technical precision and hardware honesty.',
      commonTrap:
        'Hiding VRAM and throughput metrics behind marketing cards—which makes technical engineers immediately distrust the tool.',
    },
    relatedLawIds: ['choice-overload', 'paradox-of-the-active-user', 'chunking'],
  },
];

export const BEGINNER_SHORT_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'beg-ui-vs-ux',
    company: 'Beginner',
    productArea: 'UX Fundamentals',
    cardOrgLabel: 'Beginner · Basics',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'Quick Q&A',
    topic: 'UI vs. UX in Simple Terms',
    shortTitle: 'UI vs. UX',
    question: 'What is the difference between UI and UX in a product?',
    scenarioContext:
      'A classic warm-up question to check if you can explain core design concepts clearly without jargon.',
    idealAnswer: {
      thesis:
        'UX is how a product works and feels end to end, while UI is the visual and interactive layer people touch to complete their goal.',
      points: [
        {
          heading: 'Define UX as the full journey',
          detail:
            'UX covers understanding the user’s problem, organizing flows, reducing friction, and helping them succeed effortlessly.',
        },
        {
          heading: 'Define UI as the tangible interface',
          detail:
            'UI covers layout, typography, colors, buttons, spacing, and micro-interactions that make the flow clear and inviting.',
        },
        {
          heading: 'Use one quick everyday example',
          detail:
            'In a food delivery app, UX is how fast and stress-free ordering dinner feels; UI is the clean menu cards, readable prices, and clear checkout button.',
        },
      ],
      topCandidateSignal:
        'Explains the difference in 30–45 seconds with one concrete real-world example and notes that great products need both.',
      commonTrap:
        'Dismissing UI as "just making things pretty" instead of recognizing how visual clarity directly shapes usability.',
    },
    relatedLawIds: ['aesthetic-usability-effect', 'jakobs-law'],
  },
  {
    id: 'beg-design-process',
    company: 'Beginner',
    productArea: 'Design Workflow',
    cardOrgLabel: 'Beginner · Process',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'Quick Q&A',
    topic: 'Your End-to-End Design Process',
    shortTitle: 'Design Process',
    question: 'Walk me through your design process from an idea to final screens.',
    scenarioContext:
      'Interviewers want to see structured thinking rather than jumping straight into polished UI.',
    idealAnswer: {
      thesis:
        'I start by clarifying the user problem and goal, explore quick low-fidelity solutions, test early, and refine the UI closely with engineers.',
      points: [
        {
          heading: 'Understand the problem first',
          detail:
            'Clarify who the user is, what frustrates them today, and what success looks like before sketching anything.',
        },
        {
          heading: 'Sketch and explore options quickly',
          detail:
            'Create quick flows and low-fidelity wireframes to compare 2–3 ideas cheaply before polishing pixels.',
        },
        {
          heading: 'Validate with real feedback',
          detail:
            'Share clickable prototypes with users and teammates to catch confusion early.',
        },
        {
          heading: 'Polish, hand off, and learn',
          detail:
            'Cover edge cases like empty/error states, partner with developers during build, and check how it performs after launch.',
        },
      ],
      topCandidateSignal:
        'Emphasizes that the process is flexible and iterative—not a rigid checklist.',
      commonTrap:
        'Reciting textbook buzzwords ("Empathize, Define, Ideate...") without explaining what you actually do at each step.',
    },
    relatedLawIds: ['goal-gradient-effect', 'cognitive-load'],
  },
  {
    id: 'beg-favorite-app',
    company: 'Beginner',
    productArea: 'Product Critique',
    cardOrgLabel: 'Beginner · Critique',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'App Critique',
    topic: 'Favorite App & One Improvement',
    shortTitle: 'Favorite App',
    question: 'What is your favorite app, and one thing you would improve in it?',
    scenarioContext:
      'Tests your product curiosity, user empathy, and ability to spot actionable improvements.',
    idealAnswer: {
      thesis:
        'Pick an app you genuinely use daily, highlight one specific reason it solves a user need well, and propose one focused, realistic improvement.',
      points: [
        {
          heading: 'Name the user job it nails',
          detail:
            'State clearly who uses the app and why its core loop feels effortless (for example, Spotify’s instant resume or Duolingo’s bite-sized lessons).',
        },
        {
          heading: 'Point out one concrete friction moment',
          detail:
            'Describe a real moment where users slow down, get confused, or make mistakes.',
        },
        {
          heading: 'Suggest one simple fix and its trade-off',
          detail:
            'Explain your improvement clearly and mention how you would test whether it actually helps.',
        },
      ],
      topCandidateSignal:
        'Critiques usability and user goals instead of just saying "I like the colors."',
      commonTrap:
        'Saying the app is perfect or proposing a giant overhaul that ignores why the current design exists.',
    },
    relatedLawIds: ['jakobs-law', 'peak-end-rule'],
  },
  {
    id: 'beg-handling-feedback',
    company: 'Beginner',
    productArea: 'Collaboration',
    cardOrgLabel: 'Beginner · Teamwork',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'Behavioral',
    topic: 'Handling Disagreements on Design',
    shortTitle: 'Team Feedback',
    question: 'What do you do when a developer or PM disagrees with your design?',
    scenarioContext:
      'Checks whether you stay open-minded, communicate calmly, and focus on user outcomes over ego.',
    idealAnswer: {
      thesis:
        'Treat disagreements as shared problem-solving: listen to understand their constraint first, then align around user goals and quick evidence.',
      points: [
        {
          heading: 'Ask "why" before defending your mockup',
          detail:
            'Uncover whether the pushback is about technical effort, timeline, business metrics, or a genuine usability concern.',
        },
        {
          heading: 'Bring the conversation back to the user',
          detail:
            'Share the user problem or research insight behind your choice instead of arguing personal taste.',
        },
        {
          heading: 'Explore a smart middle ground or quick test',
          detail:
            'Co-design a simpler v1 if engineering cost is high, or test two options quickly with 5 users to settle the debate objectively.',
        },
      ],
      topCandidateSignal:
        'Shows low ego, strong curiosity, and respect for engineering and product constraints.',
      commonTrap:
        'Either giving in immediately without asking questions or getting defensive about your pixels.',
    },
    relatedLawIds: ['postels-law', 'mental-model'],
  },
  {
    id: 'beg-user-research',
    company: 'Beginner',
    productArea: 'User Research',
    cardOrgLabel: 'Beginner · Research',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'Quick Q&A',
    topic: 'Learning User Needs Fast',
    shortTitle: 'User Research',
    question: 'How do you learn what users need before opening Figma?',
    scenarioContext:
      'Shows whether you know practical, lightweight ways to gather user insights even without a huge research budget.',
    idealAnswer: {
      thesis:
        'Combine quick conversations with real users, existing support/analytics clues, and observing how people currently solve the problem.',
      points: [
        {
          heading: 'Talk to 5 target users about past behavior',
          detail:
            'Ask open-ended questions like "Walk me through the last time you did this" instead of leading yes/no questions.',
        },
        {
          heading: 'Check existing signals first',
          detail:
            'Review customer support tickets, app store reviews, and drop-off analytics to spot recurring pain points quickly.',
        },
        {
          heading: 'Watch people use current workarounds',
          detail:
            'Observing where users hesitate or switch to spreadsheets/notes reveals needs they often forget to mention.',
        },
      ],
      topCandidateSignal:
        'Focuses on observing real past behavior rather than asking users "Would you use this feature?"',
      commonTrap:
        'Assuming you need a 6-week formal study before you can learn anything useful.',
    },
    relatedLawIds: ['mental-model', 'paradox-of-the-active-user'],
  },
  {
    id: 'beg-wireframes-vs-prototypes',
    company: 'Beginner',
    productArea: 'Prototyping',
    cardOrgLabel: 'Beginner · Craft',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'Quick Q&A',
    topic: 'Wireframes vs. High-Fidelity Prototypes',
    shortTitle: 'Wireframes vs UI',
    question: 'When should you use a simple wireframe instead of a polished prototype?',
    scenarioContext:
      'Tests whether you match design fidelity to the exact question you are trying to answer.',
    idealAnswer: {
      thesis:
        'Use low-fidelity wireframes early to test structure and flow fast, and switch to high-fidelity prototypes when visual clarity, motion, or final usability matters.',
      points: [
        {
          heading: 'Wireframes keep feedback focused on the big picture',
          detail:
            'Rough boxes stop stakeholders from debating button colors when you still need to validate the steps and layout.',
        },
        {
          heading: 'Wireframes let you throw away bad ideas cheaply',
          detail:
            'When you spend 10 minutes instead of 10 hours on a screen, it is much easier to iterate boldly.',
        },
        {
          heading: 'High-fidelity prototypes test realistic feel',
          detail:
            'Once the flow is solid, polished prototypes validate readability, tap targets, micro-interactions, and visual hierarchy.',
        },
      ],
      topCandidateSignal:
        'Explains fidelity as a deliberate speed-and-learning tool rather than an artistic preference.',
      commonTrap:
        'Saying you always skip wireframes because design systems make high-fidelity screens fast.',
    },
    relatedLawIds: ['aesthetic-usability-effect', 'doherty-threshold'],
  },
  {
    id: 'beg-empty-states',
    company: 'Beginner',
    productArea: 'Interaction Design',
    cardOrgLabel: 'Beginner · UI States',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'Quick Q&A',
    topic: 'Designing Helpful Empty States',
    shortTitle: 'Empty States',
    question: 'Why do empty states matter, and what makes a good one?',
    scenarioContext:
      'Checks whether you think beyond the "happy path" with full demo data.',
    idealAnswer: {
      thesis:
        'An empty state is often a new user’s very first impression—a great one explains why the space is empty and gives one clear next step to get started.',
      points: [
        {
          heading: 'Explain what belongs here in plain language',
          detail:
            'Reassure the user nothing is broken by clearly stating what will appear once they add items or clear a filter.',
        },
        {
          heading: 'Give one obvious primary action',
          detail:
            'Include a clear button (like "Create your first project" or "Reset filters") so users never hit a dead end.',
        },
        {
          heading: 'Match the moment’s tone',
          detail:
            'A first-time onboarding empty state should welcome and guide; a "zero search results" state should suggest helpful fixes.',
        },
      ],
      topCandidateSignal:
        'Distinguishes between first-time use, zero search results, and "inbox zero" cleared states.',
      commonTrap:
        'Leaving a blank screen with only "No data found" and no action button.',
    },
    relatedLawIds: ['hicks-law', 'peak-end-rule'],
  },
  {
    id: 'beg-accessibility-basics',
    company: 'Beginner',
    productArea: 'Inclusive Design',
    cardOrgLabel: 'Beginner · A11y',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'Quick Q&A',
    topic: 'Three Everyday Accessibility Checks',
    shortTitle: 'Accessibility 101',
    question: 'What are three simple things you check to make a screen more accessible?',
    scenarioContext:
      'Interviewers look for practical, everyday habits that show inclusive design is part of your normal workflow.',
    idealAnswer: {
      thesis:
        'Good accessibility starts with everyday basics: strong text contrast, never relying on color alone, and clear labels with easy-to-hit tap targets.',
      points: [
        {
          heading: 'Check text contrast and readable font sizes',
          detail:
            'Ensure normal text meets at least WCAG AA contrast (4.5:1) so it stays legible in bright sunlight and for low-vision users.',
        },
        {
          heading: 'Never communicate status with color alone',
          detail:
            'Pair red/green states with icons and clear labels so color-blind users immediately understand errors or success.',
        },
        {
          heading: 'Use generous tap targets and keyboard focus states',
          detail:
            'Keep interactive buttons at least 44×44px on mobile and include visible focus rings and descriptive labels for screen readers.',
        },
      ],
      topCandidateSignal:
        'Frames accessibility as making the product clearer for everyone, not just an afterthought checklist.',
      commonTrap:
        'Only mentioning color contrast and forgetting labels, keyboard navigation, or touch target size.',
    },
    relatedLawIds: ['fitts-law', 'von-restorff-effect'],
  },
  {
    id: 'beg-measuring-success',
    company: 'Beginner',
    productArea: 'Product Thinking',
    cardOrgLabel: 'Beginner · Metrics',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'Quick Q&A',
    topic: 'Measuring If a Redesign Worked',
    shortTitle: 'Design Metrics',
    question: 'How do you know if a redesign you shipped actually worked?',
    scenarioContext:
      'Tests if you connect your design decisions to real user outcomes after launch.',
    idealAnswer: {
      thesis:
        'Compare before-and-after behavior against the original goal using both numbers (task completion, drop-off) and qualitative user feedback.',
      points: [
        {
          heading: 'Tie success directly to the original problem',
          detail:
            'If you redesigned checkout to reduce abandonment, check checkout completion rate and time-to-complete rather than vanity page views.',
        },
        {
          heading: 'Watch error rates and support tickets',
          detail:
            'Fewer rage clicks, form errors, and "how do I..." support tickets are strong signs that usability improved.',
        },
        {
          heading: 'Pair numbers with quick user interviews',
          detail:
            'Analytics tell you what changed; talking to a few users tells you why it changed and what to refine next.',
        },
      ],
      topCandidateSignal:
        'Combines quantitative metrics with qualitative feedback and checks for unintended side effects.',
      commonTrap:
        'Saying "everyone on the team loved the new look" as the main proof of success.',
    },
    relatedLawIds: ['goal-gradient-effect', 'hicks-law'],
  },
  {
    id: 'beg-mobile-navigation',
    company: 'Beginner',
    productArea: 'Mobile UX',
    cardOrgLabel: 'Beginner · Mobile',
    level: 'Short',
    roleTitle: 'Product Designer',
    roundType: 'Quick Q&A',
    topic: 'Bottom Tab Bar vs. Hamburger Menu',
    shortTitle: 'Mobile Nav',
    question: 'When would you choose a bottom tab bar over a hamburger menu?',
    scenarioContext:
      'A short practical UI pattern question testing your grasp of mobile ergonomics and discoverability.',
    idealAnswer: {
      thesis:
        'Use a bottom tab bar for 3–5 core destinations users switch between often, and reserve a hamburger menu only for secondary settings or rarely used links.',
      points: [
        {
          heading: 'Bottom tabs keep core pages visible and one tap away',
          detail:
            'Users immediately see where they are and where they can go—boosting engagement compared to hidden menus ("out of sight, out of mind").',
        },
        {
          heading: 'Thumb reach is far easier at the bottom',
          detail:
            'On modern tall phones, tapping the bottom edge is effortless one-handed, whereas top-left hamburger icons require stretching.',
        },
        {
          heading: 'Use a drawer or "More" menu for overflow items',
          detail:
            'Account settings, legal info, or infrequent tools belong tucked away so the main bottom bar stays clean and uncluttered.',
        },
      ],
      topCandidateSignal:
        'Connects the pattern choice directly to Fitts’s Law (thumb reach) and discoverability.',
      commonTrap:
        'Cramming 7 tiny icons into a bottom bar instead of prioritizing the top 3–5 destinations.',
    },
    relatedLawIds: ['fitts-law', 'hicks-law', 'millers-law'],
  },
];

/**
 * Returns the user's local calendar date string (YYYY-MM-DD) so the question deck refreshes cleanly each day.
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function hashStringToSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: readonly T[], seedString: string): T[] {
  const result = [...items];
  const rand = createSeededRandom(hashStringToSeed(seedString));
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
