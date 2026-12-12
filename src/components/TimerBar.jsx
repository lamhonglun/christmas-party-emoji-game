import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { formatClock } from '../utils/playAlert.js';

export default function TimerBar({
  timerSeconds,
  timeRemainingMs,
  isTimerRunning,
  timeUp,
  audioAlert,
  canToggle = true,
  canReset = true,
  onToggle,
  onReset,
}) {
  if (timerSeconds == null) {
    return (
      <div className="mb-4 flex items-center justify-center rounded-full border border-gold-500/40 bg-black/20 px-4 py-2 text-sm text-gold-200">
        不計時模式 · 主持按節奏揭曉即可
      </div>
    );
  }

  const total = Math.max(timerSeconds * 1000, 1);
  const ratio = Math.max(0, Math.min(1, timeRemainingMs / total));
  const urgent = timeRemainingMs > 0 && timeRemainingMs <= 5000;
  const barColor = timeUp || timeRemainingMs <= 0
    ? 'bg-holly-500'
    : urgent
      ? 'bg-gold-300'
      : 'bg-gold-500';

  return (
    <div className={`mb-4 rounded-2xl border border-gold-500/30 bg-black/20 px-4 py-3 ${timeUp ? 'timeup-flash' : ''}`}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className={`font-mono text-2xl tabular-nums text-cream-100 ${urgent || timeUp ? 'timer-urgent text-gold-300' : ''}`}>
            {timeUp && timeRemainingMs <= 0 ? '時間到' : formatClock(timeRemainingMs)}
          </span>
          {audioAlert ? (
            <Volume2 className="h-4 w-4 text-gold-400" aria-hidden />
          ) : (
            <VolumeX className="h-4 w-4 text-gold-400/70" aria-hidden />
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!canToggle}
            onClick={(event) => {
              event.currentTarget.blur();
              onToggle();
            }}
            className="inline-flex items-center gap-1 rounded-full border border-gold-500/60 bg-pine-900 px-3 py-1.5 text-sm text-cream-100 hover:bg-pine-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isTimerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isTimerRunning ? '暫停' : '繼續'}
            <kbd className="ml-1 rounded bg-black/30 px-1.5 text-[10px] text-gold-300">Space</kbd>
          </button>
          <button
            type="button"
            disabled={!canReset}
            onClick={(event) => {
              event.currentTarget.blur();
              onReset();
            }}
            className="inline-flex items-center gap-1 rounded-full border border-gold-500/40 bg-transparent px-3 py-1.5 text-sm text-gold-200 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-4 w-4" />
            重設
          </button>
        </div>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-black/40">
        <div
          className={`h-full rounded-full transition-[width] duration-100 ease-linear ${barColor} ${urgent ? 'timer-urgent' : ''}`}
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
    </div>
  );
}
