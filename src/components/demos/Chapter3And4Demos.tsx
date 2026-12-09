import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Home,
  Search,
  PlusSquare,
  Film,
  User,
  Check,
  Send,
  Play,
  Volume2,
  Subtitles,
  Maximize,
  Settings,
  Calendar,
} from 'lucide-react';
import type { DemoProps } from './Chapter1And2Demos';

// 12. Miller's Law — Amazon Categories (Chunking)
export function MillersDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const flatList = [
    'Cables', 'Chairs', 'Keyboards', 'Lamps', 'Books', 'Headphones',
    'Mugs', 'Desks', 'Monitors', 'Notebooks', 'Speakers', 'Plants',
  ];

  const groups = [
    { name: 'Audio', items: ['Headphones', 'Speakers'] },
    { name: 'Desk', items: ['Monitors', 'Keyboards'] },
    { name: 'Home', items: ['Lamps', 'Chairs'] },
  ];

  if (mode === 'bad') {
    return (
      <div className="space-y-2">
        <div className="text-[11px] font-semibold text-zinc-900">All Departments (12)</div>
        <div className="flex flex-wrap gap-1.5 text-[11px] text-zinc-600">
          {flatList.map((item) => (
            <span key={item} className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5">
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between border-b border-zinc-100 pb-1.5">
        <span className="font-display text-xs font-bold text-zinc-900">
          amazon<span className="text-[#FF9900]">.</span>
        </span>
        <span className="font-mono text-[10px] text-zinc-400">3 Chunks</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {groups.map((group) => (
          <div key={group.name} className="rounded-lg border border-zinc-200/80 bg-[#F7F7F5] p-2">
            <div className="text-[11px] font-semibold text-zinc-900 mb-1.5 border-b border-[#FF9900]/40 pb-1">
              {group.name}
            </div>
            <ul className="space-y-1 text-[11px] text-zinc-600">
              {group.items.map((item) => (
                <li
                  key={item}
                  className={`truncate ${item === 'Headphones' && !compact ? 'font-semibold text-[#2554FF]' : ''}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// 13. Serial Position Effect — Instagram Bottom Bar
export function SerialPositionDemo({ mode, size = 'compact' }: DemoProps) {
  const [active, setActive] = useState('Home');
  const compact = size === 'compact';

  const goodNav = [
    { label: 'Home', icon: Home },
    { label: 'Search', icon: Search },
    { label: 'Create', icon: PlusSquare },
    { label: 'Reels', icon: Film },
    { label: 'Profile', icon: User },
  ];

  const badNav = [
    { label: 'Reels', icon: Film },
    { label: 'Create', icon: PlusSquare },
    { label: 'Home', icon: Home },
    { label: 'Profile', icon: User },
    { label: 'Search', icon: Search },
  ];

  const navItems = mode === 'good' ? goodNav : badNav;

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="rounded-xl bg-gradient-to-br from-[#F9CE34]/20 via-[#EE2A7B]/15 to-[#6228D7]/20 border border-zinc-200/70 p-3.5 text-center">
        <div className="font-display text-xs font-semibold text-zinc-900">{active} View</div>
        <div className="mt-0.5 text-[11px] text-zinc-600">
          {mode === 'good'
            ? 'First (Home) & Last (Profile) anchor instant recall.'
            : 'Core tabs buried in the middle slow muscle memory.'}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-zinc-200 pt-2 px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isCurrent = active === item.label;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => !compact && setActive(item.label)}
              className={`flex flex-col items-center gap-0.5 px-1.5 py-1 rounded-md transition-colors ${
                isCurrent ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-800'
              }`}
            >
              <Icon className={`h-4 w-4 ${isCurrent ? 'stroke-[2.4]' : ''}`} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 14. Von Restorff Effect — Dropbox Pricing
export function VonRestorffDemo({ mode, size = 'compact' }: DemoProps) {
  const [selected, setSelected] = useState('Plus');
  const compact = size === 'compact';
  const plans = [
    { name: 'Basic', price: '$0', note: '2 GB' },
    { name: 'Plus', price: '$10', note: '2 TB · Best Value', highlight: true },
    { name: 'Team', price: '$18', note: '5 TB' },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {plans.map((plan) => {
        const isFeatured = mode === 'good' && plan.highlight;
        const isSelected = selected === plan.name;
        return (
          <button
            key={plan.name}
            type="button"
            onClick={() => !compact && setSelected(plan.name)}
            className={`rounded-xl border p-2.5 text-left transition-all ${
              isFeatured
                ? 'border-[#0061FF] bg-[#0061FF] text-white shadow-[0_10px_24px_-8px_rgba(0,97,255,0.55)] -translate-y-0.5'
                : isSelected && !compact
                  ? 'border-zinc-900 bg-zinc-50 text-zinc-900'
                  : 'border-zinc-200 bg-white text-zinc-900 hover:border-zinc-300'
            }`}
          >
            <div className={`text-[10px] font-medium ${isFeatured ? 'text-blue-100' : 'text-zinc-400'}`}>
              {isFeatured ? 'Best Value' : 'Plan'}
            </div>
            <div className="mt-0.5 font-display text-xs font-semibold">{plan.name}</div>
            <div className="mt-1 font-mono text-sm font-semibold tabular-nums">{plan.price}</div>
            {!compact && (
              <div className={`mt-1 text-[10px] ${isFeatured ? 'text-blue-100' : 'text-zinc-500'}`}>
                {plan.note}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

// 15. Zeigarnik Effect — LinkedIn Profile Completion
export function ZeigarnikDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const [steps, setSteps] = useState([
    { label: 'Upload headshot', done: true },
    { label: 'Write crisp headline', done: true },
    { label: 'Add 3 core skills', done: false },
  ]);

  const completedCount = steps.filter((s) => s.done).length;
  const pct = Math.round((completedCount / steps.length) * 100);

  const toggle = (index: number) => {
    if (compact) return;
    setSteps((prev) => prev.map((s, i) => (i === index ? { ...s, done: !s.done } : s)));
  };

  if (mode === 'bad') {
    return (
      <div className="space-y-2 text-xs text-zinc-500">
        <div className="font-semibold text-zinc-900">Account Settings</div>
        <p className="text-[11px] leading-relaxed">
          You may optionally edit your profile bio, work experience, and endorsements across the tabs above.
        </p>
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2 text-[11px]">
          No completion tracker — users leave unfinished.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-[#0A66C2] font-display text-[10px] font-bold text-white">
            in
          </span>
          <span className="font-semibold text-zinc-900">Profile Strength</span>
        </div>
        <span className="font-mono text-[11px] font-medium text-[#0A66C2] tabular-nums">
          {completedCount}/{steps.length} ({pct}%)
        </span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-zinc-200 overflow-hidden">
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="h-full rounded-full bg-[#0A66C2]"
        />
      </div>

      <div className="space-y-1">
        {steps.map((step, i) => (
          <button
            key={step.label}
            type="button"
            onClick={() => toggle(i)}
            className="flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left text-xs hover:bg-zinc-50 transition-colors"
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                step.done ? 'border-[#0A66C2] bg-[#0A66C2] text-white' : 'border-zinc-300 bg-white'
              }`}
            >
              {step.done && <Check className="h-2.5 w-2.5" />}
            </span>
            <span className={step.done ? 'text-zinc-400 line-through' : 'font-medium text-zinc-800'}>
              {step.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// 16. Peak-End Rule — Mailchimp Campaign Send
export function PeakEndDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const [sent, setSent] = useState(compact ? true : false);

  if (mode === 'bad') {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center space-y-3">
        {sent ? (
          <div className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-[11px] text-zinc-600">
            HTTP 200 OK · batch_id=9842 queued.
            {!compact && (
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-2 block mx-auto underline text-zinc-500"
              >
                Reset
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="text-xs text-zinc-600">Newsletter ready for 2,400 subscribers.</div>
            <button
              type="button"
              onClick={() => setSent(true)}
              className="rounded border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
            >
              Submit Batch
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      {sent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full rounded-xl bg-[#FFE01B] p-4 text-[#0D0E11]"
        >
          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0E11] text-[#FFE01B]">
            <Check className="h-4 w-4" />
          </div>
          <div className="mt-2 font-display text-sm font-bold">High five — it’s sent!</div>
          <div className="mt-0.5 text-[11px] text-zinc-800">
            Delivering cleanly to 2,400 subscribers.
          </div>
          {!compact && (
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-2.5 text-[11px] font-semibold underline underline-offset-2"
            >
              Test send moment again
            </button>
          )}
        </motion.div>
      ) : (
        <div className="space-y-3">
          <div className="text-xs text-zinc-600">All links verified · 2,400 subscribers ready</div>
          <button
            type="button"
            onClick={() => setSent(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0D0E11] px-4 py-2 text-xs font-medium text-white hover:bg-[#2554FF] transition-colors"
          >
            <Send className="h-3.5 w-3.5" /> Send Campaign
          </button>
        </div>
      )}
    </div>
  );
}

// 17. Aesthetic-Usability Effect — Squarespace (Dark Architectural Studio)
export function AestheticUsabilityDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';

  if (mode === 'bad') {
    return (
      <div className="space-y-2 bg-zinc-200 p-2.5 border-2 border-zinc-500 text-black">
        <div className="font-mono text-xs font-bold uppercase">CREATE ACCOUNT FORM</div>
        <div className="flex gap-1">
          <input readOnly value="alex@studio.co" className="w-1/2 border border-zinc-600 bg-white px-1.5 py-0.5 text-[10px]" />
          <button type="button" className="border border-zinc-700 bg-zinc-300 px-2 py-0.5 text-[10px] font-bold">
            SUBMIT
          </button>
        </div>
        <div className="text-[10px] text-zinc-700">Enter valid email address to continue registration.</div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-center">
      <div className="font-mono text-[10px] tracking-widest text-zinc-400">SQUARESPACE</div>
      <div className={`mt-1.5 font-display font-medium tracking-tight text-white ${compact ? 'text-lg' : 'text-2xl'}`}>
        Everything to sell anything.
      </div>
      <p className="mt-1 text-xs text-zinc-400">Balanced typography makes even simple forms feel effortless.</p>
      <div className="mt-4 flex gap-2">
        <input
          type="email"
          readOnly={compact}
          defaultValue="alex@studio.co"
          aria-label="Email address"
          className="w-full rounded-lg border border-white/15 bg-white/6 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/40 focus:outline-none"
        />
        <button
          type="button"
          className="shrink-0 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0D0E11] hover:bg-zinc-200 transition-colors"
        >
          Start
        </button>
      </div>
    </div>
  );
}

// 18. Goal-Gradient Effect — Duolingo
export function GoalGradientDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const [step, setStep] = useState(3);
  const total = 5;
  const pct = Math.min(100, Math.round((step / total) * 100));

  const advance = () => {
    if (compact) return;
    setStep((s) => (s >= total ? 2 : s + 1));
  };

  return (
    <div className="space-y-3">
      {mode === 'good' && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-zinc-800">
              {step >= total ? 'Lesson Complete!' : `${total - step} steps to daily goal`}
            </span>
            <span className="font-mono font-semibold text-[#58CC02] tabular-nums">{pct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-zinc-200 overflow-hidden p-0.5">
            <motion.div
              animate={{ width: `${pct}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="h-full rounded-full bg-[#58CC02]"
            />
          </div>
        </div>
      )}

      <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-3 text-center space-y-2.5">
        <div className="text-xs font-semibold text-zinc-900">Translate “Good morning”</div>
        <div className="flex justify-center gap-2">
          <motion.button
            whileTap={{ y: 2 }}
            type="button"
            onClick={advance}
            className="rounded-xl border-2 border-b-4 border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:border-[#58CC02] hover:text-[#46A302] transition-colors"
          >
            Buenos días
          </motion.button>
          <motion.button
            whileTap={{ y: 2 }}
            type="button"
            onClick={advance}
            className="rounded-xl border-2 border-b-4 border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:border-zinc-300 transition-colors"
          >
            Buenas noches
          </motion.button>
        </div>
      </div>
    </div>
  );
}

// 19. Occam's Razor — Slack Signup
export function OccamsRazorDemo({ mode, size = 'compact' }: DemoProps) {
  const [email, setEmail] = useState('');
  const compact = size === 'compact';

  if (mode === 'bad') {
    return (
      <div className="grid grid-cols-2 gap-1.5 text-[10px]">
        <input readOnly placeholder="First name*" className="rounded border border-zinc-300 px-2 py-1" />
        <input readOnly placeholder="Last name*" className="rounded border border-zinc-300 px-2 py-1" />
        <input readOnly placeholder="Work email*" className="rounded border border-zinc-300 px-2 py-1" />
        <input readOnly placeholder="Phone*" className="rounded border border-zinc-300 px-2 py-1" />
        <input readOnly placeholder="Team size*" className="rounded border border-zinc-300 px-2 py-1" />
        <input readOnly placeholder="Job title*" className="rounded border border-zinc-300 px-2 py-1" />
        <button type="button" className="col-span-2 rounded bg-zinc-800 py-1.5 text-white font-medium">
          Create Workspace
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <div className="font-display text-sm font-bold tracking-tight text-[#4A154B]">slack</div>
      <div className="mt-1 text-xs font-medium text-zinc-900">First, enter your work email</div>
      <div className={`mt-2.5 w-full space-y-2 ${compact ? 'max-w-[220px]' : 'max-w-xs'}`}>
        <input
          type="email"
          readOnly={compact}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@company.com"
          aria-label="Work email"
          className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-xs focus:border-[#4A154B] focus:outline-none"
        />
        <button
          type="button"
          className="w-full rounded-lg bg-[#4A154B] py-1.5 text-xs font-semibold text-white hover:bg-[#611f69] transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// 20. Pareto Principle — YouTube Player (Dark Native)
export function ParetoDemo({ mode, size = 'compact' }: DemoProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const compact = size === 'compact';

  return (
    <div className="flex h-full flex-col justify-between">
      <div
        className={`${compact ? 'h-32' : 'h-44'} relative rounded-lg bg-gradient-to-br from-[#1F2430] via-[#14171F] to-[#090A0E] text-white flex flex-col justify-between p-3 overflow-hidden`}
      >
        <div className="flex items-start justify-between text-[10px] text-zinc-300">
          <span className="font-medium">Design Systems in 5 Minutes</span>
          {mode === 'good' && menuOpen && !compact && (
            <div className="rounded-lg bg-black/85 border border-white/15 px-2.5 py-2 text-left text-[10px] text-zinc-200 space-y-1 backdrop-blur-sm">
              <div>Playback speed · 1.0x</div>
              <div>Quality · 4K 2160p</div>
              <div>Ambient mode · On</div>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="h-1 w-full rounded-full bg-white/20 overflow-hidden">
            <div className="h-full w-2/5 bg-[#FF0000]" />
          </div>

          {mode === 'bad' ? (
            <div className="flex flex-wrap items-center gap-1.5 text-[9px] text-zinc-300 font-mono">
              <span>PLAY</span>
              <span>VOL</span>
              <span>0.5x</span>
              <span>1x</span>
              <span>1.5x</span>
              <span>720p</span>
              <span>4K</span>
              <span>CC</span>
              <span>LOOP</span>
              <span>NERDS</span>
              <span>CAST</span>
              <span>FULL</span>
            </div>
          ) : (
            <div className="flex items-center justify-between text-zinc-100">
              <div className="flex items-center gap-3">
                <Play className="h-3.5 w-3.5 fill-current" />
                <Volume2 className="h-3.5 w-3.5" />
                <span className="font-mono text-[10px] text-zinc-400 tabular-nums">1:42 / 5:00</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Subtitles className="h-3.5 w-3.5 text-zinc-300" />
                <button
                  type="button"
                  onClick={() => !compact && setMenuOpen((o) => !o)}
                  aria-label="Settings"
                  className="hover:text-white transition-colors"
                >
                  <Settings className="h-3.5 w-3.5" />
                </button>
                <Maximize className="h-3.5 w-3.5 text-zinc-300" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 21. Parkinson's Law — Calendly Booking
export function ParkinsonsDemo({ mode, size = 'compact' }: DemoProps) {
  const [slot, setSlot] = useState<string>('10:30 AM');
  const compact = size === 'compact';
  const slots = ['10:00 AM', '10:30 AM', '2:00 PM'];

  if (mode === 'bad') {
    return (
      <div className="space-y-2 text-xs">
        <div className="font-semibold text-zinc-900">Email to Request a Call</div>
        <textarea
          readOnly
          rows={3}
          defaultValue="Let me know 3 or 4 times next week that work in your timezone and we can trade emails..."
          className="w-full rounded-lg border border-zinc-300 p-2 text-[11px] text-zinc-600"
        />
        <div className="font-mono text-[10px] text-amber-700">Avg. booking time: 2 days (6 emails)</div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-zinc-900 flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-[#006BFF]" /> 30 Min Intro Call
        </span>
        <span className="font-mono text-[10px] text-zinc-500">Thu, May 14</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {slots.map((time) => {
          const picked = slot === time;
          return (
            <button
              key={time}
              type="button"
              onClick={() => !compact && setSlot(time)}
              className={`rounded-lg border py-2 text-[11px] font-mono tabular-nums transition-all ${
                picked
                  ? 'border-[#006BFF] bg-[#006BFF] text-white font-semibold shadow-xs'
                  : 'border-[#006BFF]/30 bg-white text-[#006BFF] hover:border-[#006BFF]'
              }`}
            >
              {time}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <span>Confirmed for {slot}</span>
        <span className="font-mono text-[#006BFF] font-medium">15 sec</span>
      </div>
    </div>
  );
}
