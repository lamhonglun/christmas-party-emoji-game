export default function GoldFrame({ children, footerLeft, footerRight }) {
  return (
    <div className="festive-bg min-h-screen p-3 sm:p-5">
      <div className="gold-frame relative mx-auto min-h-[calc(100vh-1.5rem)] max-w-[1600px] rounded-[28px] border-2 border-gold-500 p-[7px] sm:min-h-[calc(100vh-2.5rem)]">
        <span className="pointer-events-none absolute -left-1 -top-1 z-20 h-7 w-7 border-l-[3px] border-t-[3px] border-gold-400" />
        <span className="pointer-events-none absolute -right-1 -top-1 z-20 h-7 w-7 border-r-[3px] border-t-[3px] border-gold-400" />
        <span className="pointer-events-none absolute -bottom-1 -left-1 z-20 h-7 w-7 border-b-[3px] border-l-[3px] border-gold-400" />
        <span className="pointer-events-none absolute -bottom-1 -right-1 z-20 h-7 w-7 border-b-[3px] border-r-[3px] border-gold-400" />
        <span className="pointer-events-none absolute left-3 top-3 text-lg leading-none text-gold-400">✦</span>
        <span className="pointer-events-none absolute right-3 top-3 text-lg leading-none text-gold-400">✦</span>

        <div className="relative flex min-h-[calc(100vh-2.4rem)] flex-col rounded-[20px] border border-gold-500/70 px-4 py-4 sm:min-h-[calc(100vh-3.4rem)] sm:px-8 sm:py-6">
          <div className="flex-1">{children}</div>
          <div className="mt-4 flex items-center gap-3 pt-3">
            <div className="dotted-rule h-[3px] flex-1 opacity-80" />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-gold-300 sm:text-sm">
            <p>{footerLeft ?? '🎄 Christmas Interactive Big-Screen Game'}</p>
            <p>{footerRight ?? '題目來源：中級四字成語及四字詞'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
