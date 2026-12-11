export type AiCategoryId =
  | 'probabilistic-foundation'
  | 'expectation-setting'
  | 'calibrated-trust'
  | 'transparency'
  | 'control-agency'
  | 'graceful-failure'
  | 'co-creation'
  | 'responsible-autonomy'
  | 'sustained-reliance';

export interface AiCategory {
  id: AiCategoryId;
  number: string;
  name: string;
  shortLabel: string;
  thesis: string;
  accentLight: string;
  accentDark: string;
  tone: 'indigo' | 'teal' | 'amber' | 'coral';
}

export interface AiTopic {
  id: string;
  number: string;
  categoryId: AiCategoryId;
  name: string;
  oneLiner: string;
  plainEnglish: string;
  whyItMatters: string;
  doPattern: string;
  dontPattern: string;
  takeaways: [string, string, string];
  relatedLawIds: string[];
}

export const AI_CATEGORIES: AiCategory[] = [
  {
    id: 'probabilistic-foundation',
    number: '01',
    name: 'Probabilistic Foundation',
    shortLabel: 'Probabilistic',
    thesis:
      'Treat models like probabilistic services, not fixed deterministic functions—design for inference, generation, and a spread of possible outputs.',
    accentLight: '#2554FF',
    accentDark: '#7A9AFF',
    tone: 'indigo',
  },
  {
    id: 'expectation-setting',
    number: '02',
    name: 'Expectation Setting',
    shortLabel: 'Expectations',
    thesis:
      'Users form mental models before they read the first result. Clarify capabilities, boundaries, and AI involvement early.',
    accentLight: '#0E7C61',
    accentDark: '#34D399',
    tone: 'teal',
  },
  {
    id: 'calibrated-trust',
    number: '03',
    name: 'Calibrated Trust',
    shortLabel: 'Trust',
    thesis:
      'Align user reliance with actual system reliability—preventing both overreliance on weak outputs and underuse of helpful assistance.',
    accentLight: '#C47B0E',
    accentDark: '#F2B84B',
    tone: 'amber',
  },
  {
    id: 'transparency',
    number: '04',
    name: 'Transparency',
    shortLabel: 'Transparency',
    thesis:
      'A black box cannot be trusted appropriately. Make reasoning, inputs, and evidence inspectable without drowning the workflow in noise.',
    accentLight: '#2554FF',
    accentDark: '#7A9AFF',
    tone: 'indigo',
  },
  {
    id: 'control-agency',
    number: '05',
    name: 'Control & Agency',
    shortLabel: 'Control',
    thesis:
      'Human and system share the wheel. Accept, reject, edit, undo, and override should always stay one gesture away.',
    accentLight: '#0E7C61',
    accentDark: '#34D399',
    tone: 'teal',
  },
  {
    id: 'graceful-failure',
    number: '06',
    name: 'Graceful Failure',
    shortLabel: 'Failure',
    thesis:
      'Error is the default case, not the edge case. Make uncertainty, recovery, and escalation first-class paths.',
    accentLight: '#D94423',
    accentDark: '#F27C5E',
    tone: 'coral',
  },
  {
    id: 'co-creation',
    number: '07',
    name: 'Co-Creation',
    shortLabel: 'Co-Creation',
    thesis:
      'Keep the artifact malleable. Treat AI output as a draft to shape and iterate on, not a rigid verdict to accept wholesale.',
    accentLight: '#C47B0E',
    accentDark: '#F2B84B',
    tone: 'amber',
  },
  {
    id: 'responsible-autonomy',
    number: '08',
    name: 'Responsible Autonomy',
    shortLabel: 'Autonomy',
    thesis:
      'The more a system acts independently, the more the interface becomes a governance surface—bound actions by stakes, reversibility, and permission.',
    accentLight: '#D94423',
    accentDark: '#F27C5E',
    tone: 'coral',
  },
  {
    id: 'sustained-reliance',
    number: '09',
    name: 'Sustained Reliance',
    shortLabel: 'Long-Term',
    thesis:
      'Healthy Human–AI interaction is built over time—manage wait states, cost, quality signals, model drift, and human ownership.',
    accentLight: '#2554FF',
    accentDark: '#7A9AFF',
    tone: 'indigo',
  },
];

export const AI_TOPICS: AiTopic[] = [
  // ─── 01: PROBABILISTIC FOUNDATION (4) ────────────────────────────────────
  {
    id: 'output-variance',
    number: '01',
    categoryId: 'probabilistic-foundation',
    name: 'Design for Output Variance',
    oneLiner:
      'Plan layouts for outputs that change length, structure, and phrasing across identical inputs.',
    plainEnglish:
      'Traditional software returns the exact same value every time you click a button. Probabilistic models generate slightly different answers every run. Interfaces must handle multi-variant options, variable text length, and flexible comparison smoothly.',
    whyItMatters:
      'Rigid containers break visually when a model returns three paragraphs instead of one sentence, and single-answer UIs hide useful alternative interpretations.',
    doPattern:
      'Offer lightweight candidate variations (e.g., 2–3 drafts) inside elastic cards that gracefully accommodate different lengths.',
    dontPattern:
      'Hardcode fixed 2-line boxes that truncate critical qualifiers or pretend one sampled generation is the only valid answer.',
    takeaways: [
      'Test every AI layout with empty, ultra-short, and unexpectedly long generated responses.',
      'Use multi-option pickers when tasks are open-ended (copywriting, layouts, summaries).',
      'Make regeneration easy while keeping previous variants accessible for side-by-side comparison.',
    ],
    relatedLawIds: ['postels-law', 'mental-model'],
  },
  {
    id: 'surface-confidence',
    number: '02',
    categoryId: 'probabilistic-foundation',
    name: 'Surface Confidence & Uncertainty',
    oneLiner:
      'Communicate when an answer is strongly grounded versus an uncertain best guess.',
    plainEnglish:
      'Models often write with smooth, authoritative prose even when guessing. Visual signals—like grounded source badges, hedged labels, or uncertainty tiers—help people immediately distinguish verified facts from speculative synthesis.',
    whyItMatters:
      'When uncertain predictions look identical to verified database records, users trust bad answers blindly until something costly breaks.',
    doPattern:
      'Use clear qualitative tiers (“High match from 4 docs” vs. “Estimated — review recommended”) rather than raw decimals.',
    dontPattern:
      'Display cryptic “73.4% confidence” floats without context or style every unverified guess as an authoritative system fact.',
    takeaways: [
      'Translate model certainty into human-actionable cues (verify, review, or ready to use).',
      'Visually separate verified system data from AI-inferred suggestions.',
      'Highlight low-confidence spans inline so reviewers know exactly where to double-check.',
    ],
    relatedLawIds: ['von-restorff-effect', 'cognitive-bias'],
  },
  {
    id: 'non-deterministic-states',
    number: '03',
    categoryId: 'probabilistic-foundation',
    name: 'Non-Deterministic State Handling',
    oneLiner:
      'Treat partial, malformed, or out-of-schema generations as normal UI states rather than crashes.',
    plainEnglish:
      'Even well-constrained models occasionally return incomplete structured fields or unexpected formats. Resilient UIs degrade gracefully—rendering the valid fields while inviting quick user completion on anything missing.',
    whyItMatters:
      'Throwing a raw error modal whenever one optional field fails breaks user flow and wastes otherwise helpful output.',
    doPattern:
      'Render valid extracted fields immediately and highlight missing slots with editable placeholders.',
    dontPattern:
      'Discard the entire AI response and display a blank error screen if one non-critical property is absent.',
    takeaways: [
      'Validate generated payloads at the UI boundary with safe defaults for every field.',
      'Separate hard failures from partial completions so users can still salvage useful work.',
      'Log schema drift silently while presenting calm, actionable copy to the user.',
    ],
    relatedLawIds: ['postels-law', 'teslers-law'],
  },
  {
    id: 'progressive-streaming',
    number: '04',
    categoryId: 'probabilistic-foundation',
    name: 'Latency-Aware Progressive Streaming',
    oneLiner:
      'Stream meaningful structure early so multi-second inference feels responsive and legible.',
    plainEnglish:
      'AI inference frequently exceeds the 400ms Doherty Threshold. Streaming tokens, step indicators, and skeleton previews reassure users that the system is actively working and let them start reading—or stop early—without waiting.',
    whyItMatters:
      'Staring at a frozen spinner for 8 seconds feels broken and triggers repeated clicks or abandonment.',
    doPattern:
      'Show clear phase cues (“Searching docs → Drafting summary”) and stream structured output smoothly without layout jump.',
    dontPattern:
      'Block the entire screen with a vague pulsing dots animation for 10 seconds before dumping a wall of text.',
    takeaways: [
      'Acknowledge user input within 100ms with an immediate visual state transition.',
      'Keep scroll behavior calm during streaming so users aren’t ripped away from what they are reading.',
      'Always expose a Stop button while streaming so users can redirect off-track generations early.',
    ],
    relatedLawIds: ['doherty-threshold', 'flow'],
  },

  // ─── 02: EXPECTATION SETTING (4) ─────────────────────────────────────────
  {
    id: 'capability-boundaries',
    number: '05',
    categoryId: 'expectation-setting',
    name: 'Clear Capability Boundaries',
    oneLiner:
      'State plainly what the AI can do well and what sits outside its scope before the user begins.',
    plainEnglish:
      'An empty text box invites users to expect magic—and suffer sharp disappointment when the tool cannot access private files, live pricing, or external apps. Setting concrete scope upfront aligns mental models immediately.',
    whyItMatters:
      'Users judge an AI tool harshly when it fails at a task they wrongly assumed it supported, even if it excels at its intended job.',
    doPattern:
      'Display concise scope cues right beside the input (“Summarizes uploaded PDFs · Does not browse live web”).',
    dontPattern:
      'Greet users with a vague “Ask me anything!” box when the assistant only supports a narrow internal knowledge base.',
    takeaways: [
      'Name exact connected data sources and actions right where the user initiates a prompt.',
      'Avoid anthropomorphic promises that imply human judgment or real-time omniscience.',
      'When a request falls outside scope, explain the boundary clearly and suggest a valid next step.',
    ],
    relatedLawIds: ['mental-model', 'jakobs-law'],
  },
  {
    id: 'upfront-ai-disclosure',
    number: '06',
    categoryId: 'expectation-setting',
    name: 'Upfront AI Disclosure & Framing',
    oneLiner:
      'Make AI participation unmistakable whenever content is generated, ranked, or altered by a model.',
    plainEnglish:
      'Users deserve to know whether they are reading human-authored documentation, teammate messages, or model-generated synthesis. Subtle, consistent attribution builds honesty without cluttering the interface.',
    whyItMatters:
      'Hidden AI output erodes trust once discovered and blurs accountability when subtle inaccuracies slip into decisions.',
    doPattern:
      'Label AI-drafted sections cleanly (“AI Draft · Editable”) and distinguish them visually from verified human records.',
    dontPattern:
      'Disguise automated replies as human customer-support messages or mix synthetic summaries seamlessly into legal facts.',
    takeaways: [
      'Use consistent, calm visual styling to mark generated content across the entire product.',
      'Clarify who authored or approved an artifact once a human edits an AI draft.',
      'Avoid gimmicky sparkle clutter—focus on clear, honest provenance labels.',
    ],
    relatedLawIds: ['law-of-common-region', 'mental-model'],
  },
  {
    id: 'prompt-scaffolds',
    number: '07',
    categoryId: 'expectation-setting',
    name: 'Guided Prompt Scaffolds & Examples',
    oneLiner:
      'Replace intimidating blank boxes with concrete starter prompts, structured controls, and templates.',
    plainEnglish:
      'Most users aren’t prompt engineers. Showing 3–4 realistic starter examples or structured filters (tone, length, audience) teaches the system’s sweet spot in two seconds and eliminates blank-page paralysis.',
    whyItMatters:
      'Blank chat boxes inflate cognitive load and produce vague inputs that lead to weak first impressions.',
    doPattern:
      'Offer clickable domain-specific starters plus optional structured chips for format, tone, or context scope.',
    dontPattern:
      'Drop newcomers into an empty prompt input expecting them to guess magic phrasing for good results.',
    takeaways: [
      'Curate 3–4 high-value starter prompts that reflect real user workflows (respecting Hick’s Law).',
      'Use direct UI controls (sliders, dropdowns, toggles) whenever structured parameters beat free-text prompting.',
      'Show brief example outputs so users immediately understand the quality and shape of results.',
    ],
    relatedLawIds: ['hicks-law', 'paradox-of-the-active-user', 'choice-overload'],
  },
  {
    id: 'honest-limitations',
    number: '08',
    categoryId: 'expectation-setting',
    name: 'Honest Limitation Signaling',
    oneLiner:
      'Surface data freshness, knowledge cutoffs, and accuracy limits right where they matter.',
    plainEnglish:
      'Generic legal disclaimers buried in tiny footer text get ignored immediately. Effective limitation cues are specific, contextual, and placed right beside high-impact outputs (like financial figures or medical summaries).',
    whyItMatters:
      'Specific warnings protect users from real mistakes, whereas repetitive blanket disclaimers create banner blindness.',
    doPattern:
      'Show contextual notices like “Based on Q2 reports only—verify live figures before publishing.”',
    dontPattern:
      'Rely exclusively on a tiny generic “AI can make mistakes” caption beneath every single message regardless of risk.',
    takeaways: [
      'Tie limitation cues directly to data freshness, missing permissions, or domain risk.',
      'Place verification prompts where users act (e.g., before sending or exporting), not only in onboarding.',
      'Avoid warning fatigue by calibrating visual urgency to actual stakes.',
    ],
    relatedLawIds: ['selective-attention', 'cognitive-bias'],
  },

  // ─── 03: CALIBRATED TRUST (5) ────────────────────────────────────────────
  {
    id: 'countering-automation-bias',
    number: '09',
    categoryId: 'calibrated-trust',
    name: 'Countering Automation Bias',
    oneLiner:
      'Design review flows that keep users actively evaluating outputs rather than rubber-stamping them.',
    plainEnglish:
      'Humans naturally default to accepting fluent, confident computer suggestions—especially when tired or rushed. Presenting key assumptions, highlighting changes, or showing alternatives nudges healthy critical review.',
    whyItMatters:
      'Silent rubber-stamping turns minor AI hallucinations into shipped bugs, broken contracts, or flawed clinical notes.',
    doPattern:
      'Highlight exact changed fields and ask reviewers to confirm critical values before committing.',
    dontPattern:
      'Auto-fill 20 sensitive fields in one click with a single bright “Approve All” button and no diff view.',
    takeaways: [
      'Use visual diffs or side-by-side comparisons when AI modifies existing user work.',
      'Avoid pre-selecting high-stakes recommendations when human judgment is required.',
      'Surface counter-arguments or alternative hypotheses in analytical workflows.',
    ],
    relatedLawIds: ['cognitive-bias', 'selective-attention'],
  },
  {
    id: 'high-stakes-friction',
    number: '10',
    categoryId: 'calibrated-trust',
    name: 'Friction at High-Stakes Decisions',
    oneLiner:
      'Introduce intentional, helpful pauses before irreversible or high-impact AI actions.',
    plainEnglish:
      'Speed is great for drafting a note, but dangerous when emailing 5,000 customers or deleting production data. Deliberate review checkpoints match interaction friction to the real-world consequence of an error.',
    whyItMatters:
      'Zero-friction execution on probabilistic actions amplifies rare mistakes into catastrophic outcomes.',
    doPattern:
      'Summarize exact recipients, side effects, and preview output in a clean confirmation step before executing.',
    dontPattern:
      'Allow a single ambiguous chat message to immediately send external emails or charge payment methods.',
    takeaways: [
      'Map every AI action on a 2×2 matrix of reversibility and real-world impact.',
      'Make low-stakes actions effortless and high-stakes actions deliberately inspectable.',
      'Summarize what will change in plain language rather than dumping raw JSON parameters.',
    ],
    relatedLawIds: ['peak-end-rule', 'cognitive-load'],
  },
  {
    id: 'earned-trust-track-record',
    number: '11',
    categoryId: 'calibrated-trust',
    name: 'Earned Trust Through Track Record',
    oneLiner:
      'Let reliability accumulate gradually through small, verifiable wins before asking for broad delegation.',
    plainEnglish:
      'Users don’t trust an AI assistant on day one because a marketing hero tells them to. Starting with transparent, low-risk assistive tasks lets people observe accuracy firsthand and progressively expand delegation.',
    whyItMatters:
      'Asking for full autonomy too early triggers automation aversion—users disable the feature permanently after a single awkward mistake.',
    doPattern:
      'Begin in “Suggest & Draft” mode, then offer opt-in automation once the user consistently accepts similar suggestions.',
    dontPattern:
      'Turn on autonomous inbox replies or automatic calendar rescheduling by default for brand-new accounts.',
    takeaways: [
      'Design a progressive trust ladder: suggest → co-edit → approve → delegate.',
      'Show clear summaries of past successful runs to ground user confidence in evidence.',
      'Let users dial autonomy back down anytime without losing their setup.',
    ],
    relatedLawIds: ['goal-gradient-effect', 'mental-model'],
  },
  {
    id: 'verification-over-polish',
    number: '12',
    categoryId: 'calibrated-trust',
    name: 'Verification Cues Over Polish',
    oneLiner:
      'Prioritize quick fact-checking paths over overly smooth, authoritative prose.',
    plainEnglish:
      'Polished typography and confident tone trigger the Aesthetic-Usability Effect—making wrong answers feel true. Pairing outputs with fast click-to-verify links, quoted excerpts, and source timestamps keeps trust anchored in truth.',
    whyItMatters:
      'When checking a claim takes five minutes and accepting it takes one second, users will skip verification every time.',
    doPattern:
      'Attach clickable inline citations that jump straight to the highlighted passage in the original source document.',
    dontPattern:
      'Present a slick executive brief with zero links to underlying numbers, quotes, or dates.',
    takeaways: [
      'Make verifying a claim nearly as fast as reading it (one hover or click).',
      'Quote exact source snippets when summarizing policy, legal, or numeric material.',
      'Ensure visual polish reinforces clarity rather than masking unverified assumptions.',
    ],
    relatedLawIds: ['aesthetic-usability-effect', 'von-restorff-effect'],
  },
  {
    id: 'skepticism-prompts',
    number: '13',
    categoryId: 'calibrated-trust',
    name: 'Appropriate Skepticism Prompts',
    oneLiner:
      'Nudge users to double-check specific fragile claims like dates, calculations, and edge cases.',
    plainEnglish:
      'Not every sentence carries equal risk. Highlighting specific fragile elements—extracted numbers, inferred dates, or ungrounded assertions—channels human attention precisely where models are most fallible.',
    whyItMatters:
      'Focused review cues dramatically improve error detection without overwhelming users with noise.',
    doPattern:
      'Flag unverified dates or missing citations with subtle dotted underlines and a quick “Check source” tooltip.',
    dontPattern:
      'Treat every paragraph with equal visual weight when one sentence contains an unverified numeric projection.',
    takeaways: [
      'Direct human scrutiny specifically toward ungrounded or high-impact spans.',
      'Avoid crying wolf—reserve verification badges for genuinely uncertain claims.',
      'Let users resolve or confirm flagged items with a single click.',
    ],
    relatedLawIds: ['selective-attention', 'chunking'],
  },

  // ─── 04: TRANSPARENCY (4) ────────────────────────────────────────────────
  {
    id: 'source-attribution',
    number: '14',
    categoryId: 'transparency',
    name: 'Inline Source Attribution & Grounding',
    oneLiner:
      'Link claims directly to the documents, records, or tools that produced them.',
    plainEnglish:
      'Grounded citations turn an opaque answer into an auditable brief. Showing exact document names, timestamps, and snippets inline lets users judge source quality in seconds.',
    whyItMatters:
      'Without provenance, users cannot tell whether an answer came from an official 2026 spec or an outdated draft.',
    doPattern:
      'Render numbered inline chips that preview the exact source excerpt and last-updated date on hover or click.',
    dontPattern:
      'Dump a disconnected list of 12 generic links at the bottom without showing which claim came from where.',
    takeaways: [
      'Tie each factual claim to its exact source passage whenever retrieval is used.',
      'Display source freshness (date/version) so users spot stale references instantly.',
      'Clearly label statements synthesized without a direct backing source.',
    ],
    relatedLawIds: ['law-of-uniform-connectedness', 'law-of-proximity'],
  },
  {
    id: 'progressive-reasoning',
    number: '15',
    categoryId: 'transparency',
    name: 'Progressive Disclosure of Reasoning',
    oneLiner:
      'Keep the main answer clean while letting curious or skeptical users expand the reasoning steps.',
    plainEnglish:
      'Dumping 1,000 words of internal chain-of-thought onto every screen overwhelms working memory. Summarizing the clean answer up front with an expandable “How this was derived” drawer respects both speed and auditability.',
    whyItMatters:
      'Too little explanation breeds distrust; too much explanation creates cognitive overload and gets ignored.',
    doPattern:
      'Present a concise answer first with a collapsible accordion showing steps taken, tools queried, and assumptions made.',
    dontPattern:
      'Force every user to scroll past verbose raw debug logs before seeing the actual response.',
    takeaways: [
      'Layer transparency into 3 depths: concise result → brief rationale summary → full inspectable trace.',
      'Write reasoning summaries in plain user language rather than raw model token jargon.',
      'Remember the user’s preferred detail level across sessions.',
    ],
    relatedLawIds: ['cognitive-load', 'chunking', 'millers-law'],
  },
  {
    id: 'context-visibility',
    number: '16',
    categoryId: 'transparency',
    name: 'Context & Input Scope Visibility',
    oneLiner:
      'Show exactly which files, tabs, memories, or constraints the AI is currently reading.',
    plainEnglish:
      'Users frequently wonder “Can it see my open file? Does it remember what I said yesterday?” Making active context chips visible—and removable—eliminates guesswork and protects privacy.',
    whyItMatters:
      'Invisible context leads to creepy surprises, privacy anxiety, and confusing answers polluted by irrelevant past chats.',
    doPattern:
      'Display removable context chips above the input (“Using: Q3_Deck.pdf, Brand_Voice · Clear”).',
    dontPattern:
      'Silently inject hidden account history or background documents without telling the user what influenced the reply.',
    takeaways: [
      'Show active files, selections, and saved memory explicitly near the prompt area.',
      'Let users add or detach context items with one click.',
      'Indicate clearly when a fresh session starts without prior memory.',
    ],
    relatedLawIds: ['working-memory', 'law-of-common-region'],
  },
  {
    id: 'facts-vs-inferences',
    number: '17',
    categoryId: 'transparency',
    name: 'Distinguishing Facts from Inferences',
    oneLiner:
      'Visually separate observed input data from AI-generated interpretations and recommendations.',
    plainEnglish:
      'When an assistant summarizes a customer call or spreadsheet, mixing verbatim quotes with speculative sentiment analysis blurs reality. Grouping observed facts separately from inferred takeaways keeps judgment sharp.',
    whyItMatters:
      'Decision-makers need to know what was actually said versus what the model hypothesized.',
    doPattern:
      'Structure cards into distinct sections: “Key Quotes & Data” followed by “Suggested Interpretation”.',
    dontPattern:
      'Blend direct user metrics and speculative model opinions into a single undifferentiated paragraph.',
    takeaways: [
      'Use typography, labels, or layout grouping to separate direct observations from model synthesis.',
      'Avoid presenting speculative recommendations as objective facts.',
      'Preserve exact numbers and verbatim quotes unchanged wherever precision matters.',
    ],
    relatedLawIds: ['law-of-common-region', 'law-of-similarity'],
  },

  // ─── 05: CONTROL & AGENCY (5) ────────────────────────────────────────────
  {
    id: 'one-gesture-actions',
    number: '18',
    categoryId: 'control-agency',
    name: 'One-Gesture Accept, Reject & Edit',
    oneLiner:
      'Keep primary steering controls immediately reachable right next to every AI suggestion.',
    plainEnglish:
      'When an assistant suggests a reply, formula, or design tweak, users shouldn’t hunt through menus to act on it. Clear inline Accept, Edit, and Dismiss controls keep momentum effortless.',
    whyItMatters:
      'High effort to reject or adjust suggestions pushes users either to accept mediocre output or turn off AI altogether.',
    doPattern:
      'Anchor compact Accept, Edit, and Dismiss buttons directly to the suggestion card with keyboard shortcuts.',
    dontPattern:
      'Overwrite user content automatically without an explicit accept path or bury Reject inside a three-dot menu.',
    takeaways: [
      'Apply Fitts’s Law: place Accept/Dismiss right where the user’s eyes finish reading the suggestion.',
      'Support fast keyboard shortcuts (Tab to accept, Esc to dismiss) for power workflows.',
      'Treat “Dismiss” as a clean, guilt-free action—never nag users for rejecting a suggestion.',
    ],
    relatedLawIds: ['fitts-law', 'flow'],
  },
  {
    id: 'interruptible-generation',
    number: '19',
    categoryId: 'control-agency',
    name: 'Interruptible Generation & Stop Controls',
    oneLiner:
      'Let users pause, stop, or redirect an AI run the instant it heads in the wrong direction.',
    plainEnglish:
      'Watching an AI slowly generate three pages of the wrong answer while the UI is locked feels infuriating. An immediate Stop button—preserving whatever useful partial output was already produced—restores control.',
    whyItMatters:
      'Uninterruptible runs waste user time, burn compute cost, and make the human feel like a passenger instead of the driver.',
    doPattern:
      'Turn the Send button into a clear Stop control during generation and keep the prompt immediately editable.',
    dontPattern:
      'Lock the entire composer and force users to wait 20 seconds for an off-track generation to finish.',
    takeaways: [
      'Ensure Stop cancels network work cleanly and preserves partial output instead of wiping it.',
      'Let users refine their original prompt in place right after stopping.',
      'For multi-step agents, allow pausing between steps to steer mid-flight.',
    ],
    relatedLawIds: ['doherty-threshold', 'flow'],
  },
  {
    id: 'scoped-regeneration',
    number: '20',
    categoryId: 'control-agency',
    name: 'Scoped Regeneration & Steering',
    oneLiner:
      'Allow users to adjust a single paragraph, tone, or constraint without throwing away the whole result.',
    plainEnglish:
      'When 85% of a generated output is great and only the conclusion feels off, forcing a full regeneration risks breaking the parts the user already liked. Scoped controls let users refine cleanly.',
    whyItMatters:
      'Full-page regeneration feels like pulling a slot-machine lever; targeted steering turns AI into a precision tool.',
    doPattern:
      'Provide quick section-level actions (“Shorten this paragraph”, “Make warmer”, “Regenerate only intro”).',
    dontPattern:
      'Offer only a single global “Retry” button that discards the entire artifact every time.',
    takeaways: [
      'Enable locking approved sections while regenerating remaining parts.',
      'Offer direct steering chips (Shorter, More Formal, Simpler) alongside free-text refinement.',
      'Preserve formatting and user edits whenever regenerating adjacent content.',
    ],
    relatedLawIds: ['teslers-law', 'goal-gradient-effect'],
  },
  {
    id: 'instant-rollback',
    number: '21',
    categoryId: 'control-agency',
    name: 'Instant Rollback & Version History',
    oneLiner:
      'Make every AI edit safely reversible with clear version snapshots and one-click undo.',
    plainEnglish:
      'Users experiment boldly when they know their previous draft is one click away. Tracking lightweight checkpoints before and after AI transformations removes fear of losing good work.',
    whyItMatters:
      'One destructive AI rewrite that wipes out a user’s carefully written text causes permanent distrust.',
    doPattern:
      'Save an automatic pre-AI checkpoint and display a clear “Undo AI edit” action and version switcher.',
    dontPattern:
      'Mutate the document in place without integrating cleanly into the standard Undo stack (Cmd/Ctrl+Z).',
    takeaways: [
      'Always hook AI transformations into native Undo/Redo history.',
      'Let users compare “Before AI” and “After AI” side by side.',
      'Keep earlier regenerated candidates browsable (e.g., 1 / 3) so great drafts are never lost.',
    ],
    relatedLawIds: ['peak-end-rule', 'zeigarnik-effect'],
  },
  {
    id: 'persistent-manual-override',
    number: '22',
    categoryId: 'control-agency',
    name: 'Persistent Manual Override',
    oneLiner:
      'Honor manual user edits permanently—never let AI silently overwrite human corrections.',
    plainEnglish:
      'Nothing frustrates users faster than fixing an AI mistake only to watch the system revert it back on the next refresh. Human decisions must always outrank automated guesses.',
    whyItMatters:
      'Fighting an overly insistent system creates learned helplessness and drives users to abandon automation.',
    doPattern:
      'Lock manually edited fields with a subtle indicator and keep user preferences sticky across future runs.',
    dontPattern:
      'Re-run auto-categorization or auto-formatting that clobbers values the user explicitly corrected.',
    takeaways: [
      'Treat manual user input as the highest-priority source of truth in state reconciliation.',
      'Allow opting out of specific AI features cleanly without breaking the core product.',
      'Learn from repeated manual overrides only with clear user consent.',
    ],
    relatedLawIds: ['mental-model', 'jakobs-law'],
  },

  // ─── 06: GRACEFUL FAILURE (5) ────────────────────────────────────────────
  {
    id: 'partial-output-fallbacks',
    number: '23',
    categoryId: 'graceful-failure',
    name: 'Safe Partial-Output Fallbacks',
    oneLiner:
      'Deliver whatever verified value succeeded instead of collapsing into an all-or-nothing error.',
    plainEnglish:
      'If an AI workflow successfully analyzes 4 of 5 attachments and times out on the fifth, show the 4 completed insights clearly and offer a targeted retry on the single failed item.',
    whyItMatters:
      'Preserving partial progress respects user time and softens the emotional sting of probabilistic glitches.',
    doPattern:
      'Display completed results cleanly alongside an inline status pill: “1 file couldn’t be read · Retry”.',
    dontPattern:
      'Abort the entire batch and show a generic “Something went wrong. Please try again.” screen.',
    takeaways: [
      'Isolate failures per item or step so healthy results still reach the user.',
      'Offer a deterministic non-AI fallback (manual search, standard form) whenever models stall.',
      'Preserve the user’s original input intact so they never have to retype after an error.',
    ],
    relatedLawIds: ['peak-end-rule', 'postels-law'],
  },
  {
    id: 'consequence-aware-recovery',
    number: '24',
    categoryId: 'graceful-failure',
    name: 'Consequence-Aware Recovery Paths',
    oneLiner:
      'Design error recovery around what actually went wrong—not just a generic retry button.',
    plainEnglish:
      'Retrying a prompt that lacked permissions or referenced a deleted file will fail identically twice. Good recovery paths diagnose the root cause and offer concrete repairs (attach file, shorten input, switch model).',
    whyItMatters:
      'Meaningful recovery turns dead-end frustration into quick, confident forward motion.',
    doPattern:
      'Explain clearly: “This file exceeds the 25MB limit — summarize pages 1–20 or split the PDF.”',
    dontPattern:
      'Repeat a cryptic “Error 429 / Inference failed” toast with no explanation or next action.',
    takeaways: [
      'Translate technical model errors (timeouts, safety filters, context limits) into plain human choices.',
      'For external side effects, show exactly what completed and what remains undone.',
      'End recovery cleanly so the Peak-End impression stays trustworthy.',
    ],
    relatedLawIds: ['peak-end-rule', 'cognitive-load'],
  },
  {
    id: 'low-friction-correction',
    number: '25',
    categoryId: 'graceful-failure',
    name: 'Low-Friction Correction Loops',
    oneLiner:
      'Make correcting a misunderstanding faster than starting over from scratch.',
    plainEnglish:
      'Users shouldn’t have to rewrite a 3-sentence prompt just because the AI misinterpreted one word. Inline chips to tweak assumptions (“Did you mean 2026 Q1?”) make repair effortless.',
    whyItMatters:
      'Fast, forgiving correction loops keep users in flow and dramatically increase task completion.',
    doPattern:
      'Expose key detected parameters as clickable chips (“Scope: Last 30 days”, “Currency: USD”) that users can flip inline.',
    dontPattern:
      'Hide interpreted filters inside a wall of prose so users must argue in chat to fix one date range.',
    takeaways: [
      'Surface interpreted intent and constraints as editable UI pills.',
      'Allow direct editing of the generated output instead of forcing round-trip chat corrections.',
      'Capture quick thumbs/correction feedback cleanly without interrupting the task.',
    ],
    relatedLawIds: ['fitts-law', 'flow'],
  },
  {
    id: 'human-escalation',
    number: '26',
    categoryId: 'graceful-failure',
    name: 'Clear Escalation to Human Support',
    oneLiner:
      'Provide a dignified, zero-loop handoff to a human whenever AI hits its ceiling.',
    plainEnglish:
      'Trapping a stressed user in a circular AI chat loop destroys brand loyalty. When confidence is low, emotions run high, or retries fail twice, offer a direct human handoff carrying full conversation context.',
    whyItMatters:
      'Knowing a real human backstop exists actually increases willingness to try AI assistance in the first place.',
    doPattern:
      'Offer “Connect with a specialist” after two unsuccessful attempts and automatically pass a summary so the user never repeats themselves.',
    dontPattern:
      'Bury human support links or force frustrated users to re-explain their entire issue from zero after a handoff.',
    takeaways: [
      'Detect stuck loops (repeated similar queries or negative feedback) and proactively surface escalation.',
      'Transfer full verified context cleanly to the human agent—and show the user what is being shared.',
      'Be honest about human response times and expectations during handoff.',
    ],
    relatedLawIds: ['peak-end-rule', 'zeigarnik-effect'],
  },
  {
    id: 'clarify-before-guessing',
    number: '27',
    categoryId: 'graceful-failure',
    name: 'Ambiguity Clarification Before Guessing',
    oneLiner:
      'Ask one crisp clarifying question when intent is genuinely ambiguous and the cost of guessing wrong is high.',
    plainEnglish:
      'When a short request could mean three very different things, barreling ahead wastes time. Asking 1–2 quick multiple-choice clarifications saves rounds of backtracking—while staying respectful of user speed.',
    whyItMatters:
      'Targeted clarification prevents misaligned outputs while demonstrating thoughtful competence.',
    doPattern:
      'Offer 2–3 clickable intent chips (“Compare pricing plans”, “Summarize feature gaps”, “Draft exec email”) before generating.',
    dontPattern:
      'Interrogate users with a 6-question survey for trivial tasks, or blindly guess on ambiguous high-stakes requests.',
    takeaways: [
      'Clarify only when ambiguity meaningfully changes the output or carries real stakes.',
      'Prefer 1-click option pills over open-ended follow-up questions.',
      'State your sensible default assumption when proceeding without asking so users can easily override it.',
    ],
    relatedLawIds: ['hicks-law', 'choice-overload'],
  },

  // ─── 07: CO-CREATION (4) ─────────────────────────────────────────────────
  {
    id: 'draft-first-canvas',
    number: '28',
    categoryId: 'co-creation',
    name: 'Draft-First Canvas Workflows',
    oneLiner:
      'Present generated artifacts inside a shared editable workspace rather than trapped inside chat bubbles.',
    plainEnglish:
      'Linear chat works great for quick Q&A, but terrible for iteratively writing documents, code, or designs. A side-by-side canvas treats the artifact as a living workspace both human and AI refine together.',
    whyItMatters:
      'Chat threads bury the latest version in scrolling history and force constant copy-pasting.',
    doPattern:
      'Pair a focused editable document/canvas with lightweight inline AI tools that update the artifact cleanly.',
    dontPattern:
      'Force users to copy-paste 800-word drafts out of narrow chat bubbles after every tiny tweak.',
    takeaways: [
      'Choose the right interaction surface: chat for exploration, canvas for iterative creation.',
      'Keep the artifact directly editable by keyboard and mouse at all times.',
      'Highlight AI contributions subtly so the user always tracks what changed.',
    ],
    relatedLawIds: ['flow', 'working-memory'],
  },
  {
    id: 'granular-inline-remix',
    number: '29',
    categoryId: 'co-creation',
    name: 'Granular Inline Selection & Remix',
    oneLiner:
      'Let users point to an exact sentence, region, or component to refine it in place.',
    plainEnglish:
      'Pointing directly at a paragraph and saying “make this punchier” is vastly faster than describing “the third paragraph from the bottom” in text. Spatial selection bridges human intent and model action seamlessly.',
    whyItMatters:
      'Deictic pointing (“this part right here”) eliminates tedious verbal descriptions and keeps creative momentum high.',
    doPattern:
      'Show a calm floating toolbar on text or element selection with quick remix actions and a mini prompt input.',
    dontPattern:
      'Force users to describe spatial locations in prose inside a separate sidebar chat.',
    takeaways: [
      'Anchor inline AI controls cleanly near the user’s selection without obscuring surrounding context.',
      'Preview the proposed inline replacement as a diff before applying.',
      'Keep quick transformations to 3–5 high-value presets to avoid toolbar bloat.',
    ],
    relatedLawIds: ['fitts-law', 'law-of-proximity'],
  },
  {
    id: 'shared-iterative-context',
    number: '30',
    categoryId: 'co-creation',
    name: 'Shared Memory & Iterative Context',
    oneLiner:
      'Maintain lightweight working constraints—like tone, audience, or style—across refinement rounds.',
    plainEnglish:
      'Great collaborators remember the brief while iterating. Displaying pinned project guidelines (“Audience: Beginners · Tone: Warm”) ensures subsequent AI edits stay coherent without repeating instructions.',
    whyItMatters:
      'Having to restate the same style guidelines on every prompt breaks creative flow and adds cognitive friction.',
    doPattern:
      'Pin editable brief cards or style rules that guide every generation within the workspace.',
    dontPattern:
      'Forget established constraints two turns later or store invisible style rules users cannot inspect or edit.',
    takeaways: [
      'Make shared creative constraints visible, editable, and toggleable.',
      'Scope project memory cleanly per workspace so unrelated briefs don’t bleed together.',
      'Summarize evolving decisions in a compact brief panel.',
    ],
    relatedLawIds: ['working-memory', 'law-of-common-region'],
  },
  {
    id: 'preserving-human-authorship',
    number: '31',
    categoryId: 'co-creation',
    name: 'Preserving Human Authorship & Voice',
    oneLiner:
      'Amplify the user’s distinct perspective instead of flattening everything into generic AI tone.',
    plainEnglish:
      'People want tools that help them express their own ideas faster—not robotic prose that strips away personality. Supporting personal voice samples, minimal-touch editing, and creative prompts preserves pride of ownership.',
    whyItMatters:
      'When AI overwrites a creator’s voice with bland clichés, users feel alienated from their own work.',
    doPattern:
      'Offer “Light polish (preserve my voice)” alongside heavier restructuring options.',
    dontPattern:
      'Automatically rewrite concise human sentences into verbose, buzzword-heavy corporate templates.',
    takeaways: [
      'Default to minimal, respectful edits when refining user-authored content.',
      'Allow users to provide their own examples or tone sliders to anchor voice.',
      'Frame AI as a thinking partner—asking thought-provoking questions rather than replacing judgment.',
    ],
    relatedLawIds: ['aesthetic-usability-effect', 'flow'],
  },

  // ─── 08: RESPONSIBLE AUTONOMY (4) ────────────────────────────────────────
  {
    id: 'permission-tiers',
    number: '32',
    categoryId: 'responsible-autonomy',
    name: 'Permission Tiers by Stakes & Reversibility',
    oneLiner:
      'Grant agents narrow, explicit permissions scaled directly to task risk and reversibility.',
    plainEnglish:
      'Reading calendar availability is low-risk; canceling a client meeting or moving money is high-risk. Tiered permissions (Read-only → Draft → Ask before acting → Auto-run) keep autonomous agents safe and predictable.',
    whyItMatters:
      'Binary all-or-nothing permissions force users to choose between crippled usefulness and unacceptable risk.',
    doPattern:
      'Present crisp per-capability switches (“Read inbox: Auto · Send emails: Ask every time”).',
    dontPattern:
      'Request blanket write/delete permissions across every connected account during onboarding.',
    takeaways: [
      'Start every new integration at the safest read-only or draft-only permission tier.',
      'Require explicit human approval whenever actions cross external boundaries (sending, publishing, purchasing).',
      'Make revoking or narrowing agent permissions effortless in one screen.',
    ],
    relatedLawIds: ['occams-razor', 'hicks-law'],
  },
  {
    id: 'pre-execution-previews',
    number: '33',
    categoryId: 'responsible-autonomy',
    name: 'Pre-Execution Action Previews & Checkpoints',
    oneLiner:
      'Show a clear plan of intended actions and side effects before an agent executes them.',
    plainEnglish:
      'Before an autonomous workflow updates 14 records or triggers API calls, show a human-readable execution plan with checkboxes. Users can approve the whole plan, uncheck a single risky step, or edit parameters.',
    whyItMatters:
      'Previewing plans catches misunderstandings before they touch real data—when fixing a mistake costs zero.',
    doPattern:
      'Render a clean 3-step dry-run plan card (“1. Filter 12 rows · 2. Draft summary · 3. Save to Notion”) with Approve / Edit.',
    dontPattern:
      'Execute multi-step external tool calls silently in the background and only report what happened afterward.',
    takeaways: [
      'Always summarize scope (how many records, which destination, who gets notified) before execution.',
      'Let users selectively uncheck or tweak individual steps inside a proposed plan.',
      'Clearly distinguish dry-run previews from live committed actions.',
    ],
    relatedLawIds: ['chunking', 'cognitive-load'],
  },
  {
    id: 'scoped-delegation',
    number: '34',
    categoryId: 'responsible-autonomy',
    name: 'Scoped Delegation & Guardrail Policies',
    oneLiner:
      'Define explicit budgets, time bounds, and stop conditions whenever delegating background tasks.',
    plainEnglish:
      'Delegation feels safe when boundaries are crisp: “Spend at most $20, only touch the Staging workspace, and pause if any test fails.” Clear guardrails turn open-ended autonomy into trustworthy delegation.',
    whyItMatters:
      'Unbounded autonomous loops can spiral in cost, spam collaborators, or drift far from original intent.',
    doPattern:
      'Include simple guardrail presets (max steps, budget cap, allowed folders) right in the delegation setup.',
    dontPattern:
      'Launch background agents with unlimited retries, open budgets, and no automatic stop rules.',
    takeaways: [
      'Set sensible default guardrails automatically so beginners stay protected without configuring complex rules.',
      'Notify users cleanly when an agent pauses because it hit a boundary.',
      'Provide a prominent global “Pause All Agents” kill switch for instant peace of mind.',
    ],
    relatedLawIds: ['teslers-law', 'law-of-pragnanz'],
  },
  {
    id: 'auditable-activity-logs',
    number: '35',
    categoryId: 'responsible-autonomy',
    name: 'Auditable Agent Activity Logs',
    oneLiner:
      'Maintain a clear, human-readable timeline of every tool call, decision, and change made autonomously.',
    plainEnglish:
      'When work happens while the user isn’t watching, accountability depends on an easy-to-scan ledger. Showing what changed, when, why, and how to revert builds institutional confidence in autonomous tools.',
    whyItMatters:
      'Without an inspectable trail, teams cannot debug errors, comply with audits, or trust background automation.',
    doPattern:
      'Provide a chronological activity feed grouped by run, with plain-English action summaries and one-click rollback.',
    dontPattern:
      'Bury agent activity inside unformatted server logs or hide automated edits inside normal user history.',
    takeaways: [
      'Clearly distinguish agent-performed actions from human-performed actions in shared timelines.',
      'Group granular sub-steps under high-level task summaries so logs remain scannable.',
      'Link every logged change directly to the affected object and its undo action.',
    ],
    relatedLawIds: ['serial-position-effect', 'chunking'],
  },

  // ─── 09: SUSTAINED RELIANCE (4) ──────────────────────────────────────────
  {
    id: 'cost-quota-awareness',
    number: '36',
    categoryId: 'sustained-reliance',
    name: 'Transparent Cost, Quota & Token Awareness',
    oneLiner:
      'Keep usage, speed trade-offs, and resource consumption calm, predictable, and surprise-free.',
    plainEnglish:
      'Heavy AI runs consume real compute, credits, or rate limits. Communicating light vs. deep modes clearly—and warning gently before expensive batch operations—prevents bill shock and sudden mid-task lockouts.',
    whyItMatters:
      'Unexpected usage caps or opaque credit drain create resentment and erode long-term product trust.',
    doPattern:
      'Translate abstract tokens into human units (“~3 credits · Fast mode” vs. “~12 credits · Deep research”) before running.',
    dontPattern:
      'Abruptly block a user mid-project with a harsh paywall after giving zero prior visibility into remaining quota.',
    takeaways: [
      'Express cost in understandable task units rather than cryptic raw token math whenever possible.',
      'Show gentle progress cues as users approach limits, with graceful downgrade options.',
      'Let users pick fast/economical models for routine work and deeper models when needed.',
    ],
    relatedLawIds: ['mental-model', 'pareto-principle'],
  },
  {
    id: 'productive-wait-states',
    number: '37',
    categoryId: 'sustained-reliance',
    name: 'Productive Wait States & Background Runs',
    oneLiner:
      'Design long-running inference so users can keep working freely and return smoothly when results arrive.',
    plainEnglish:
      'Deep analysis or multi-file synthesis can take 30 seconds to several minutes. Moving long runs to a non-blocking background tray with clear completion notifications respects attention and prevents idle staring.',
    whyItMatters:
      'Forced waiting drains focus and makes powerful deep-reasoning features feel sluggish in daily workflows.',
    doPattern:
      'Let users navigate away while a compact corner indicator tracks progress and announces completion calmly.',
    dontPattern:
      'Trap the user on a modal loading screen that cancels the run if they switch tabs or close the drawer.',
    takeaways: [
      'Make tasks taking longer than ~8 seconds non-blocking and resilient to navigation.',
      'Show meaningful milestone progress rather than an indeterminate spinner.',
      'Resume cleanly where the user left off with a crisp summary of completed background work.',
    ],
    relatedLawIds: ['doherty-threshold', 'zeigarnik-effect', 'parkinsons-law'],
  },
  {
    id: 'model-drift-signals',
    number: '38',
    categoryId: 'sustained-reliance',
    name: 'Model Drift & Quality Feedback Signals',
    oneLiner:
      'Communicate meaningful model updates transparently and give users fast ways to flag quality regressions.',
    plainEnglish:
      'Unlike static software, AI behavior shifts as underlying models, prompts, or knowledge indexes update. Clear version notes, lightweight feedback hooks, and reproducible presets keep power users confident over months.',
    whyItMatters:
      'Silent behavior changes break carefully tuned user workflows and make reliable tools suddenly feel erratic.',
    doPattern:
      'Note significant model upgrades calmly (“Updated model · Compare or pin previous preset”) and make reporting weak outputs effortless.',
    dontPattern:
      'Silently alter output style or capabilities overnight while offering zero way to flag regressions.',
    takeaways: [
      'Give power users pinned presets or saved instructions to stabilize recurring workflows.',
      'Pair simple quality ratings with optional 1-click issue tags (inaccurate, too verbose, off-tone).',
      'Close the loop visibly when user-reported friction gets improved.',
    ],
    relatedLawIds: ['jakobs-law', 'peak-end-rule'],
  },
  {
    id: 'skill-retention-ownership',
    number: '39',
    categoryId: 'sustained-reliance',
    name: 'Long-Term Skill Retention & Ownership',
    oneLiner:
      'Design assistance that strengthens human understanding and mastery over time rather than fostering blind dependency.',
    plainEnglish:
      'Great tools make their users sharper—explaining why a fix worked, showing underlying formulas, and keeping users meaningfully engaged in core judgment so their skills grow alongside the product.',
    whyItMatters:
      'Over-automation dulls domain expertise, leaving users helpless when the AI fails on novel, high-stakes problems.',
    doPattern:
      'Pair suggested formulas, code, or edits with brief, scannable “Why this works” notes that teach as users build.',
    dontPattern:
      'Hide all underlying mechanics behind magic one-click buttons so users cannot understand or maintain their own work.',
    takeaways: [
      'Keep the user meaningfully engaged in framing problems and evaluating trade-offs.',
      'Provide lightweight teachable moments that explain the rationale behind suggestions.',
      'Ensure exported artifacts remain clean, portable, and fully owned by the human user.',
    ],
    relatedLawIds: ['flow', 'paradox-of-the-active-user', 'goal-gradient-effect'],
  },
];
