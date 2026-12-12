import { useMemo, useState } from 'react';
import {
  CheckSquare,
  List,
  Square,
  Timer,
  Trophy,
  Volume2,
} from 'lucide-react';
import QuestionListModal from '../components/QuestionListModal.jsx';

const TIMER_PRESETS = [15, 30, 45, 60];

export default function SettingsPage({
  questions,
  selectedIds,
  setSelectedIds,
  categoryFilter,
  setCategoryFilter,
  timerPreset,
  setTimerPreset,
  customTimer,
  setCustomTimer,
  noTimer,
  setNoTimer,
  audioAlert,
  setAudioAlert,
  scoringEnabled,
  setScoringEnabled,
  spoilerMask,
  setSpoilerMask,
  onStart,
}) {
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const visible = useMemo(() => {
    if (categoryFilter === 'all') return questions;
    return questions.filter((item) => item.category === categoryFilter);
  }, [questions, categoryFilter]);

  const selectedCount = selectedIds.length;
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  function applyPreset(count) {
    const slice = count === 'all' ? visible : visible.slice(0, count);
    setSelectedIds(slice.map((item) => item.id));
  }

  function selectAllVisible() {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      visible.forEach((item) => next.add(item.id));
      return [...next];
    });
  }

  function clearVisible() {
    const hide = new Set(visible.map((item) => item.id));
    setSelectedIds((prev) => prev.filter((id) => !hide.has(id)));
  }

  function toggleOne(id) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  const customActive = !noTimer && customTimer !== '';
  const parsedCustom = Number.parseInt(customTimer, 10);
  const durationLabel = noTimer
    ? '不計時'
    : customActive && Number.isFinite(parsedCustom) && parsedCustom > 0
      ? `${parsedCustom} 秒`
      : `${timerPreset} 秒`;

  return (
    <div>
      <header className="mb-6 text-center">
        <div className="mb-2 flex items-center justify-center gap-3 text-xl">
          <span>🎄</span>
          <span className="text-gold-400">✦</span>
        </div>
        <h1 className="text-3xl font-black tracking-wide text-cream-50 sm:text-4xl lg:text-5xl">
          🎄 Christmas Party: Emoji 四字成語大挑戰
        </h1>
        <p className="mt-3 text-lg text-gold-400">睇 Emoji 估四字成語 ｜ 主持設定頁</p>
        <p className="mt-1 text-sm text-gold-300">來源：中級四字成語及四字詞</p>
        <div className="mt-4 inline-flex items-center rounded-full border border-gold-500 bg-pine-900 px-4 py-1 text-xs font-bold tracking-[0.18em] text-gold-300">
          🎄 CHRISTMAS PARTY GAME
        </div>
      </header>

      <section className="mb-6">
        <h2 className="mb-1 text-xl font-bold text-cream-100">遊戲玩法 Game Rules</h2>
        <p className="mb-3 text-sm text-gold-300">五步驟主持流程與競賽引導說明</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
          {[
            ['1', '顯示 Emoji', '畫面上率先展示 Emoji 謎題提示'],
            ['2', '玩家搶答', '現場玩家或隊伍立即估係邊個四字成語'],
            ['3', '提示 1（意思）', '如果估唔到，顯示該成語的「意思」提示'],
            ['4', '提示 2（第一個字）', '如果睇完意思都估唔到，顯示答案的「第一個字」'],
            ['5', '揭曉答案', '估中或揭曉時，展示正確的四字成語全名'],
          ].map(([num, title, body], index) => (
            <div key={num} className="relative rounded-2xl bg-cream-100 px-3 py-4 text-pine-900">
              {index < 4 && (
                <span className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-gold-500 sm:block">›</span>
              )}
              <p className="text-2xl font-black text-gold-600">{num}</p>
              <p className="mt-1 font-bold">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-pine-800">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mb-5 grid gap-4 lg:grid-cols-3">
        <section className="rounded-2xl border border-gold-500/35 bg-black/15 p-4">
          <h3 className="mb-3 flex items-center gap-2 font-bold text-cream-100">
            <List className="h-4 w-4 text-gold-400" />
            題目分類
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              ['all', '全部'],
              ['四字成語', '四字成語'],
              ['四字詞', '四字詞'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setCategoryFilter(value)}
                className={`rounded-full px-4 py-2 text-sm ${
                  categoryFilter === value
                    ? 'bg-gold-500 font-bold text-pine-900'
                    : 'border border-gold-500/40 text-gold-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-gold-300">目前列表顯示 {visible.length} 題</p>
        </section>

        <section className="rounded-2xl border border-gold-500/35 bg-black/15 p-4">
          <h3 className="mb-3 flex items-center gap-2 font-bold text-cream-100">
            <Timer className="h-4 w-4 text-gold-400" />
            每題時限
          </h3>
          <div className="flex flex-wrap gap-2">
            {TIMER_PRESETS.map((seconds) => (
              <button
                key={seconds}
                type="button"
                onClick={() => {
                  setNoTimer(false);
                  setCustomTimer('');
                  setTimerPreset(seconds);
                }}
                className={`rounded-full px-3 py-1.5 text-sm ${
                  !noTimer && !customActive && timerPreset === seconds
                    ? 'bg-gold-500 font-bold text-pine-900'
                    : 'border border-gold-500/40 text-gold-200'
                }`}
              >
                {seconds}s
              </button>
            ))}
            <button
              type="button"
              data-testid="no-timer"
              onClick={() => setNoTimer(true)}
              className={`rounded-full px-3 py-1.5 text-sm ${
                noTimer ? 'bg-gold-500 font-bold text-pine-900' : 'border border-gold-500/40 text-gold-200'
              }`}
            >
              不計時
            </button>
          </div>
          <label className="mt-3 block text-sm text-gold-200">
            自訂秒數
            <input
              type="number"
              min="1"
              max="999"
              data-testid="custom-timer"
              value={customTimer}
              onChange={(event) => {
                setCustomTimer(event.target.value);
                if (event.target.value !== '') setNoTimer(false);
              }}
              placeholder="例如 25"
              className="mt-1 w-full rounded-xl border border-gold-500/40 bg-black/25 px-3 py-2 text-cream-100"
            />
          </label>
          <label className="mt-3 flex items-center gap-2 text-sm text-cream-100">
            <input
              type="checkbox"
              checked={audioAlert}
              onChange={(event) => setAudioAlert(event.target.checked)}
              disabled={noTimer}
            />
            <Volume2 className="h-4 w-4 text-gold-400" />
            倒數到 0 播放提示音
          </label>
          <p className="mt-2 text-xs text-gold-300">目前：{durationLabel}</p>
        </section>

        <section className="rounded-2xl border border-gold-500/35 bg-black/15 p-4">
          <h3 className="mb-3 flex items-center gap-2 font-bold text-cream-100">
            <Trophy className="h-4 w-4 text-gold-400" />
            計分（可選）
          </h3>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              data-testid="scoring-toggle"
              checked={scoringEnabled}
              onChange={(event) => setScoringEnabled(event.target.checked)}
            />
            啟用計分
          </label>
          <ul className="mt-3 space-y-1 text-xs text-gold-200">
            <li>只睇 Emoji 答中：+3</li>
            <li>提示 1（意思）後答中：+2</li>
            <li>提示 2（第一個字）後答中：+1</li>
            <li>主持揭曉或未答中：0</li>
          </ul>
          <p className="mt-3 text-xs text-gold-300">關閉計分亦可純派對搶答，唔使記分。</p>
        </section>
      </div>

      <section className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-gold-500/35 bg-black/15 p-3">
        <span className="text-sm text-gold-200">快速選擇</span>
        <button type="button" data-testid="preset-10" className={chipClass(false)} onClick={() => applyPreset(10)}>
          10 題
        </button>
        <button type="button" data-testid="preset-20" className={chipClass(false)} onClick={() => applyPreset(20)}>
          20 題
        </button>
        <button type="button" data-testid="preset-all" className={chipClass(false)} onClick={() => applyPreset('all')}>
          全部
        </button>
        <button type="button" data-testid="select-all" className={chipClass(false)} onClick={selectAllVisible}>
          <CheckSquare className="mr-1 inline h-3.5 w-3.5" />
          全選
        </button>
        <button type="button" data-testid="clear-all" className={chipClass(false)} onClick={clearVisible}>
          <Square className="mr-1 inline h-3.5 w-3.5" />
          清除
        </button>
        <button type="button" data-testid="open-inspector" className={chipClass(false)} onClick={() => setInspectorOpen(true)}>
          查看題庫列表
        </button>
        <span data-testid="selected-count" className="ml-auto rounded-full bg-gold-500 px-3 py-1 text-sm font-black text-pine-900">
          已選 {selectedCount} 題
        </span>
      </section>

      <section className="scrollbar-thin mb-5 max-h-[42vh] overflow-auto rounded-2xl border border-gold-500/25 p-3">
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => {
            const checked = selectedSet.has(item.id);
            const number = item.id.replace('q', '');
            return (
              <label
                key={item.id}
                aria-label={`第 ${number} 題，${item.category}`}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 ${
                  checked ? 'border-gold-500 bg-gold-500/15' : 'border-white/10 bg-black/10'
                }`}
              >
                <input
                  type="checkbox"
                  data-testid={`question-${item.id}`}
                  checked={checked}
                  onChange={() => toggleOne(item.id)}
                />
                <span className="w-7 tabular-nums text-sm text-gold-300">{number}</span>
                <span className="text-xl leading-none" aria-hidden="true">
                  {item.emoji}
                </span>
                <span className="ml-auto hidden text-[10px] text-gold-300 sm:inline">{item.category}</span>
              </label>
            );
          })}
        </div>
      </section>

      <div className="sticky bottom-0 z-20 -mx-1 mt-2 flex flex-col items-center gap-2 border-t border-gold-500/30 bg-pine-800/95 px-2 py-3 backdrop-blur">
        {selectedCount === 0 && (
          <p data-testid="need-selection" className="rounded-xl border border-holly-500/50 bg-holly-700/40 px-4 py-2 text-sm text-cream-100">
            請先選擇最少一題，先可以開始遊戲。
          </p>
        )}
        <button
          type="button"
          data-testid="start-game"
          disabled={selectedCount === 0}
          onClick={onStart}
          className="rounded-full bg-gold-500 px-10 py-3 text-lg font-black text-pine-900 shadow-glow disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/50 disabled:shadow-none"
        >
          開始遊戲
        </button>
      </div>

      {inspectorOpen && (
        <QuestionListModal
          questions={questions}
          spoilerMask={spoilerMask}
          onToggleSpoiler={() => setSpoilerMask((value) => !value)}
          onClose={() => setInspectorOpen(false)}
        />
      )}
    </div>
  );
}

function chipClass() {
  return 'rounded-full border border-gold-500/40 px-3 py-1.5 text-sm text-gold-200 hover:bg-white/10';
}
