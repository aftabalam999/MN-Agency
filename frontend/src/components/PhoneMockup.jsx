// Drawn phone screens for the Home page (no photos needed).
// variant: 'discover' | 'live' | 'party' | 'pk'

const Host = ({ hue = 320, className = 'w-3/4' }) => (
  <svg viewBox="0 0 120 140" className={`block mx-auto ${className}`} aria-hidden="true">
    <defs>
      <linearGradient id={`hair${hue}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={`hsl(${hue} 70% 32%)`} />
        <stop offset="1" stopColor={`hsl(${hue} 80% 18%)`} />
      </linearGradient>
    </defs>
    <path d="M20 140c2-30 18-44 40-44s38 14 40 44z" fill={`hsl(${hue} 75% 58%)`} />
    <path d="M30 62c0-26 12-40 30-40s30 14 30 40c0 22-6 40-8 48H38c-2-8-8-26-8-48z" fill={`url(#hair${hue})`} />
    <path d="M52 86h16v14H52z" fill="#f2c3a3" />
    <ellipse cx="60" cy="60" rx="20" ry="24" fill="#f2c3a3" />
    <path d="M40 54c4-16 36-18 40 0-6-8-32-8-40 0z" fill={`url(#hair${hue})`} />
    <circle cx="52" cy="60" r="2.4" fill="#2a1f35" />
    <circle cx="68" cy="60" r="2.4" fill="#2a1f35" />
    <path d="M54 71q6 5 12 0" stroke="#c2185b" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </svg>
);

const Heart = ({ color, className }) => (
  <svg className={`absolute w-5 h-5 motion-safe:animate-[mnHeart_2.6s_linear_infinite] ${className}`} viewBox="0 0 24 24" aria-hidden="true">
    <path fill={color} d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" />
  </svg>
);

const TopBar = ({ title }) => (
  <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-3 pt-9">
    <span className="flex items-center gap-1.5 rounded-full bg-black/40 py-0.5 pl-1 pr-2.5">
      <b className="inline-block h-5 w-5 rounded-full bg-gradient-to-br from-mnpink to-mnorange" />
      {title}
    </span>
    <span className="rounded-md bg-mnpink px-2 py-0.5 font-bold motion-safe:animate-pulse">LIVE</span>
  </div>
);

const Chat = ({ lines }) => (
  <div className="absolute bottom-14 left-2.5 grid max-w-[72%] gap-1">
    {lines.map(([who, text], i) => (
      <span key={i} className="rounded-lg bg-black/45 px-2 py-1 leading-snug">
        <b>{who}</b> {text}
      </span>
    ))}
  </div>
);

const InputBar = () => (
  <div className="absolute inset-x-2.5 bottom-3 flex items-center gap-2">
    <span className="flex-1 rounded-full bg-black/45 px-3 py-1.5 text-white/80">Say hi…</span>
    <b className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-mnpink to-mnorange">
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#fff" d="M4 10h16v3H4zM5 13h14v8H5z" />
        <path fill="#ff2d87" d="M11 10h2v11h-2z" />
      </svg>
    </b>
  </div>
);

const screens = {
  discover: () => (
    <>
      <div className="absolute inset-0 bg-white" />
      <div className="absolute inset-x-0 top-0 z-10 px-3 pt-9 text-[#2c2541]">
        <div className="flex items-center gap-2.5 text-[11px] font-semibold text-[#8a829b]">
          <span>Follow</span><span className="text-[13px] font-extrabold text-[#2c2541]">Live</span><span>PK</span><span>New</span>
        </div>
        <div className="mt-2 flex h-14 items-center justify-center rounded-xl bg-gradient-to-r from-[#7b2cf5] to-[#ff4fa3] text-sm font-black text-white">Welcome to MN</div>
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10px] font-bold text-white">
          <span className="rounded-lg bg-gradient-to-r from-[#ffb347] to-[#ffcc33] px-2 py-1.5">Ranking</span>
          <span className="rounded-lg bg-gradient-to-r from-[#ff7eb3] to-[#ff758c] px-2 py-1.5">Activity</span>
        </div>
      </div>
      <div className="absolute inset-x-3 top-[150px] grid grid-cols-2 gap-1.5">
        {[300, 20, 200, 330, 260, 40].map((h, i) => (
          <div key={i} className="relative flex aspect-[4/5] items-end overflow-hidden rounded-lg" style={{ background: `linear-gradient(160deg, hsl(${h} 75% 72%), hsl(${h} 70% 45%))` }}>
            <Host hue={h} className="w-full" />
            <span className="absolute bottom-1 left-1 rounded bg-black/40 px-1 text-[9px]">Host {i + 1}</span>
          </div>
        ))}
      </div>
    </>
  ),
  live: () => (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-[#ff6fb0] via-[#7b1fa2] to-[#2a0d36]" />
      <TopBar title="Sana · 2.4k" />
      <div className="absolute inset-x-0 top-16"><Host hue={320} className="w-[78%]" /></div>
      <Chat lines={[['Riya:', 'Your voice is so good!'], ['Imran', 'sent a rose'], ['Zara:', 'Hello from Dubai']]} />
      <Heart color="#ff4d8d" className="right-3 bottom-20" />
      <Heart color="#ffb703" className="right-6 bottom-20 [animation-delay:.9s]" />
      <Heart color="#ff2d87" className="right-2 bottom-20 [animation-delay:1.7s]" />
      <InputBar />
    </>
  ),
  party: () => (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-mnorange via-[#c2185b] to-[#3b0d4a]" />
      <TopBar title="Party room · 18" />
      <div className="absolute inset-x-2.5 top-20 grid grid-cols-3 gap-x-1.5 gap-y-2.5">
        {[20, 200, 300, 160, 340, 40, 260, 100, 0].map((h, i) => (
          <div key={i} className="text-center">
            <div
              className={`flex aspect-square items-end overflow-hidden rounded-full border-2 ${i % 3 ? 'border-white/50' : 'border-yellow-300'}`}
              style={{ background: `hsl(${h} 70% 55%)` }}
            >
              <Host hue={h} className="w-full" />
            </div>
            <span className="text-[10px]">Seat {i + 1}</span>
          </div>
        ))}
      </div>
      <Chat lines={[['Host:', 'Next song request?'], ['Aman', 'joined the room']]} />
      <InputBar />
    </>
  ),
  pk: () => (
    <>
      <div className="absolute inset-0 bg-[#1a0820]" />
      <TopBar title="PK battle" />
      <div className="absolute inset-x-0 top-[68px] grid h-[52%] grid-cols-2">
        <div className="flex items-end bg-gradient-to-b from-mnpink to-[#7b1fa2]"><Host hue={330} className="w-full" /></div>
        <div className="flex items-end bg-gradient-to-b from-[#2f9bff] to-[#1b3a8a]"><Host hue={220} className="w-full" /></div>
      </div>
      <div className="absolute inset-x-0 top-[calc(68px+52%)] flex h-[22px] text-[11px] font-bold">
        <span className="w-[62%] bg-mnpink px-2 py-0.5">12,480</span>
        <span className="flex-1 bg-[#2f9bff] px-2 py-0.5 text-right">7,650</span>
      </div>
      <div className="absolute left-1/2 top-[calc(68px+26%)] grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-gradient-to-br from-mnorange to-mnpink text-sm font-extrabold">
        VS
      </div>
      <Chat lines={[['Team pink', 'is ahead!'], ['', '02:41 left']]} />
      <InputBar />
    </>
  ),
};

const PhoneMockup = ({ variant = 'live', image, alt = '', className = '' }) => {
  const Screen = screens[variant] || screens.live;
  return (
    <div className={`relative aspect-[9/18.5] rounded-[38px] bg-[#111] p-2.5 shadow-[0_40px_70px_-30px_rgba(59,13,74,0.6)] ring-2 ring-[#333] ${className}`}>
      <div className="absolute left-1/2 top-4 z-20 h-5 w-[34%] -translate-x-1/2 rounded-xl bg-black" />
      <div className="relative h-full overflow-hidden rounded-[30px] text-xs text-white">
        {image ? <img src={image} alt={alt} className="h-full w-full object-cover" /> : <Screen />}
      </div>
    </div>
  );
};

export default PhoneMockup;
