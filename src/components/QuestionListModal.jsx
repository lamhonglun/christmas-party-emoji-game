import { useMemo, useState } from 'react';
import { Eye, EyeOff, Search, X } from 'lucide-react';

export default function QuestionListModal({ questions, onClose, spoilerMask, onToggleSpoiler }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return questions.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!needle) return true;
      const hay = `${item.id} ${item.answer} ${item.meaning} ${item.emoji} ${item.category}`.toLowerCase();
      return hay.includes(needle);
    });
  }, [questions, query, category]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
      <div className="gold-frame flex max-h-[90vh] w-full max-w-5xl flex-col rounded-3xl border-2 border-gold-500 bg-pine-800 p-2">
        <div className="flex min-h-0 flex-1 flex-col rounded-[1.2rem] border border-gold-500/70 bg-pine-900/40 p-5">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-cream-100">查看題庫列表</h2>
              <p className="text-sm text-gold-300">可搜尋、分類，並用防劇透遮罩避免投影出答案。</p>
            </div>
            <button
              type="button"
              data-testid="close-inspector"
              onClick={onClose}
              className="rounded-full border border-gold-500/50 p-2 text-cream-100 hover:bg-white/10"
              aria-label="關閉題庫"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <label className="relative min-w-[220px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜尋成語、意思或編號…"
                className="w-full rounded-full border border-gold-500/40 bg-black/25 py-2 pl-9 pr-4 text-cream-100 placeholder:text-gold-300/60"
              />
            </label>
            {['all', '四字成語', '四字詞'].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setCategory(value)}
                className={`rounded-full px-3 py-1.5 text-sm ${
                  category === value
                    ? 'bg-gold-500 text-pine-900 font-bold'
                    : 'border border-gold-500/40 text-gold-200'
                }`}
              >
                {value === 'all' ? '全部' : value}
              </button>
            ))}
            <button
              type="button"
              data-testid="spoiler-toggle"
              onClick={onToggleSpoiler}
              className="ml-auto inline-flex items-center gap-2 rounded-full border border-gold-500/50 px-3 py-1.5 text-sm text-cream-100 hover:bg-white/10"
            >
              {spoilerMask ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {spoilerMask ? '防劇透開' : '顯示答案'}
            </button>
          </div>

          <div className="scrollbar-thin min-h-0 flex-1 overflow-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-pine-900 text-gold-300">
                <tr>
                  <th className="px-3 py-2 font-medium">#</th>
                  <th className="px-3 py-2 font-medium">Emoji</th>
                  <th className="px-3 py-2 font-medium">意思</th>
                  <th className="px-3 py-2 font-medium">第一個字</th>
                  <th className="px-3 py-2 font-medium">答案</th>
                  <th className="px-3 py-2 font-medium">分類</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, index) => (
                  <tr key={item.id} className="border-t border-white/5 odd:bg-white/5">
                    <td className="px-3 py-2 tabular-nums text-gold-300">{item.id.replace('q', '')}</td>
                    <td className="px-3 py-2 text-xl">{item.emoji}</td>
                    <td className={`px-3 py-2 ${spoilerMask ? 'spoiler-blur' : ''}`}>{item.meaning}</td>
                    <td className={`px-3 py-2 whitespace-nowrap ${spoilerMask ? 'spoiler-blur' : ''}`}>
                      {item.firstCharHint}
                    </td>
                    <td className={`px-3 py-2 font-bold ${spoilerMask ? 'spoiler-blur' : ''}`}>{item.answer}</td>
                    <td className="px-3 py-2 text-gold-300">{item.category}</td>
                    <td className="hidden">{index}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="p-6 text-center text-gold-300">沒有符合的題目。</p>
            )}
          </div>
          <p className="mt-3 text-right text-xs text-gold-300">顯示 {filtered.length} / {questions.length} 題</p>
        </div>
      </div>
    </div>
  );
}
