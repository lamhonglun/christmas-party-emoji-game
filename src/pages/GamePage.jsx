import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  PartyPopper,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Type,
} from 'lucide-react';
import TimerBar from '../components/TimerBar.jsx';
import RevealCard from '../components/RevealCard.jsx';
import SummaryModal from '../components/SummaryModal.jsx';
import confetti from 'canvas-confetti';
import { shuffle } from '../utils/shuffle.js';
import { bindGameKeys } from '../utils/keyboardShortcuts.js';
import { playTimeUpAlert, pointsForStage, splitEmoji } from '../utils/playAlert.js';

export default function GamePage({
  pool,
  timerSeconds,
  audioAlert,
  scoringEnabled,
  onBackToSettings,
}) {
  const [queue, setQueue] = useState(() => shuffle(pool));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reveals, setReveals] = useState(() => Array(pool.length).fill(0));
  const [timeRemainingMs, setTimeRemainingMs] = useState(() => (timerSeconds == null ? 0 : timerSeconds * 1000));
  const [isTimerRunning, setIsTimerRunning] = useState(() => timerSeconds != null);
  const [timeUp, setTimeUp] = useState(false);
  const [scores, setScores] = useState(() => Array(pool.length).fill(null));
  const [phase, setPhase] = useState('playing');
  const alertedRef = useRef(false);

  const question = queue[currentIndex];
  const total = queue.length;
  const revealStage = reveals[currentIndex] ?? 0;
  const bankNumber = question ? String(question.id).replace(/^q/i, '') : '';

  useEffect(() => {
    confetti.reset();
    return () => confetti.reset();
  }, []);

  const startQuestionTimer = useCallback(() => {
    if (timerSeconds == null) {
      setIsTimerRunning(false);
      setTimeRemainingMs(0);
      setTimeUp(false);
      alertedRef.current = true;
      return;
    }
    setTimeRemainingMs(timerSeconds * 1000);
    setIsTimerRunning(true);
    setTimeUp(false);
    alertedRef.current = false;
  }, [timerSeconds]);

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    if (!isTimerRunning || timerSeconds == null) return undefined;
    const id = window.setInterval(() => {
      setTimeRemainingMs((ms) => (ms <= 100 ? 0 : ms - 100));
    }, 100);
    return () => window.clearInterval(id);
  }, [isTimerRunning, timerSeconds, phase, currentIndex]);

  useEffect(() => {
    if (phase !== 'playing' || timerSeconds == null) return;
    if (timeRemainingMs === 0 && !alertedRef.current) {
      alertedRef.current = true;
      setIsTimerRunning(false);
      setTimeUp(true);
      if (audioAlert) playTimeUpAlert();
    }
  }, [timeRemainingMs, audioAlert, timerSeconds, phase]);

  const stopTimer = useCallback(() => {
    setIsTimerRunning(false);
    alertedRef.current = true;
  }, []);

  const setStage = useCallback((stage) => {
    setReveals((prev) => {
      const next = [...prev];
      next[currentIndex] = Math.max(next[currentIndex] ?? 0, stage);
      return next;
    });
  }, [currentIndex]);

  const markScore = useCallback(
    (points) => {
      setScores((prev) => {
        const next = [...prev];
        if (next[currentIndex] == null) next[currentIndex] = points;
        return next;
      });
    },
    [currentIndex],
  );

  const revealAnswer = useCallback(
    (points = 0) => {
      if (revealStage >= 3) return;
      markScore(points);
      setReveals((prev) => {
        const next = [...prev];
        next[currentIndex] = 3;
        return next;
      });
      stopTimer();
    },
    [currentIndex, markScore, revealStage, stopTimer],
  );

  const solveNow = useCallback(() => {
    if (revealStage >= 3) return;
    revealAnswer(pointsForStage(revealStage));
  }, [revealAnswer, revealStage]);

  const applyQuestionTimer = useCallback(
    (index) => {
      const stage = reveals[index] ?? 0;
      if (stage >= 3) {
        stopTimer();
        setTimeUp(false);
        return;
      }
      startQuestionTimer();
    },
    [reveals, startQuestionTimer, stopTimer],
  );

  const goNext = useCallback(() => {
    if (revealStage < 3) {
      markScore(0);
    }
    if (currentIndex >= queue.length - 1) {
      setIsTimerRunning(false);
      setPhase('summary');
      return;
    }
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    applyQuestionTimer(nextIndex);
  }, [applyQuestionTimer, currentIndex, markScore, queue.length, revealStage]);

  const goPrev = useCallback(() => {
    if (currentIndex <= 0) return;
    const prevIndex = currentIndex - 1;
    setCurrentIndex(prevIndex);
    applyQuestionTimer(prevIndex);
  }, [applyQuestionTimer, currentIndex]);

  const toggleTimer = useCallback(() => {
    if (timerSeconds == null || revealStage >= 3 || timeRemainingMs <= 0) return;
    setIsTimerRunning((running) => !running);
  }, [revealStage, timeRemainingMs, timerSeconds]);

  const resetTimer = useCallback(() => {
    if (timerSeconds == null || revealStage >= 3) return;
    startQuestionTimer();
  }, [revealStage, startQuestionTimer, timerSeconds]);

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    return bindGameKeys({
      toggleTimer,
      hint1: () => setStage(1),
      hint2: () => setStage(2),
      reveal: () => revealAnswer(0),
      next: goNext,
      prev: goPrev,
    });
  }, [phase, toggleTimer, setStage, revealAnswer, goNext, goPrev]);

  function playAgain() {
    setQueue(shuffle(pool));
    setCurrentIndex(0);
    setReveals(Array(pool.length).fill(0));
    setScores(Array(pool.length).fill(null));
    setPhase('playing');
    startQuestionTimer();
  }

  if (phase === 'summary') {
    return (
      <SummaryModal
        total={total}
        scores={scores}
        scoringEnabled={scoringEnabled}
        onPlayAgain={playAgain}
        onBackToSettings={onBackToSettings}
      />
    );
  }

  if (!question) return null;

  const glyphs = splitEmoji(question.emoji);
  const potential = pointsForStage(revealStage);
  const alreadyScored = scores[currentIndex] != null;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold-500 bg-pine-900 px-3 py-1 text-xs font-bold tracking-[0.14em] text-gold-300">
          🎄 CHRISTMAS PARTY GAME
        </div>
        <div data-testid="progress" className="rounded-full bg-gold-500 px-4 py-1 text-sm font-black text-pine-900">
          第 {currentIndex + 1} 題 / Question {currentIndex + 1}
        </div>
        <div className="rounded-full border border-gold-500/50 px-3 py-1 text-xs font-bold tracking-wider text-gold-300">
          第 {currentIndex + 1} 題 / {total}
        </div>
      </div>

      <TimerBar
        timerSeconds={timerSeconds}
        timeRemainingMs={timeRemainingMs}
        isTimerRunning={isTimerRunning}
        timeUp={timeUp}
        audioAlert={audioAlert}
        canToggle={revealStage < 3 && timeRemainingMs > 0}
        canReset={revealStage < 3}
        onToggle={toggleTimer}
        onReset={resetTimer}
      />

      <div data-testid="emoji-board" className="relative mb-4 overflow-hidden rounded-3xl bg-cream-100 px-4 py-8 text-center shadow-sm">
        {isTimerRunning ? null : timerSeconds != null && revealStage < 3 && timeRemainingMs > 0 ? (
          <p className="absolute left-4 top-3 rounded-full bg-pine-800/90 px-3 py-1 text-xs text-cream-100">已暫停</p>
        ) : null}
        <p
          data-testid="bank-number"
          className="absolute right-3 top-3 rounded-md bg-gold-500 px-2 py-0.5 text-xs font-black text-pine-900"
          aria-label={`題庫原題 ${bankNumber}`}
        >
          原題 {bankNumber}
        </p>
        <p className="mb-4 text-sm font-medium text-pine-700">睇 Emoji 估四字成語</p>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {glyphs.map((glyph, index) => (
            <span
              key={`${question.id}-${index}`}
              className="select-none text-6xl leading-none sm:text-7xl lg:text-8xl"
              aria-hidden={false}
            >
              {glyph}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div data-testid="hint1-card">
        <RevealCard
          variant="meaning"
          title="提示 1（意思）："
          hintKey="1"
          revealed={revealStage >= 1}
          onReveal={() => setStage(1)}
        >
          {question.meaning}
        </RevealCard>
        </div>
        <div data-testid="hint2-card">
        <RevealCard
          variant="firstChar"
          title="提示 2（第一個字）："
          hintKey="2"
          revealed={revealStage >= 2}
          onReveal={() => setStage(2)}
        >
          <span className="tracking-[0.2em]">{question.firstCharHint}</span>
        </RevealCard>
        </div>
        <div data-testid="answer-card">
        <RevealCard
          variant="answer"
          title={revealStage >= 3 ? '答案：' : '答案'}
          hintKey="Enter"
          revealed={revealStage >= 3}
          onReveal={() => revealAnswer(0)}
        >
          {question.answer}
        </RevealCard>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {timerSeconds != null && (
          <>
            <HostButton
              onClick={toggleTimer}
              icon={isTimerRunning ? Pause : Play}
              disabled={revealStage >= 3 || timeRemainingMs <= 0}
            >
              {isTimerRunning ? '暫停' : '繼續'}
            </HostButton>
            <HostButton onClick={resetTimer} icon={RotateCcw} disabled={revealStage >= 3}>
              重設計時
            </HostButton>
          </>
        )}
        <HostButton onClick={() => setStage(1)} icon={Lightbulb}>
          提示 1
        </HostButton>
        <HostButton onClick={() => setStage(2)} icon={Type}>
          提示 2
        </HostButton>
        <HostButton onClick={() => revealAnswer(0)} icon={PartyPopper}>
          揭曉答案
        </HostButton>
        {scoringEnabled && (
          <HostButton
            onClick={solveNow}
            icon={Trophy}
            emphasis
            disabled={revealStage >= 3 || alreadyScored}
          >
            答中 +{potential}
          </HostButton>
        )}
        <span data-testid="prev-question">
        <HostButton onClick={goPrev} icon={ChevronLeft} disabled={currentIndex <= 0}>
          上一題
        </HostButton>
        </span>
        <span data-testid="next-question">
        <HostButton onClick={goNext} icon={currentIndex >= total - 1 ? Check : ChevronRight} emphasis={!scoringEnabled}>
          {currentIndex >= total - 1 ? '完結' : '下一題'}
        </HostButton>
        </span>
      </div>

      <p className="mt-4 text-center text-xs text-gold-300">
        快捷鍵：Space 暫停／繼續 · 1 提示 1 · 2 提示 2 · Enter 揭曉 · ← 上一題 · → 下一題
        {scoringEnabled ? ' · 用「答中」按鍵記分' : ''}
      </p>
    </div>
  );
}

function HostButton({ onClick, icon: Icon, children, emphasis = false, disabled = false }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(event) => {
        event.currentTarget.blur();
        onClick();
      }}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40 ${
        emphasis
          ? 'bg-gold-500 text-pine-900 hover:bg-gold-400'
          : 'border border-gold-500/50 text-cream-100 hover:bg-white/10'
      }`}
    >
      <Icon className="h-4 w-4" />
      {children}
    </button>
  );
}
