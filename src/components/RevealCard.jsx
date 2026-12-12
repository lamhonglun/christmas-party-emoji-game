import { Lightbulb, Lock, Type, Sparkles } from 'lucide-react';

const VARIANTS = {
  meaning: {
    unlocked: 'bg-[#F6EBD2] text-pine-900 border-transparent',
    locked: 'bg-black/15 text-cream-200 border-gold-500/25',
    iconWrap: 'bg-gold-500 text-pine-900',
    Icon: Lightbulb,
  },
  firstChar: {
    unlocked: 'bg-cream-50 text-pine-900 border-transparent',
    locked: 'bg-black/15 text-cream-200 border-gold-500/25',
    iconWrap: 'bg-pine-900 text-cream-100 border border-gold-400',
    Icon: Type,
  },
  answer: {
    unlocked: 'bg-holly-600 text-white border-transparent',
    locked: 'bg-holly-700/40 text-cream-100 border-holly-500/40',
    iconWrap: 'bg-holly-700 text-gold-300',
    Icon: Sparkles,
  },
};

export default function RevealCard({
  variant,
  title,
  hintKey,
  revealed,
  onReveal,
  children,
}) {
  const style = VARIANTS[variant];
  const Icon = style.Icon;

  return (
    <button
      type="button"
      onClick={(event) => {
        event.currentTarget.blur();
        if (!revealed) onReveal();
      }}
      className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left shadow-sm transition ${
        revealed ? `${style.unlocked} reveal-in` : style.locked
      } ${revealed ? 'cursor-default' : 'hover:brightness-110'}`}
    >
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${style.iconWrap}`}>
        {revealed ? <Icon className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-bold ${revealed && variant !== 'answer' ? 'text-pine-800' : ''}`}>
          {title}
        </p>
        {revealed ? (
          <div className={`mt-1 leading-relaxed ${variant === 'answer' ? 'text-2xl font-black tracking-[0.35em] sm:text-3xl' : 'text-lg sm:text-xl'}`}>
            {children}
          </div>
        ) : (
          <p className="mt-1 text-sm opacity-80">
            按一下揭曉{hintKey ? `（或按 ${hintKey}）` : ''}
          </p>
        )}
      </div>
    </button>
  );
}
