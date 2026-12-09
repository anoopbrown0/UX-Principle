export type ChapterId = 'decide' | 'perception' | 'memory' | 'strategy';

export interface Chapter {
  id: ChapterId;
  number: string;
  navLabel: string;
  title: string;
  subtitle: string;
  beginnerNote: string;
}

export interface WebsiteExample {
  siteName: string;
  domain: string;
  url: string;
  whatToNotice: string;
  beforeCaption: string;
  afterCaption: string;
  tryPrompt: string;
}

export interface UxLaw {
  id: string;
  number: string;
  name: string;
  chapterId: ChapterId;
  categoryLabel: string;
  oneLiner: string;
  plainEnglish: string;
  whyItWorks: string;
  origin: string;
  tips: [string, string, string];
  websiteExample: WebsiteExample;
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'decide',
    number: '01',
    navLabel: 'Decide & Act',
    title: 'How Users Decide & Act',
    subtitle: 'Speed up choices, make buttons effortless to tap, and meet expectations people already bring from the rest of the web.',
    beginnerNote: 'Start here when designing menus, buttons, forms, and onboarding.',
  },
  {
    id: 'perception',
    number: '02',
    navLabel: 'Visual Grouping',
    title: 'How Eyes Group Information',
    subtitle: 'Use spacing, alignment, borders, and familiar mental frameworks so visitors immediately understand what belongs together.',
    beginnerNote: 'Gestalt perception and mental models behind clear layouts.',
  },
  {
    id: 'memory',
    number: '03',
    navLabel: 'Memory',
    title: 'How Memory & Attention Work',
    subtitle: 'Respect working memory, reduce mental effort, guide focus, and leave lasting positive impressions at the end of a task.',
    beginnerNote: 'Helps organize navigation, forms, checklists, and reading flows.',
  },
  {
    id: 'strategy',
    number: '04',
    navLabel: 'Strategy',
    title: 'How People Judge & Finish',
    subtitle: 'Build trust through polish, remove clutter, protect deep focus, and motivate people smoothly to the finish line.',
    beginnerNote: 'Essential principles for prioritizing features and product flow.',
  },
];

export const UX_LAWS: UxLaw[] = [
  // ─── CHAPTER 01: HOW USERS DECIDE & ACT (8) ─────────────────────────
  {
    id: 'hicks-law',
    number: '01',
    name: "Hick's Law",
    chapterId: 'decide',
    categoryLabel: 'Decision Speed',
    oneLiner: 'The more choices you show at once, the longer it takes someone to pick.',
    plainEnglish:
      'Every extra button, link, or option adds mental friction. When a page feels overwhelming, beginners hesitate or leave. Showing only the most helpful options first makes choosing feel effortless.',
    whyItWorks:
      'Human reaction time grows logarithmically with the number of choices. Cutting clutter lets users act on instinct instead of comparing dozens of possibilities.',
    origin: 'William Edmund Hick & Ray Hyman, 1952',
    tips: [
      'Highlight one clear primary action instead of five competing buttons.',
      'Break long forms or multi-step signups into bite-sized steps.',
      'Hide rarely used settings behind an expandable menu.',
    ],
    websiteExample: {
      siteName: 'Google Search',
      domain: 'google.com',
      url: 'https://www.google.com',
      whatToNotice:
        'Google puts a single search box in the center of a quiet screen instead of crowding the homepage with news tickers, weather widgets, and directory links.',
      beforeCaption: 'Too many competing links and widgets force visitors to scan before typing.',
      afterCaption: 'One unmistakable focal input lets visitors start their task in under a second.',
      tryPrompt: 'Toggle between the cluttered portal and Google’s focused search bar, then try typing a query.',
    },
  },
  {
    id: 'fitts-law',
    number: '02',
    name: "Fitts's Law",
    chapterId: 'decide',
    categoryLabel: 'Target Ergonomics',
    oneLiner: 'Bigger and closer buttons are much faster and easier to click or tap.',
    plainEnglish:
      'Small, cramped buttons placed far from where the cursor or thumb naturally rests cause misclicks and frustration. Make important actions generously sized and place them right where the user is already looking.',
    whyItWorks:
      'Targeting time depends on distance divided by target width. Larger hit areas require less fine motor precision on both mouse pointers and touchscreens.',
    origin: 'Paul Fitts, 1954',
    tips: [
      'Keep primary buttons and touch targets at least 44px tall.',
      'Place key actions (like Play, Buy, or Save) close to the content they control.',
      'Leave breathing room between destructive buttons (Delete) and safe ones (Cancel).',
    ],
    websiteExample: {
      siteName: 'Spotify Web Player',
      domain: 'open.spotify.com',
      url: 'https://open.spotify.com',
      whatToNotice:
        'Spotify makes the primary Play/Pause button noticeably larger than adjacent Skip buttons and anchors the entire playback bar across the bottom edge.',
      beforeCaption: 'Tiny, tightly packed controls force careful aiming and frequent misclicks.',
      afterCaption: 'An oversized Play control with comfortable spacing makes playback instant.',
      tryPrompt: 'Click the Play/Pause button in both modes to feel the difference in target comfort.',
    },
  },
  {
    id: 'jakobs-law',
    number: '03',
    name: "Jakob's Law",
    chapterId: 'decide',
    categoryLabel: 'Familiarity',
    oneLiner: 'People spend most of their time on other websites, so they expect yours to work the same way.',
    plainEnglish:
      'Users arrive on your website with habits learned from hundreds of other sites. Putting the logo at the top-left, search in the header, and the shopping cart at the top-right lets people navigate without relearning the basics.',
    whyItWorks:
      'Familiar patterns let users rely on existing mental models, freeing their attention for your unique content instead of decoding an unfamiliar layout.',
    origin: 'Jakob Nielsen, 2000',
    tips: [
      'Follow standard placements for navigation bars, search inputs, and shopping carts.',
      'Use recognizable icons (magnifying glass for search, bag for cart) paired with clear labels.',
      'Save creativity for your visual voice and product story—not reinventing basic controls.',
    ],
    websiteExample: {
      siteName: 'Shopify Storefronts',
      domain: 'shopify.com',
      url: 'https://www.shopify.com',
      whatToNotice:
        'Almost every Shopify store places the brand on the left, categories in the center, and cart on the top right—with product photos on the left and Add to Cart on the right.',
      beforeCaption: 'Unconventional layout hides the cart at the bottom-left and flips product info.',
      afterCaption: 'Classic e-commerce structure makes browsing and buying immediately intuitive.',
      tryPrompt: 'Switch layouts and try finding the Cart and Add to Cart button.',
    },
  },
  {
    id: 'choice-overload',
    number: '04',
    name: 'Choice Overload',
    chapterId: 'decide',
    categoryLabel: 'Decision Fatigue',
    oneLiner: 'Too many similar options overwhelm users and make them freeze or walk away.',
    plainEnglish:
      'Also known as the Paradox of Choice: offering 30 equal options rarely feels liberating—it creates stress and regret. Curating a featured pick and organizing choices into clear categories restores confidence.',
    whyItWorks:
      'Comparing dozens of overlapping alternatives drains mental energy, increasing decision paralysis and lowering satisfaction even after a choice is made.',
    origin: 'Barry Schwartz & Sheena Iyengar, 2000',
    tips: [
      'Surface a curated “Top Pick” or smart default so beginners have an easy starting point.',
      'Limit visible choices per row or screen before letting users expand more.',
      'Provide simple filters that narrow options down quickly.',
    ],
    websiteExample: {
      siteName: 'Netflix',
      domain: 'netflix.com',
      url: 'https://www.netflix.com',
      whatToNotice:
        'Rather than showing a flat wall of thousands of titles, Netflix spotlights one bold featured pick with an instant Play button and curates tight horizontal rows.',
      beforeCaption: 'An uncurated wall of 16 tiny identical titles leaves viewers scrolling endlessly.',
      afterCaption: 'One highlighted recommendation with a clear Play action eliminates decision fatigue.',
      tryPrompt: 'Switch between the endless grid and Netflix’s curated spotlight pick.',
    },
  },
  {
    id: 'doherty-threshold',
    number: '05',
    name: 'Doherty Threshold',
    chapterId: 'decide',
    categoryLabel: 'Perceived Speed',
    oneLiner: 'When a site responds in under 400 milliseconds, interaction feels effortless and addictive.',
    plainEnglish:
      'If a user clicks a button and nothing happens for even a full second, they wonder if it broke. Instant visual feedback—or optimistic updates and smooth transitions—keeps users in flow.',
    whyItWorks:
      'Responses faster than 400ms stay inside the brain’s real-time attention window so neither person nor computer waits on the other.',
    origin: 'Walter J. Doherty & Ahrvind J. Thadani, 1982',
    tips: [
      'Show immediate button states or optimistic UI updates before a server reply finishes.',
      'Use clean skeleton loaders or subtle progress bars whenever loading exceeds 400ms.',
      'Keep micro-interactions crisp (150–250ms) so animations feel snappy, never sluggish.',
    ],
    websiteExample: {
      siteName: 'Linear',
      domain: 'linear.app',
      url: 'https://linear.app',
      whatToNotice:
        'Linear updates task statuses instantaneously in the browser (<50ms) while syncing in the background, making issue tracking feel as responsive as a native desktop app.',
      beforeCaption: 'Clicking a task stalls for 1,200ms with a frozen row before changing status.',
      afterCaption: 'Instant optimistic feedback updates the task state in under 100ms.',
      tryPrompt: 'Click any task checkbox to feel the 1,200ms delay vs. instant <100ms response.',
    },
  },
  {
    id: 'teslers-law',
    number: '06',
    name: "Tesler's Law",
    chapterId: 'decide',
    categoryLabel: 'Complexity Balance',
    oneLiner: 'Every task has built-in complexity—either your software handles it, or the user has to.',
    plainEnglish:
      'Booking a ride or calculating shipping involves complex logic. Good design does not pretend that complexity is gone; it absorbs it behind smart defaults so the user only answers one simple question.',
    whyItWorks:
      'Shifting technical burden from humans to software removes tedious manual steps while keeping the underlying capability intact.',
    origin: 'Larry Tesler, 1980s',
    tips: [
      'Auto-detect locations, dates, and currency whenever possible instead of asking manually.',
      'Pre-fill smart defaults while letting advanced users override them if needed.',
      'Never simplify so aggressively that you strip away essential clarity.',
    ],
    websiteExample: {
      siteName: 'Uber Web Booking',
      domain: 'm.uber.com',
      url: 'https://m.uber.com',
      whatToNotice:
        'Instead of asking for GPS coordinates, pickup zone codes, and manual fare math, Uber auto-locates you and asks one question: “Where to?”',
      beforeCaption: 'User must manually enter pickup street, zip code, vehicle class, and payment code.',
      afterCaption: 'GPS auto-detects pickup and calculates fare automatically—just pick a destination.',
      tryPrompt: 'Compare the manual dispatch form against Uber’s smart single-field booking flow.',
    },
  },
  {
    id: 'postels-law',
    number: '07',
    name: "Postel's Law",
    chapterId: 'decide',
    categoryLabel: 'Forgiving Inputs',
    oneLiner: 'Be flexible with what users type in, and clean and consistent with what your system outputs.',
    plainEnglish:
      'People type phone numbers with dashes, spaces, or parentheses—and credit cards with or without gaps. A forgiving form accepts all of those smoothly and formats them cleanly instead of scolding the user with red errors.',
    whyItWorks:
      'Humans are naturally inconsistent when typing data. Accommodating harmless formatting variations prevents unnecessary validation errors and form abandonment.',
    origin: 'Jon Postel, 1980',
    tips: [
      'Accept spaces, dashes, and dots in phone numbers, postal codes, and card numbers.',
      'Auto-format values gently as users type rather than rejecting valid input.',
      'Explain errors clearly and helpfully only when information is genuinely missing.',
    ],
    websiteExample: {
      siteName: 'Stripe Checkout',
      domain: 'stripe.com',
      url: 'https://stripe.com/payments/checkout',
      whatToNotice:
        'Stripe’s card input accepts pasted numbers with spaces or hyphens, automatically detects the card brand, and formats digits into tidy groups of four.',
      beforeCaption: 'Rejects spaces or dashes with a harsh “Invalid format: digits only” error.',
      afterCaption: 'Accepts messy input seamlessly, auto-spaces digits, and detects the card type.',
      tryPrompt: 'Try pasting or clicking the sample messy card number “4242-4242 4242” in both modes.',
    },
  },
  {
    id: 'paradox-of-the-active-user',
    number: '08',
    name: 'Paradox of the Active User',
    chapterId: 'decide',
    categoryLabel: 'Learn by Doing',
    oneLiner: 'Users rarely read manuals—they jump straight in and expect to learn while doing.',
    plainEnglish:
      'Even when reading a 2-minute guide would save time, people prefer clicking around immediately. Build lightweight guidance, starter templates, and inline hints directly into the workspace rather than hiding help in docs.',
    whyItWorks:
      'People are motivated by immediate progress toward their goal, so stopping to study documentation feels like an obstacle rather than help.',
    origin: 'John M. Carroll & Mary Beth Rosson, 1987',
    tips: [
      'Offer ready-to-edit starter templates instead of a blank screen.',
      'Show tiny contextual tooltips right where a user is clicking.',
      'Make undo effortless so beginners feel safe experimenting.',
    ],
    websiteExample: {
      siteName: 'Canva',
      domain: 'canva.com',
      url: 'https://www.canva.com',
      whatToNotice:
        'Canva drops beginners straight onto a live editable poster with one-click text and color swaps instead of forcing them through a 10-slide tutorial manual.',
      beforeCaption: 'A mandatory 12-page documentation wall blocks beginners before they can create.',
      afterCaption: 'An interactive starter canvas lets beginners click, edit, and learn in seconds.',
      tryPrompt: 'Click the editable card headline or palette button directly inside Canva’s canvas.',
    },
  },

  // ─── CHAPTER 02: HOW EYES GROUP INFORMATION (6) ─────────────────────
  {
    id: 'law-of-proximity',
    number: '09',
    name: 'Law of Proximity',
    chapterId: 'perception',
    categoryLabel: 'Spatial Grouping',
    oneLiner: 'Things placed close together automatically look like they belong together.',
    plainEnglish:
      'Whitespace is not empty—it is an invisible organizer. Putting a label close to its input and leaving extra space before the next field tells the eye what connects without needing heavy boxes or lines.',
    whyItWorks:
      'Our visual cortex groups nearby objects instantaneously to save mental energy when scanning a scene.',
    origin: 'Max Wertheimer (Gestalt Psychology), 1923',
    tips: [
      'Keep labels closer to their own input or photo than to the item above them.',
      'Use generous gaps between separate sections so groups stay unmistakable.',
      'Try adjusting spacing before reaching for extra borders or dividers.',
    ],
    websiteExample: {
      siteName: 'Airbnb Listings',
      domain: 'airbnb.com',
      url: 'https://www.airbnb.com',
      whatToNotice:
        'Airbnb displays listings without heavy card borders—each photo sits snugly above its title, dates, and price, with generous breathing room between neighboring homes.',
      beforeCaption: 'Equal spacing everywhere makes it hard to tell which price matches which photo.',
      afterCaption: 'Tight internal spacing and wide gaps between homes make scanning effortless.',
      tryPrompt: 'Toggle spacing to see how clean proximity groups each home without adding borders.',
    },
  },
  {
    id: 'law-of-similarity',
    number: '10',
    name: 'Law of Similarity',
    chapterId: 'perception',
    categoryLabel: 'Visual Consistency',
    oneLiner: 'Elements that look alike are assumed to behave alike.',
    plainEnglish:
      'If links are blue and underlined in one paragraph, visitors expect blue underlined text everywhere else to be clickable too. Consistent styling teaches your interface’s rules silently.',
    whyItWorks:
      'The brain groups elements sharing color, shape, or typography into the same functional category.',
    origin: 'Gestalt Psychology, 1920s',
    tips: [
      'Give all interactive links and primary buttons one consistent visual treatment.',
      'Never style static headings or plain labels to look identical to clickable buttons.',
      'Use distinct visual hierarchy for primary vs. secondary actions.',
    ],
    websiteExample: {
      siteName: 'Notion Workspace',
      domain: 'notion.so',
      url: 'https://www.notion.so',
      whatToNotice:
        'In Notion’s sidebar and docs, every folder, page link, and action item shares an identical icon-and-type rhythm, so you immediately know what is navigable versus plain text.',
      beforeCaption: 'Mixed colors, inconsistent shapes, and random underlines confuse what is clickable.',
      afterCaption: 'Uniform icon + typography patterns make every sidebar link instantly recognizable.',
      tryPrompt: 'Compare the inconsistent sidebar with Notion’s unified visual language.',
    },
  },
  {
    id: 'law-of-common-region',
    number: '11',
    name: 'Law of Common Region',
    chapterId: 'perception',
    categoryLabel: 'Visual Boundaries',
    oneLiner: 'Items enclosed inside the same subtle border or background feel unified as one set.',
    plainEnglish:
      'Even when elements have different shapes—like a photo, a heading, and a price—placing them on a shared subtle surface or inside one clean frame immediately tells visitors they form a single unit.',
    whyItWorks:
      'A shared visual boundary creates a stronger grouping signal than proximity alone, helping organize dense pages cleanly.',
    origin: 'Stephen Palmer, 1992',
    tips: [
      'Group related content (like an account summary or pin) inside a soft card surface.',
      'Avoid nesting cards inside cards—one clean boundary per group is enough.',
      'Keep borders whisper-light so the container supports content without feeling heavy.',
    ],
    websiteExample: {
      siteName: 'Pinterest Boards',
      domain: 'pinterest.com',
      url: 'https://www.pinterest.com',
      whatToNotice:
        'Pinterest groups each inspiration pin’s image, creator credit, and Save action inside a clean visual region so dense multi-column grids never blur together.',
      beforeCaption: 'Floating titles and actions without clear boundaries bleed into neighboring pins.',
      afterCaption: 'Subtle rounded containers anchor each image cleanly to its caption and author.',
      tryPrompt: 'Switch borders on and off to see how common region clarifies a multi-item grid.',
    },
  },
  {
    id: 'law-of-pragnanz',
    number: '12',
    name: 'Law of Prägnanz',
    chapterId: 'perception',
    categoryLabel: 'Visual Simplicity',
    oneLiner: 'People naturally interpret complex visuals in the simplest possible form.',
    plainEnglish:
      'The human eye craves clarity and symmetry. When icons, grids, and layouts use simple, clean geometric shapes instead of noisy decorations, visitors process the page faster and remember it longer.',
    whyItWorks:
      'Decoding intricate shapes takes extra mental effort; the visual system automatically seeks the simplest, most stable interpretation.',
    origin: 'Max Wertheimer, 1920s',
    tips: [
      'Use crisp, simple iconography rather than overly detailed illustrations for UI actions.',
      'Stick to clean grid alignments so the eye can scan vertically without zigzagging.',
      'Remove ornamental backgrounds that compete with foreground text.',
    ],
    websiteExample: {
      siteName: 'Apple',
      domain: 'apple.com',
      url: 'https://www.apple.com',
      whatToNotice:
        'Apple’s product pages pair one clean silhouette with two lines of crisp copy and two plain links—eliminating visual noise so the product shape registers immediately.',
      beforeCaption: 'Overlapping ribbons, decorative shapes, and cluttered angles fight for attention.',
      afterCaption: 'Pure geometry, balanced symmetry, and calm space let the message land instantly.',
      tryPrompt: 'Toggle between the noisy promo banner and Apple’s clean geometric presentation.',
    },
  },
  {
    id: 'law-of-uniform-connectedness',
    number: '13',
    name: 'Law of Uniform Connectedness',
    chapterId: 'perception',
    categoryLabel: 'Visual Links',
    oneLiner: 'Elements connected by a line, track, or flow feel more related than disconnected ones.',
    plainEnglish:
      'Drawing a subtle connector line between steps in a checkout flow or nodes on a canvas instantly shows sequence and relationship—even across long distances on the screen.',
    whyItWorks:
      'Direct visual connections override proximity and similarity, guiding the eye smoothly from point A to point B.',
    origin: 'Stephen Palmer & Irvin Rock, 1994',
    tips: [
      'Connect multi-step forms or order trackers with a continuous horizontal progress line.',
      'Use subtle connector lines in flowcharts, timelines, and onboarding steps.',
      'Keep connector lines thin and low-contrast so they guide without overpowering labels.',
    ],
    websiteExample: {
      siteName: 'Figma Prototyping',
      domain: 'figma.com',
      url: 'https://www.figma.com',
      whatToNotice:
        'Figma uses crisp directional noodle connectors between screens and clear connected timeline rails so designers trace user flows at a glance.',
      beforeCaption: 'Floating screens and detached step labels make the sequence ambiguous.',
      afterCaption: 'Connected pathway lines reveal exact flow order and active progress immediately.',
      tryPrompt: 'Click any step along the connected flow to watch how visual tracks guide attention.',
    },
  },
  {
    id: 'mental-model',
    number: '14',
    name: 'Mental Model',
    chapterId: 'perception',
    categoryLabel: 'Real-World Metaphors',
    oneLiner: 'People understand new software fastest when it mirrors how they already picture the task in real life.',
    plainEnglish:
      'A mental model is the picture inside a user’s head of how something should work. Designing interfaces around familiar real-world structures—like sticky notes on a board or folders on a desk—eliminates the learning curve.',
    whyItWorks:
      'When your UI matches a user’s existing mental picture, they can predict what happens before clicking—building immediate confidence.',
    origin: 'Kenneth Craik (1943) & Don Norman',
    tips: [
      'Mirror familiar real-world concepts (boards, carts, calendars, folders) when introducing tools.',
      'Use everyday human labels instead of internal engineering or database jargon.',
      'Watch real beginners use your product to spot where their expectations differ from yours.',
    ],
    websiteExample: {
      siteName: 'Trello Boards',
      domain: 'trello.com',
      url: 'https://trello.com',
      whatToNotice:
        'Trello translates project management into visual columns of movable cards (“To Do”, “Doing”, “Done”)—matching the exact sticky-note whiteboard people already know.',
      beforeCaption: 'Raw database table IDs and status codes hide the workflow behind technical jargon.',
      afterCaption: 'Visual Kanban columns match a physical whiteboard so anyone understands it instantly.',
      tryPrompt: 'Click “Move →” on a Trello card to advance it naturally across columns.',
    },
  },

  // ─── CHAPTER 03: HOW MEMORY & ATTENTION WORK (9) ────────────────────
  {
    id: 'millers-law',
    number: '15',
    name: "Miller's Law",
    chapterId: 'memory',
    categoryLabel: 'Memory Capacity',
    oneLiner: 'People can only juggle roughly 5 to 7 pieces of information in working memory at once.',
    plainEnglish:
      'Don’t treat this as a strict “maximum 7 links” quota—its real value is respecting human limits. Organizing large menus and choices into small, clear clusters keeps pages scannable and calm.',
    whyItWorks:
      'Short-term memory holds limited active slots, so grouping related concepts prevents immediate mental overload.',
    origin: 'George A. Miller, 1956',
    tips: [
      'Group long menus into 3–5 clear categories rather than one endless list.',
      'Keep top navigation bars concise and predictable.',
      'Break dense reference pages into clearly titled sections.',
    ],
    websiteExample: {
      siteName: 'Amazon Categories',
      domain: 'amazon.com',
      url: 'https://www.amazon.com',
      whatToNotice:
        'Even with millions of products, Amazon organizes its menu and homepage into tidy visual clusters (Audio, Desk, Home) instead of one overwhelming wall of links.',
      beforeCaption: 'A flat 12-item wall of ungrouped links overwhelms short-term memory.',
      afterCaption: 'Grouped into 3 clear department clusters so visitors scan and locate items fast.',
      tryPrompt: 'Toggle grouping on and off and see how quickly you can spot “Headphones”.',
    },
  },
  {
    id: 'chunking',
    number: '16',
    name: 'Chunking',
    chapterId: 'memory',
    categoryLabel: 'Information Grouping',
    oneLiner: 'Breaking dense details into small, meaningful chunks makes complex info easy to scan and trust.',
    plainEnglish:
      'Reading `USD1000FEE4.85RATE0.92EUR915.53` is exhausting, while splitting the exact same numbers into clean labeled rows makes it crystal clear in one glance. Chunking turns raw data into clarity.',
    whyItWorks:
      'The brain encodes structured chunks as single meaningful units, dramatically increasing comprehension and reducing errors.',
    origin: 'George A. Miller, 1956',
    tips: [
      'Format phone numbers, account numbers, and codes with clean spaces or hyphens.',
      'Split long paragraphs into short 2–3 line blocks with clear subheadings.',
      'Separate prices, fees, and totals into distinct scannable rows.',
    ],
    websiteExample: {
      siteName: 'Wise Transfers',
      domain: 'wise.com',
      url: 'https://wise.com',
      whatToNotice:
        'Wise breaks international currency transfers into three crisp chunks—You Send, Transparent Fee & Rate, and Recipient Gets—making financial math feel effortless.',
      beforeCaption: 'A dense single paragraph mixes exchange rates, fees, and totals into confusing text.',
      afterCaption: 'Clearly chunked rows let users verify every dollar in two seconds.',
      tryPrompt: 'Compare the dense financial paragraph against Wise’s chunked transfer breakdown.',
    },
  },
  {
    id: 'working-memory',
    number: '17',
    name: 'Working Memory',
    chapterId: 'memory',
    categoryLabel: 'Active Recall',
    oneLiner: 'Never force users to remember information from a previous screen or hidden tooltip.',
    plainEnglish:
      'Working memory is tiny and fragile—one notification or tab switch can wipe it clean. Keep rules, order totals, and password criteria visible right next to where the user is acting.',
    whyItWorks:
      'Recognition (seeing options right in front of you) requires far less mental effort than recall (remembering unseen rules).',
    origin: 'Alan Baddeley & Graham Hitch, 1974',
    tips: [
      'Display live password rules beside the field rather than only showing errors after submit.',
      'Keep cart totals or active filters visible while users adjust options.',
      'Pre-fill or surface relevant context so people never have to flip back and forth.',
    ],
    websiteExample: {
      siteName: 'GitHub Signup',
      domain: 'github.com',
      url: 'https://github.com/signup',
      whatToNotice:
        'GitHub displays real-time inline password checks right underneath the input as you type, so you never have to memorize complexity rules or guess what failed.',
      beforeCaption: 'Hidden password rules only appear as a vague error after clicking Create Account.',
      afterCaption: 'Live inline checklist tracks each requirement in real time as you type.',
      tryPrompt: 'Type inside the password box to watch the live requirements check off automatically.',
    },
  },
  {
    id: 'cognitive-load',
    number: '18',
    name: 'Cognitive Load',
    chapterId: 'memory',
    categoryLabel: 'Mental Effort',
    oneLiner: 'The more mental effort an interface demands, the faster users get tired and abandon it.',
    plainEnglish:
      'Every flashing banner, extra form field, and unfamiliar icon burns a user’s mental battery. Removing unnecessary noise and focusing on one clear step at a time keeps interfaces light and welcoming.',
    whyItWorks:
      'When extraneous UI clutter exceeds available working memory, people make mistakes or leave before finishing simple tasks.',
    origin: 'John Sweller, 1988',
    tips: [
      'Ask one focused question at a time on long surveys or onboarding flows.',
      'Cut decorative clutter and redundant explanations from key screens.',
      'Reuse familiar layouts and clear plain-English labels across every page.',
    ],
    websiteExample: {
      siteName: 'Typeform',
      domain: 'typeform.com',
      url: 'https://www.typeform.com',
      whatToNotice:
        'Typeform turns intimidating 15-field questionnaires into a calm, conversational flow showing just one well-spaced question at a time.',
      beforeCaption: 'A dense wall of 10 cramped survey fields hits users with instant cognitive fatigue.',
      afterCaption: 'One serene question on screen makes answering feel effortless and human.',
      tryPrompt: 'Click an answer in Typeform’s calm single-question step to move forward smoothly.',
    },
  },
  {
    id: 'selective-attention',
    number: '19',
    name: 'Selective Attention',
    chapterId: 'memory',
    categoryLabel: 'Visual Focus',
    oneLiner: 'Users tune out everything that feels unrelated to the goal they came to accomplish.',
    plainEnglish:
      'People don’t read websites top-to-bottom like a book—they scan with tunnel vision for their exact goal and ignore noisy sidebars, pop-ups, and banner ads (often called banner blindness).',
    whyItWorks:
      'The brain filters out competing sensory inputs to protect focus, meaning extraneous visual noise actively distracts or gets ignored.',
    origin: 'Donald Broadbent, 1958',
    tips: [
      'Keep primary reading and action areas calm and free of competing side banners.',
      'Place key calls-to-action right along the user’s natural reading path.',
      'Avoid styling important notices like promotional ads, or visitors will tune them out.',
    ],
    websiteExample: {
      siteName: 'Substack Reader',
      domain: 'substack.com',
      url: 'https://substack.com',
      whatToNotice:
        'Substack removes sidebar clutter and floating ad banners so readers can give 100% of their selective attention to a single clean editorial column.',
      beforeCaption: 'Competing promo sidebars, tickers, and pop-ups fracture the reader’s attention.',
      afterCaption: 'A single quiet reading column aligns directly with what the visitor came to do.',
      tryPrompt: 'Compare the distracted ad-heavy blog against Substack’s focused reading layout.',
    },
  },
  {
    id: 'serial-position-effect',
    number: '20',
    name: 'Serial Position Effect',
    chapterId: 'memory',
    categoryLabel: 'Recall Order',
    oneLiner: 'People remember the very first and very last items in a list far better than the middle.',
    plainEnglish:
      'Whether it is a top navigation bar, a mobile bottom tab bar, or a feature list, the bookends get the spotlight. Put your most important actions at the far left/top and far right/bottom.',
    whyItWorks:
      'Psychologists call this the primacy effect (remembering the start) and recency effect (remembering the end). Middle items get crowded out.',
    origin: 'Hermann Ebbinghaus, 1885',
    tips: [
      'Place Home or core discovery first, and Profile or Primary CTA last in navigation bars.',
      'Keep secondary or less-used links tucked into the middle slots.',
      'Lead and close landing pages with your clearest value proposition.',
    ],
    websiteExample: {
      siteName: 'Instagram Navigation',
      domain: 'instagram.com',
      url: 'https://www.instagram.com',
      whatToNotice:
        'Instagram anchors Home first and Profile last on its tab bar—the two destinations users return to most—while Explore and Reels sit comfortably in the middle.',
      beforeCaption: 'Burying Home and Profile in the middle forces extra hunting on every visit.',
      afterCaption: 'Home first and Profile last take advantage of natural edge recall.',
      tryPrompt: 'Tap through the navigation bar to see how edge positions anchor muscle memory.',
    },
  },
  {
    id: 'von-restorff-effect',
    number: '21',
    name: 'Von Restorff Effect',
    chapterId: 'memory',
    categoryLabel: 'Visual Contrast',
    oneLiner: 'When several similar items sit side by side, the one that looks different stands out most.',
    plainEnglish:
      'If every button on a page is bright blue, none of them feel important. Make just one recommended option or key call-to-action visually distinct so beginners know immediately where to look.',
    whyItWorks:
      'Also called the Isolation Effect—distinct visual contrast triggers automatic attention and stronger memory encoding.',
    origin: 'Hedwig von Restorff, 1933',
    tips: [
      'Use your accent color sparingly—reserve it for the single most important action.',
      'Highlight the recommended tier in a pricing table with clear contrast and a text label.',
      'Pair color contrast with explicit text (“Best Value”) so color-blind users see it too.',
    ],
    websiteExample: {
      siteName: 'Dropbox Pricing',
      domain: 'dropbox.com',
      url: 'https://www.dropbox.com/plans',
      whatToNotice:
        'Dropbox’s pricing page uses subtle neutral styling on Basic and Team plans, while elevating the Plus plan with crisp contrast and a “Best value” indicator.',
      beforeCaption: 'All three plans look identical, leaving beginners unsure where to start.',
      afterCaption: 'One elevated, high-contrast recommended plan guides the eye naturally.',
      tryPrompt: 'Compare the flat pricing table with the contrasted “Best Value” plan.',
    },
  },
  {
    id: 'zeigarnik-effect',
    number: '22',
    name: 'Zeigarnik Effect',
    chapterId: 'memory',
    categoryLabel: 'Open Loops',
    oneLiner: 'People remember unfinished tasks much better than tasks they already completed.',
    plainEnglish:
      'Showing someone that their setup is “2 of 3 steps complete” creates gentle mental momentum to finish that final step. Clear checklists motivate follow-through without feeling pushy.',
    whyItWorks:
      'Unfinished tasks hold active cognitive tension in working memory until closure is reached.',
    origin: 'Bluma Zeigarnik, 1927',
    tips: [
      'Show clear setup checklists with remaining steps during onboarding.',
      'Display saved progress so returning users pick up right where they left off.',
      'Keep remaining steps small and genuinely helpful—never invent artificial busywork.',
    ],
    websiteExample: {
      siteName: 'LinkedIn Profile',
      domain: 'linkedin.com',
      url: 'https://www.linkedin.com',
      whatToNotice:
        'LinkedIn shows a clean Profile Strength bar with 1–2 concrete remaining items (like “Add 3 core skills”), gently nudging users to finish their profile.',
      beforeCaption: 'A blank settings page gives no hint of what is done or what matters next.',
      afterCaption: 'An explicit progress bar and remaining checklist invite effortless completion.',
      tryPrompt: 'Check off the remaining profile step to feel the satisfaction of closing the loop.',
    },
  },
  {
    id: 'peak-end-rule',
    number: '23',
    name: 'Peak-End Rule',
    chapterId: 'memory',
    categoryLabel: 'Emotional Memory',
    oneLiner: 'People judge an entire experience by its most intense moment and how it ends.',
    plainEnglish:
      'A smooth 10-minute checkout can be soured by a confusing error screen, while a thoughtful confirmation message at the finish line leaves a warm, lasting impression.',
    whyItWorks:
      'Memory does not average every second equally; it snapshots emotional peaks (delight or frustration) and the final outcome.',
    origin: 'Daniel Kahneman & Barbara Fredrickson, 1993',
    tips: [
      'Craft reassuring, celebratory confirmation screens after big user actions.',
      'Turn stressful moments (like 404s or failed payments) into calm, helpful recovery paths.',
      'Clearly confirm what happens next so the ending feels safe and resolved.',
    ],
    websiteExample: {
      siteName: 'Mailchimp Campaigns',
      domain: 'mailchimp.com',
      url: 'https://mailchimp.com',
      whatToNotice:
        'Sending an email to thousands of people is nerve-wracking (the emotional peak). Mailchimp calms nerves with a pre-send checklist and celebrates completion with a warm high-five confirmation.',
      beforeCaption: 'Clicking Send abruptly dumps you onto a cold, generic “HTTP 200 OK” message.',
      afterCaption: 'A clear confirmation celebration reassures the user and shows next steps.',
      tryPrompt: 'Click “Send Campaign” in both modes to compare a cold exit vs. a memorable ending.',
    },
  },

  // ─── CHAPTER 04: HOW PEOPLE JUDGE & FINISH (7) ──────────────────────
  {
    id: 'aesthetic-usability-effect',
    number: '24',
    name: 'Aesthetic-Usability Effect',
    chapterId: 'strategy',
    categoryLabel: 'First Impressions',
    oneLiner: 'Clean, well-crafted designs are perceived as easier to use and more trustworthy.',
    plainEnglish:
      'Visual polish is not superficial decoration. Balanced typography, generous whitespace, and aligned grids put users at ease—making them more confident and even more forgiving of minor hiccups.',
    whyItWorks:
      'A calm, attractive interface triggers a positive emotional response that lowers anxiety and increases patience during problem-solving.',
    origin: 'Masaaki Kurosu & Kaori Kashimura, 1995',
    tips: [
      'Invest in readable typography, consistent spacing, and a restrained color palette.',
      'Remember aesthetics support usability—never sacrifice clarity or contrast for style.',
      'Keep first-screen layouts airy so visitors feel welcomed rather than rushed.',
    ],
    websiteExample: {
      siteName: 'Squarespace',
      domain: 'squarespace.com',
      url: 'https://www.squarespace.com',
      whatToNotice:
        'Squarespace uses museum-grade typography, generous whitespace, and crisp visual alignment so beginners immediately trust that building a site will feel approachable.',
      beforeCaption: 'Cramped margins, clashing fonts, and misaligned inputs make a simple form feel untrustworthy.',
      afterCaption: 'The exact same fields—with calm spacing and refined type—feel effortless and credible.',
      tryPrompt: 'Switch between both versions: notice the form fields are identical, yet one feels far easier.',
    },
  },
  {
    id: 'cognitive-bias',
    number: '25',
    name: 'Cognitive Bias',
    chapterId: 'strategy',
    categoryLabel: 'Human Judgment',
    oneLiner: 'Mental shortcuts like social proof and framing quietly shape how users judge every choice.',
    plainEnglish:
      'People rarely evaluate interfaces with pure math—they rely on cues like guest reviews, clear price framing, and honest defaults. Understanding cognitive biases helps you guide users ethically without deceptive tricks.',
    whyItWorks:
      'To save energy, the brain leans on heuristics such as social proof (“4.9 from 1,280 guests”) and clear comparison anchors to assess trust.',
    origin: 'Amos Tversky & Daniel Kahneman, 1972',
    tips: [
      'Use authentic social proof (real verified reviews and clear counts) to reduce uncertainty.',
      'Frame pricing and policies transparently—avoid fake countdown timers or dark patterns.',
      'Test copy with fresh users to catch unintended framing bias.',
    ],
    websiteExample: {
      siteName: 'Booking.com',
      domain: 'booking.com',
      url: 'https://www.booking.com',
      whatToNotice:
        'Booking.com pairs clear verified review scores (“9.4 Wonderful · 640 reviews”) and upfront total pricing with free cancellation cues so travelers feel safe deciding.',
      beforeCaption: 'Fake blinking urgency alarms and hidden checkout fees erode user trust.',
      afterCaption: 'Honest review proof and transparent total pricing help travelers book confidently.',
      tryPrompt: 'Toggle between manipulative fake urgency and transparent social proof.',
    },
  },
  {
    id: 'flow',
    number: '26',
    name: 'Flow',
    chapterId: 'strategy',
    categoryLabel: 'Deep Immersion',
    oneLiner: 'Great tools stay out of the way so users stay happily absorbed in what they are creating or reading.',
    plainEnglish:
      'Flow happens when an interface responds smoothly, hides distracting toolbars until needed, and matches the user’s pace. Interruptions like modal pop-ups or noisy notifications instantly shatter it.',
    whyItWorks:
      'Deep engagement requires clear goals, instant feedback, and zero unnecessary friction between thought and action.',
    origin: 'Mihaly Csikszentmihalyi, 1975',
    tips: [
      'Fade secondary formatting chrome out while a user is actively writing or reading.',
      'Never interrupt focused work with unexpected promotional pop-ups.',
      'Provide subtle, immediate feedback so momentum stays uninterrupted.',
    ],
    websiteExample: {
      siteName: 'Medium Editor',
      domain: 'medium.com',
      url: 'https://medium.com',
      whatToNotice:
        'Medium’s writing editor presents a serene, distraction-free page with quiet auto-saving and floating formatting controls that appear only when you highlight text.',
      beforeCaption: 'Cluttered word-processor ribbons and pop-up reminders constantly pull writers out of flow.',
      afterCaption: 'A calm, quiet writing surface lets ideas pour out uninterrupted.',
      tryPrompt: 'Try typing directly inside Medium’s focused editor vs. the cluttered ribbon view.',
    },
  },
  {
    id: 'goal-gradient-effect',
    number: '27',
    name: 'Goal-Gradient Effect',
    chapterId: 'strategy',
    categoryLabel: 'Motivation',
    oneLiner: 'The closer people get to finishing a goal, the faster and more eagerly they move.',
    plainEnglish:
      'Starting from zero feels daunting, while seeing you are already 60% of the way there sparks momentum. Giving users an early head start and visible milestones keeps them going to the finish.',
    whyItWorks:
      'Perceived proximity to a reward increases motivation and effort—just like a coffee punch card with two free stamps already filled.',
    origin: 'Clark Hull, 1932',
    tips: [
      'Show clear visual progress indicators during lessons, checkouts, and onboarding.',
      'Credit users for early micro-steps so progress never feels stuck at 0%.',
      'Break big goals into short milestones that feel immediately reachable.',
    ],
    websiteExample: {
      siteName: 'Duolingo Lessons',
      domain: 'duolingo.com',
      url: 'https://www.duolingo.com',
      whatToNotice:
        'Duolingo’s top progress bar fills smoothly with every answered question, accelerating motivation as you see only 1 or 2 questions left in a lesson.',
      beforeCaption: 'Answering questions with no progress indicator makes a short lesson feel endless.',
      afterCaption: 'A smooth live progress bar shows you are almost there and encourages finishing.',
      tryPrompt: 'Answer the quick practice prompt to watch the progress bar advance toward completion.',
    },
  },
  {
    id: 'occams-razor',
    number: '28',
    name: "Occam's Razor",
    chapterId: 'strategy',
    categoryLabel: 'Radical Simplicity',
    oneLiner: 'Among solutions that work equally well, the simplest one with the fewest parts wins.',
    plainEnglish:
      'Every extra input field, decorative widget, or unnecessary step is another chance for something to confuse a beginner. Keep removing elements until taking away one more thing would break the experience.',
    whyItWorks:
      'Simpler designs have fewer assumptions, fewer failure points, and dramatically lower learning curves.',
    origin: 'William of Ockham, 14th Century',
    tips: [
      'Audit every element on a screen and ask: “What breaks if I delete this?”',
      'Ask only for essential details at signup; collect optional profile info later.',
      'Replace paragraphs of instructions with self-explanatory labels.',
    ],
    websiteExample: {
      siteName: 'Slack Signup',
      domain: 'slack.com',
      url: 'https://slack.com/get-started',
      whatToNotice:
        'Slack’s signup asks for a single email address to start—cutting away company size, phone number, and job title fields that used to slow enterprise software onboarding.',
      beforeCaption: 'Seven mandatory fields upfront create high drop-off before users even try the app.',
      afterCaption: 'One email field removes friction while achieving the exact same goal.',
      tryPrompt: 'Toggle between the 7-field form and Slack’s single-input start screen.',
    },
  },
  {
    id: 'pareto-principle',
    number: '29',
    name: 'Pareto Principle',
    chapterId: 'strategy',
    categoryLabel: 'The 80/20 Rule',
    oneLiner: 'Roughly 80% of user value comes from just 20% of an interface’s features.',
    plainEnglish:
      'Most people only use a handful of core actions over and over. Give those vital 20% features prime visibility, and tuck rare power-user controls cleanly into secondary menus.',
    whyItWorks:
      'Concentrating design quality and screen real estate on high-frequency workflows delivers the largest usability win for the most people.',
    origin: 'Vilfredo Pareto, 1896',
    tips: [
      'Identify the top 3 tasks users visit a page for and make them effortless.',
      'Move rarely used settings out of the main toolbar into a clean overflow menu.',
      'Spend most of your polish budget on the paths people walk every single day.',
    ],
    websiteExample: {
      siteName: 'YouTube Video Player',
      domain: 'youtube.com',
      url: 'https://www.youtube.com',
      whatToNotice:
        'YouTube keeps Play, Volume, Captions, and Fullscreen right on the control bar (the 20% used constantly), while playback speed, quality, and ambient mode live neatly inside the Settings gear.',
      beforeCaption: 'All 12 technical controls crowd the video bar, making basic Play and Volume cramped.',
      afterCaption: 'Essential controls stay front and center; advanced options tuck inside Settings.',
      tryPrompt: 'Compare the overloaded toolbar against YouTube’s focused 80/20 player controls.',
    },
  },
  {
    id: 'parkinsons-law',
    number: '30',
    name: "Parkinson's Law",
    chapterId: 'strategy',
    categoryLabel: 'Time & Scope',
    oneLiner: 'A task will stretch to fill whatever time—or friction—you give it.',
    plainEnglish:
      'In UX, open-ended tasks with too much back-and-forth drag on forever. Setting gentle constraints, pre-selected time slots, and clear expectations helps people finish in seconds instead of days.',
    whyItWorks:
      'Clear boundaries reduce deliberation and decision paralysis, converting vague open-ended chores into quick actions.',
    origin: 'Cyril Northcote Parkinson, 1955',
    tips: [
      'Offer crisp preset choices (like 15 or 30-minute slots) instead of open-ended pickers.',
      'Tell users how quick a task will be (“Takes about 1 minute”) to set comfortable pacing.',
      'Use smart autofill and one-click confirmation to shrink routine workflows.',
    ],
    websiteExample: {
      siteName: 'Calendly Booking',
      domain: 'calendly.com',
      url: 'https://calendly.com',
      whatToNotice:
        'Instead of 6 back-and-forth emails asking “When are you free?”, Calendly constrains the task to picking one available 30-minute slot—turning days of coordination into 15 seconds.',
      beforeCaption: 'Open-ended message boxes invite endless back-and-forth scheduling.',
      afterCaption: 'Clear preset time slots let visitors confirm a meeting in two clicks.',
      tryPrompt: 'Pick a preset slot in Calendly’s focused picker to see instant confirmation.',
    },
  },
];
