# 🎄 Christmas Party: Emoji 四字成語大挑戰

An interactive, responsive Christmas party web game for large screens, projectors, and shared video conferences. Players deduce Traditional Chinese four-character idioms (四字成語) and four-character phrases (四字詞) from Emoji clues under progressive hint reveals.

Built for John Lam’s Buddhist-hall Christmas gathering. This repository is a static client app with no backend.

**Play:** https://lamhonglun.github.io/christmas-party-emoji-game/

## Question bank

`src/data/questions.json` contains the full **100-item** library from **中級四字成語及四字詞**:

- 編號 1–50：四字成語
- 編號 51–100：四字詞

Each item uses this schema:

```json
{
  "id": "q1",
  "category": "四字成語",
  "emoji": "🐉🖌️👀",
  "meaning": "比喻寫文章或說話時，在關鍵處加上精闢的語句，使內容更加生動有力",
  "firstCharHint": "畫 _ _ _",
  "answer": "畫龍點睛"
}
```

Emoji, meanings, and answers are copied from the source text (including item 41 望梅止渴 with emoji `👀🍑🤤`).

## Core features

### Home page = settings page

- Category filter: All / 四字成語 / 四字詞
- Quick presets: 10, 20, All
- Individual checkboxes, Select All, Clear All
- Live selected-count badge
- Home question rows show number, emoji, and category only (Chinese answers stay hidden so the page can be projected while picking questions)
- Per-question timer: 15s / 30s / 45s / 60s, custom seconds, or No Timer
- Optional audio alert when countdown hits zero
- Optional scoring (+3 emoji only, +2 after meaning, +1 after first character, 0 if unsolved or host-revealed)
- Question list inspector: search, category filter, spoiler-mask mode
- Start Game is disabled when zero questions are selected

### Gameplay

1. Show large emoji and start the countdown
2. Players guess orally
3. Hint 1 — meaning
4. Hint 2 — first character with blanks (e.g. `畫 _ _ _`)
5. Reveal the full answer and stop the timer, then next question

Selected questions are shuffled with Fisher–Yates at game start.

### Host controls

- Play / pause / reset timer
- Keyboard: `Space` pause/resume, `1` hint 1, `2` hint 2, `Enter` reveal answer, `←` previous, `→` next question
- Previous-question control sits next to 下一題 (disabled on the first question of the shuffled round)
- End of round: celebration summary, Reshuffle & Play Again (same pool and timer), Back to Settings

The game stage keeps play-order progress (e.g. 第 1 題 / 2) and also shows the original bank number (1–100) in a small corner of the emoji board, without revealing the Chinese answer.

## Screens

- **Settings** — deck selection, timer, inspector, launch
- **Game stage** — play-order progress, original bank number, countdown bar, emoji board, progressive reveal cards
- **Round summary** — completion stats, optional score, replay actions

## Tech stack

- React 18 + Vite (static SPA, no backend)
- Tailwind CSS
- Lucide React
- canvas-confetti

## Local development

```bash
git clone https://github.com/lamhonglun/christmas-party-emoji-game.git
cd christmas-party-emoji-game
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Validate the question bank:

```bash
npm run test:data
```

`vite.config.js` uses `base: './'` so the built app works at the repository subpath on GitHub Pages.

GitHub Actions (`.github/workflows/deploy-pages.yml`) builds `dist/` on every push to `main`. A static copy also lives on the `gh-pages` branch.

Playable URL (after Pages is enabled in the GitHub repo Settings):

https://lamhonglun.github.io/christmas-party-emoji-game/

To finish Pages: **Settings → Pages → Build and deployment → Source → GitHub Actions** (or Deploy from branch `gh-pages` / `/`). Then re-run the **Deploy GitHub Pages** workflow. Creating the Pages site via API is blocked for this integration token (`403 Resource not accessible by integration`).

For opening from a folder with a double-click, use the inlined build `dist/christmas-party-emoji-game.html` (created by `npm run build`).
