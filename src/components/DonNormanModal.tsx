import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, ExternalLink } from 'lucide-react';

interface UxBook {
  title: string;
  author: string;
  year: string;
  focus: string;
  summary: string;
  bestFor: string;
  spineColor: string;
  url: string;
}

const UX_BOOKS: UxBook[] = [
  {
    title: "Don't Make Me Think",
    author: 'Steve Krug',
    year: '2000',
    focus: 'Web Usability',
    summary:
      'A witty, concise handbook on making websites self-evident so visitors never have to pause and wonder where to click next.',
    bestFor: 'Absolute beginners — readable in one weekend.',
    spineColor: 'from-[#2554FF] to-[#5E81FF]',
    url: 'https://sensible.com/dont-make-me-think/',
  },
  {
    title: 'Laws of UX',
    author: 'Jon Yablonski',
    year: '2020',
    focus: 'Design Psychology',
    summary:
      'Shows how cognitive psychology principles translate directly into practical interface decisions, backed by real product case studies.',
    bestFor: 'Connecting psychology rules to real UI screens.',
    spineColor: 'from-[#0E7C61] to-[#28B994]',
    url: 'https://lawsofux.com/book/',
  },
  {
    title: 'Refactoring UI',
    author: 'Adam Wathan & Steve Schoger',
    year: '2018',
    focus: 'Visual UI Craft',
    summary:
      'Tactical, visual before-and-after lessons on hierarchy, spacing, color palettes, typography, and polish without relying on art-school theory.',
    bestFor: 'Developers and designers sharpening visual UI skills.',
    spineColor: 'from-[#4F46E5] to-[#818CF8]',
    url: 'https://www.refactoringui.com/',
  },
  {
    title: '100 Things Every Designer Needs to Know About People',
    author: 'Susan Weinschenk',
    year: '2011',
    focus: 'Human Behavior',
    summary:
      'Short, science-backed chapters breaking down how humans scan pages, read text, form habits, and make mistakes.',
    bestFor: 'Quick bite-sized daily reading on user psychology.',
    spineColor: 'from-[#D94423] to-[#F26B4B]',
    url: 'https://www.theteamw.com/books',
  },
  {
    title: 'Hooked: How to Build Habit-Forming Products',
    author: 'Nir Eyal',
    year: '2014',
    focus: 'Product Engagement',
    summary:
      'Explains the four-part loop—Trigger, Action, Variable Reward, and Investment—behind products users return to naturally.',
    bestFor: 'Understanding retention and ethical habit design.',
    spineColor: 'from-[#C47B0E] to-[#E8A535]',
    url: 'https://www.nirandfar.com/hooked/',
  },
  {
    title: 'About Face: The Essentials of Interaction Design',
    author: 'Alan Cooper, Robert Reimann & David Cronin',
    year: '2014 (4th Ed.)',
    focus: 'Interaction Design',
    summary:
      'The comprehensive playbook for goal-directed design, user personas, workflows, and crafting considerate digital tools.',
    bestFor: 'Going deeper into complex apps and product systems.',
    spineColor: 'from-[#0F766E] to-[#14B8A6]',
    url: 'https://www.wiley.com/en-us/About+Face%3A+The+Essentials+of+Interaction+Design%2C+4th+Edition-p-9781118766576',
  },
];

const NORMAN_KEY_IDEAS = [
  {
    term: 'Affordances & Signifiers',
    detail:
      'An affordance is what an object lets you do; a signifier is the visual clue showing how (like a button shadow or a door handle that clearly says “Pull”).',
  },
  {
    term: 'Natural Mapping & Feedback',
    detail:
      'Controls should visually match what they affect, and every user action deserves clear, immediate feedback so nobody wonders if it worked.',
  },
  {
    term: 'Norman Doors & Blaming Design',
    detail:
      'If you push a door meant to be pulled, it is not human error—it is bad design. Great UX adapts to human nature instead of fighting it.',
  },
];

interface DonNormanModalProps {
  open: boolean;
  onClose: () => void;
}

export function DonNormanModal({ open, onClose }: DonNormanModalProps) {
  const [activeTab, setActiveTab] = useState<'norman' | 'books'>('norman');
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          key="don-norman-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="don-norman-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D0E11]/60 dark:bg-black/75 backdrop-blur-[4px]"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/12 bg-white dark:bg-[#141824] shadow-[0_32px_90px_-20px_rgba(13,14,17,0.45)]"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-white/10 px-5 py-4 sm:px-7">
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-slate-400">
                  <span className="font-mono font-semibold text-[#2554FF] dark:text-[#7A9AFF]">
                    UX Foundations
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Pioneer & Essential Reading</span>
                </div>
                <h2
                  id="don-norman-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-[#0D0E11] dark:text-white"
                >
                  Don Norman & Essential UI/UX Books
                </h2>
              </div>

              <div className="flex items-center gap-3">
                {/* Clean Tab Switcher */}
                <div
                  role="tablist"
                  aria-label="Modal sections"
                  className="flex items-center gap-1 rounded-lg bg-[#EAEAE6] dark:bg-white/10 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'norman'}
                    onClick={() => setActiveTab('norman')}
                    className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'norman'
                        ? 'text-white dark:text-[#0D0E11]'
                        : 'text-zinc-600 dark:text-slate-300 hover:text-[#0D0E11] dark:hover:text-white'
                    }`}
                  >
                    {activeTab === 'norman' && (
                      <motion.span
                        layoutId="normanModalTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-[#0D0E11] dark:bg-white"
                      />
                    )}
                    <span className="relative z-10">Don Norman</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'books'}
                    onClick={() => setActiveTab('books')}
                    className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'books'
                        ? 'text-white dark:text-[#0D0E11]'
                        : 'text-zinc-600 dark:text-slate-300 hover:text-[#0D0E11] dark:hover:text-white'
                    }`}
                  >
                    {activeTab === 'books' && (
                      <motion.span
                        layoutId="normanModalTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-[#0D0E11] dark:bg-white"
                      />
                    )}
                    <span className="relative z-10">More UI/UX Books ({UX_BOOKS.length})</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/12 text-zinc-500 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-[#0D0E11] dark:hover:text-white transition-colors shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <AnimatePresence mode="wait">
                {activeTab === 'norman' ? (
                  <motion.div
                    key="tab-norman"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-8"
                  >
                    {/* Biography Split */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                      <div className="sm:col-span-4">
                        <div className="mx-auto aspect-square max-w-[210px] overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-white/12 bg-gradient-to-br from-[#DCE4FF] to-[#F6F1E7] dark:from-[#1D2847] dark:to-[#181D2B] shadow-sm">
                          {portraitFailed ? (
                            <div className="flex h-full w-full items-center justify-center font-display text-3xl font-bold text-[#2554FF] dark:text-[#7A9AFF]">
                              DN
                            </div>
                          ) : (
                            <img
                              src="/src/assets/images/don_norman_playful_1796813809761.jpg"
                              alt="Playful portrait of Don Norman holding a white teapot"
                              referrerPolicy="no-referrer"
                              onError={() => setPortraitFailed(true)}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                      </div>

                      <div className="sm:col-span-8 space-y-3">
                        <div className="text-xs font-mono text-zinc-500 dark:text-slate-400">
                          Co-founder, Nielsen Norman Group · Former VP at Apple
                        </div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#0D0E11] dark:text-white">
                          The Pioneer Who Named “User Experience”
                        </h3>
                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-slate-300 dark:tracking-[0.01em]">
                          In 1993 at Apple, cognitive scientist and design thinker Don Norman created the title <em>User Experience Architect</em> because he wanted a term that covered every part of a person’s interaction with a product—from unboxing and interface clarity to emotion and helpfulness.
                        </p>
                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-slate-300 dark:tracking-[0.01em]">
                          His work shifted technology away from forcing humans to think like machines and toward designing tools that naturally fit human psychology.
                        </p>
                      </div>
                    </div>

                    {/* Featured Landmark Book */}
                    <div className="rounded-2xl border border-zinc-200/90 dark:border-white/12 bg-gradient-to-br from-[#F4F7FF] via-white to-[#F7F5EE] dark:from-[#182036] dark:via-[#151A28] dark:to-[#131924] p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div className="flex h-12 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-b from-[#2554FF] to-[#1A3FCC] text-white shadow-sm">
                            <BookOpen className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="text-xs font-mono text-[#2554FF] dark:text-[#86A4FF]">
                              Signature Book · First Published 1988 (Revised 2013)
                            </div>
                            <h4 className="mt-0.5 font-display text-xl font-bold text-[#0D0E11] dark:text-white">
                              The Design of Everyday Things
                            </h4>
                          </div>
                        </div>

                        <a
                          href="https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#1C2336] px-3 py-1.5 text-xs font-semibold text-[#0D0E11] dark:text-slate-100 hover:border-[#2554FF]/50 transition-colors whitespace-nowrap"
                        >
                          About the Book
                          <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                        </a>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-slate-300 dark:tracking-[0.01em]">
                        Widely considered the #1 starting book for UI/UX beginners. Using relatable everyday objects—doors, stovetops, light switches, and teapots—Norman explains why some products feel effortless while others leave smart people feeling frustrated.
                      </p>

                      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-zinc-200/70 dark:border-white/10 pt-5 md:grid-cols-3">
                        {NORMAN_KEY_IDEAS.map((idea, idx) => (
                          <div key={idea.term} className="space-y-1.5">
                            <div className="font-mono text-[11px] font-semibold text-[#2554FF] dark:text-[#86A4FF]">
                              0{idx + 1}. {idea.term}
                            </div>
                            <p className="text-xs leading-relaxed text-zinc-600 dark:text-slate-300">
                              {idea.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quick Jump to More UI/UX Books */}
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200/80 dark:border-white/10 bg-[#F7F7F5] dark:bg-[#10141F] px-4 py-3.5 text-xs">
                      <span className="text-zinc-600 dark:text-slate-300">
                        Want to build your UI/UX bookshelf? Explore 6 more beginner-friendly classics.
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('books')}
                        className="font-semibold text-[#2554FF] dark:text-[#86A4FF] hover:underline whitespace-nowrap"
                      >
                        Browse More UI/UX Books →
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="tab-books"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-5"
                  >
                    <p className="text-sm text-zinc-600 dark:text-slate-300">
                      Six essential UI and UX books recommended alongside <em>The Design of Everyday Things</em>—covering usability, visual craft, psychology, and interaction design.
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {UX_BOOKS.map((book) => (
                        <a
                          key={book.title}
                          href={book.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-col justify-between rounded-xl border border-zinc-200/90 dark:border-white/10 bg-gradient-to-b from-white to-[#FAFAFA] dark:from-[#1A2030] dark:to-[#151A27] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2554FF]/45 dark:hover:border-[#6386FF]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
                        >
                          <div>
                            <div className="flex items-start gap-3">
                              <div
                                className={`mt-0.5 flex h-11 w-9 shrink-0 items-center justify-center rounded-md bg-gradient-to-b ${book.spineColor} text-white shadow-xs`}
                              >
                                <BookOpen className="h-4 w-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-slate-400">
                                  <span>{book.focus}</span>
                                  <span className="font-mono tabular-nums">{book.year}</span>
                                </div>
                                <h4 className="mt-0.5 font-display text-base font-bold text-[#0D0E11] dark:text-white group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors leading-snug">
                                  {book.title}
                                </h4>
                                <div className="text-xs text-zinc-500 dark:text-slate-400 mt-0.5">
                                  by {book.author}
                                </div>
                              </div>
                            </div>

                            <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-slate-300">
                              {book.summary}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 dark:border-white/8 pt-3 text-[11px]">
                            <span className="text-zinc-500 dark:text-slate-400 truncate">
                              {book.bestFor}
                            </span>
                            <span className="inline-flex items-center gap-1 font-semibold text-[#2554FF] dark:text-[#86A4FF] shrink-0">
                              View
                              <ExternalLink className="h-3 w-3" />
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
