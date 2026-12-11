export interface FoundationalPillar {
  id: string;
  number: string;
  name: string;
  tagline: string;
  oneLiner: string;
  plainEnglish: string;
  whyItMatters: string;
  doExample: string;
  dontExample: string;
  practices: [string, string, string];
  benchmarkProduct: string;
  relatedLawIds: string[];
}

export const FOUNDATIONAL_PILLARS: FoundationalPillar[] = [
  {
    id: 'user-centered-design',
    number: 'P1',
    name: 'User-Centered Design',
    tagline: 'Design around real people, not internal org charts',
    oneLiner:
      'Prioritize real user needs, behaviors, goals, and contexts throughout every design decision instead of internal assumptions.',
    plainEnglish:
      'User-Centered Design starts by observing what people actually try to accomplish, what slows them down, and what language they use. Rather than shipping a checklist of features that mirrors company teams, every screen is shaped and validated with real users.',
    whyItMatters:
      'Teams naturally fall prey to the curse of knowledge—assuming users understand internal jargon and workflows. Grounding decisions in research prevents expensive rework and creates products people adopt effortlessly.',
    doExample:
      'Structure navigation around core user tasks (e.g., “Send Money”, “Track Order”) validated through usability tests.',
    dontExample:
      'Mirror internal department names or ship complex settings screens without watching a single user complete the flow.',
    practices: [
      'Define the primary user goal and real-world context before sketching a single interface.',
      'Validate early prototypes with 5–8 representative users to catch mental-model mismatches fast.',
      'Measure success by task completion and clarity—not just feature count or vanity clicks.',
    ],
    benchmarkProduct: 'Airbnb Search & Booking',
    relatedLawIds: ['mental-model', 'jakobs-law', 'paradox-of-the-active-user'],
  },
  {
    id: 'usability',
    number: 'P2',
    name: 'Usability',
    tagline: 'Make everyday tasks effortless, fast, and forgiving',
    oneLiner:
      'Ensure products are easy to learn on first visit, efficient for repeat use, memorable over time, and forgiving of human mistakes.',
    plainEnglish:
      'Usability is the baseline craft of removing unnecessary friction. An interface with high usability lets a newcomer succeed without reading a manual while giving returning users clear, predictable speed and gentle recovery when something goes wrong.',
    whyItMatters:
      'Users rarely blame themselves when an app feels confusing—they abandon the task. Every extra second of hesitation or unclear error message compounds into churn and support tickets.',
    doExample:
      'Provide inline validation with plain-language fixes right next to form fields as the user completes them.',
    dontExample:
      'Wait until form submission to display a generic red banner saying “Invalid input” and wipe out what the user typed.',
    practices: [
      'Optimize the happy path so the most frequent 80% of actions take minimal steps and clicks.',
      'Write clear microcopy for buttons, empty states, and errors that tells users exactly what happens next.',
      'Prevent mistakes through smart defaults, constraints, and clear input formatting rather than scolding after.',
    ],
    benchmarkProduct: 'Stripe Checkout',
    relatedLawIds: ['fitts-law', 'hicks-law', 'doherty-threshold', 'postels-law'],
  },
  {
    id: 'consistency',
    number: 'P3',
    name: 'Consistency',
    tagline: 'Repeat familiar patterns so learning transfers automatically',
    oneLiner:
      'Maintain uniform visual patterns, interaction behaviors, and terminology across screens so users never have to relearn the basics.',
    plainEnglish:
      'When buttons, icons, labels, and layouts behave the same way everywhere in a product—and respect conventions from the wider web—users build instant confidence. One learned gesture pays off across dozens of views.',
    whyItMatters:
      'Inconsistent wording or shifting button positions forces users to re-read every screen from scratch. Consistency lowers cognitive load and builds subconscious trust in product reliability.',
    doExample:
      'Keep primary actions in the same position, use one term consistently (“Archive” everywhere), and share unified component tokens.',
    dontExample:
      'Swap “Cancel” and “Confirm” button sides between modals or call the same action “Delete”, “Remove”, and “Trash” across pages.',
    practices: [
      'Standardize spacing, typography, color roles, and interactive states inside a shared design system.',
      'Keep terminology 1-to-1: one concept gets one name across UI labels, tooltips, and documentation.',
      'Break a convention only when the new pattern delivers an unmistakably larger gain in clarity.',
    ],
    benchmarkProduct: 'Linear Workspace',
    relatedLawIds: ['jakobs-law', 'law-of-similarity', 'cognitive-load'],
  },
  {
    id: 'accessibility',
    number: 'P4',
    name: 'Accessibility',
    tagline: 'Build interfaces that work equitably for every person',
    oneLiner:
      'Design products usable by people across diverse visual, motor, auditory, cognitive abilities, devices, and environments.',
    plainEnglish:
      'Accessibility ensures no one is locked out by low contrast, mouse-only menus, missing labels, or rigid layouts. Following WCAG principles—Perceivable, Operable, Understandable, and Robust—improves clarity for everyone, including people in bright sunlight or on one hand.',
    whyItMatters:
      'Over a billion people live with some form of disability, and everyone experiences situational limits. Accessible design isn’t an edge-case compliance patch—it elevates legibility, keyboard speed, and structural quality for all users.',
    doExample:
      'Maintain ≥4.5:1 text contrast, visible keyboard focus rings, semantic headings, and never convey status by color alone.',
    dontExample:
      'Use light-gray placeholder text as the only label, rely solely on red/green dots for status, or trap keyboard focus in popups.',
    practices: [
      'Verify color contrast (WCAG AA minimum), support 200% zoom, and pair color cues with icons or text.',
      'Ensure every interactive control works seamlessly with keyboard navigation and screen-reader labels.',
      'Respect user motion preferences (prefers-reduced-motion) and keep touch targets at least 44×44px.',
    ],
    benchmarkProduct: 'GOV.UK Design System',
    relatedLawIds: ['fitts-law', 'selective-attention', 'cognitive-load'],
  },
  {
    id: 'visual-hierarchy',
    number: 'P5',
    name: 'Visual Hierarchy',
    tagline: 'Direct the eye effortlessly from what matters most to supporting detail',
    oneLiner:
      'Use scale, weight, contrast, color, and whitespace intentionally to signal importance and guide scanning in seconds.',
    plainEnglish:
      'People don’t read screens word by word—they scan for anchors. Strong visual hierarchy creates an unmistakable reading order so visitors immediately spot the page headline, primary action, and grouped details without squinting.',
    whyItMatters:
      'When every element shouts at the same size and brightness, nothing stands out. Clear hierarchy dramatically reduces decision fatigue and helps users orient themselves within the first half-second.',
    doExample:
      'Establish one dominant focal heading, one high-contrast primary CTA, muted secondary actions, and generous spacing between groups.',
    dontExample:
      'Place five bright primary-colored buttons, competing banners, and identical font weights across a crowded screen.',
    practices: [
      'Limit each viewport to one unmistakable primary focal point and at most 2–3 clear typographic levels.',
      'Use whitespace and proximity to group related controls before adding heavy boxes or divider lines.',
      'Squint-test your layout: if the most important headline and CTA don’t pop immediately, simplify contrast.',
    ],
    benchmarkProduct: 'Apple Product Pages',
    relatedLawIds: ['von-restorff-effect', 'law-of-proximity', 'law-of-pragnanz'],
  },
  {
    id: 'user-control',
    number: 'P6',
    name: 'User Control',
    tagline: 'Keep people oriented, safe, and firmly in command',
    oneLiner:
      'Give users clear orientation, easy exits, instant undo/redo, and reversible choices instead of rigid, trapped flows.',
    plainEnglish:
      'People explore interfaces confidently when they know they can back out without breaking anything. Clear breadcrumbs, cancel buttons, non-destructive undo toasts, and transparent settings keep the human in charge of the software.',
    whyItMatters:
      'Feeling trapped in an auto-advancing wizard or losing work from an accidental click destroys user trust immediately. Safety nets turn hesitant newcomers into fearless power users.',
    doExample:
      'Show an immediate “Undo” toast after archiving or deleting an item, and let users dismiss modals with Escape or backdrop click.',
    dontExample:
      'Auto-play audio, hide cancel/close controls, or trigger irreversible destructive actions without confirmation or undo.',
    practices: [
      'Prefer instant, forgiving Undo over nagging confirmation dialogs for reversible actions.',
      'Always provide a visible exit, back path, or cancel control inside multi-step flows and drawers.',
      'Communicate current system state clearly so users always know where they are and what is happening.',
    ],
    benchmarkProduct: 'Gmail Undo Send & Archive',
    relatedLawIds: ['teslers-law', 'peak-end-rule', 'flow'],
  },
  {
    id: 'context-awareness',
    number: 'P7',
    name: 'Context Awareness',
    tagline: 'Adapt gracefully to device, environment, and momentary intent',
    oneLiner:
      'Design around the user’s real-world environment, device ergonomics, connectivity, and momentary task to deliver timely relevance.',
    plainEnglish:
      'A person checking a boarding pass while walking through an airport has totally different needs than someone reviewing analytics at a dual-monitor desk. Context-aware UX surfaces the right information at the right moment without asking users to dig.',
    whyItMatters:
      'Ignoring physical and situational context produces bloated mobile screens, fragile offline states, and badly timed interruptions. Respecting context makes software feel remarkably thoughtful and calm.',
    doExample:
      'Surface a high-contrast QR ticket on mobile at departure time and gracefully queue edits when network connectivity drops.',
    dontExample:
      'Force tiny desktop data tables onto phones, interrupt focused work with promotional popups, or lose unsaved drafts offline.',
    practices: [
      'Design for thumb zones on mobile and wide scanning space on desktop rather than merely shrinking layouts.',
      'Anticipate degraded conditions: slow networks, offline states, dark ambient lighting, and interrupted sessions.',
      'Time notifications and helpful prompts to natural task boundaries instead of breaking user flow.',
    ],
    benchmarkProduct: 'Apple Wallet & Google Maps',
    relatedLawIds: ['flow', 'selective-attention', 'goal-gradient-effect'],
  },
];
