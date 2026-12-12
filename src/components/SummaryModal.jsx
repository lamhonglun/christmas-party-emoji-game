import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Settings } from 'lucide-react';

function fireConfetti() {
  const colors = ['#D4AF37', '#9B2335', '#FBF6EA', '#2E8B57', '#E0C35A'];
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 },
    colors,
  });
  const end = Date.now() + 900;
  const frame = () => {
    confetti({ particleCount: 3, angle: 60, spread: 50, origin: { x: 0 }, colors });
    confetti({ particleCount: 3, angle: 120, spread: 50, origin: { x: 1 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

export default function SummaryModal({
  total,
  scores,
  scoringEnabled,
  onPlayAgain,
  onBackToSettings,
}) {
  useEffect(() => {
    fireConfetti();
    return () => {
      confetti.reset();
    };
  }, []);

  const awarded = scores.filter((value) => value != null);
  const sum = awarded.reduce((acc, value) => acc + value, 0);
  const solved = scores.filter((value) => value > 0).length;
  const plus3 = scores.filter((value) => value === 3).length;
  const plus2 = scores.filter((value) => value === 2).length;
  const plus1 = scores.filter((value) => value === 1).length;

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
      <div className="mb-4 flex items-center gap-3 text-2xl">
        <span>🎄</span>
        <span className="text-gold-400">✦</span>
      </div>
      <div className="mb-[-1.4rem] z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-500 bg-holly-600 text-3xl shadow-glow">
        🎅
      </div>
      <div className="w-full rounded-[28px] border-2 border-gold-500 bg-cream-100 px-6 py-12 text-pine-900 sm:px-10">
        <h1 className="text-3xl font-black text-holly-600 sm:text-4xl">🎅 Merry Christmas! 完結！</h1>
        <p className="mt-3 text-lg text-pine-800">多謝大家參與！準備好挑戰餘下題目未？</p>
        <p className="mt-4 inline-block rounded-lg bg-cream-200 px-3 py-1 text-sm text-gold-600">
          本回合完成 {total} 題 · 完整題庫共 50 個四字成語及 50 個四字詞
        </p>

        {scoringEnabled && (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="總分" value={sum} />
            <Stat label="答中" value={`${solved} / ${total}`} />
            <Stat label="Emoji +3" value={plus3} />
            <Stat label="+2 / +1" value={`${plus2} / ${plus1}`} />
          </div>
        )}

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            data-testid="play-again"
            onClick={onPlayAgain}
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-3 font-bold text-pine-900 hover:bg-gold-400"
          >
            <RotateCcw className="h-5 w-5" />
            重新洗牌再玩
          </button>
          <button
            type="button"
            data-testid="back-settings"
            onClick={onBackToSettings}
            className="inline-flex items-center gap-2 rounded-full border-2 border-pine-800 px-5 py-3 font-bold text-pine-900 hover:bg-cream-200"
          >
            <Settings className="h-5 w-5" />
            返回設定
          </button>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-pine-800 px-3 py-4 text-cream-100">
      <p className="text-xs text-gold-300">{label}</p>
      <p className="mt-1 text-2xl font-black">{value}</p>
    </div>
  );
}
