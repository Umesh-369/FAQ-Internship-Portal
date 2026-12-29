// Layered tinted glass with a white rim and a recessed glyph.
export default function ActionArt({ kind }: { kind: 'book' | 'message' | 'clock' }) {
  const colors = {
    book: ['#82e5ff', '#549cff', '#3154ec'],
    message: ['#e0bcff', '#a780ff', '#7132ef'],
    clock: ['#ffdc93', '#ff9961', '#fa5c5c'],
  }[kind];
  const tint = 'url(#' + kind + ')';
  const shine = 'url(#' + kind + '-shine)';
  return (
    <svg className="action-art" viewBox="0 0 72 72" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={kind} x1="0%" y1="0%" x2="80%" y2="100%">
          <stop stopColor={colors[0]} /><stop offset=".52" stopColor={colors[1]} /><stop offset="1" stopColor={colors[2]} />
        </linearGradient>
        <linearGradient id={kind + '-shine'} x1="10%" y1="0%" x2="65%" y2="100%">
          <stop stopColor="white" stopOpacity=".9" /><stop offset=".48" stopColor="white" stopOpacity=".22" />
          <stop offset=".84" stopColor="white" stopOpacity=".05" /><stop offset="1" stopColor="white" stopOpacity=".55" />
        </linearGradient>
      </defs>
      {kind === 'book' && (
        <g transform="rotate(-9 36 36)" strokeLinejoin="round">
          <path d="M5 20Q7 15 13 16Q27 16 36 22Q47 16 61 16Q67 16 67 22V56Q67 61 61 60Q49 58 36 64Q24 58 10 60Q5 60 5 55Z" fill={tint} />
          <path d="M10 16Q10 10 15 10Q26 10 36 17Q46 10 57 10Q62 10 62 15V50Q62 54 57 54Q46 54 36 60Q26 54 15 54Q10 54 10 50Z" fill={tint} stroke="white" />
          <path d="M11 16Q11 10 16 10Q26 10 36 17V60Q26 54 15 54Q11 54 11 50Z" fill={shine} />
          <path d="M36 17Q46 10 57 10Q62 10 62 15V50Q62 54 57 54Q46 54 36 60Z" fill={shine} opacity=".7" stroke="white" />
          <path d="M18 24Q23 24 29 27M18 32Q23 32 29 35M43 27Q49 24 54 24M43 35Q49 32 54 32" stroke="white" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {kind === 'message' && (
        <g strokeLinejoin="round">
          <path d="M31 11Q63 4 66 27Q69 38 61 45L63 55Q63 58 60 57L48 51Q24 53 21 33Q19 19 31 11" fill={tint} stroke="white" />
          <path id="front-bubble" d="M6 38C6 9 57 9 57 38C57 53 42 62 25 59L12 65Q9 66 10 62L13 53Q6 47 6 38Z" fill={tint} fillOpacity=".87" stroke="white" strokeWidth="1.3" />
          <use href="#front-bubble" fill={shine} opacity=".65" />
          <path d="M7 37C8 14 46 10 55 34Q44 28 7 44Z" fill={shine} opacity=".6" />
          {[20, 31.5, 43].map(x => <circle key={x} cx={x} cy="39" r="3.1" fill="white" />)}
        </g>
      )}
      {kind === 'clock' && (
        <g>
          <circle cx="37" cy="37" r="30" fill={tint} />
          <circle cx="35" cy="35" r="29" fill={tint} stroke="white" strokeWidth="1.3" />
          <circle cx="35" cy="35" r="25" fill={shine} stroke="white" strokeOpacity=".5" />
          <path d="M8 36A27 27 0 0 1 61 27Q40 24 8 42Z" fill={shine} opacity=".66" />
          <path d="M35 19V35L46 43" stroke="white" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="35" cy="35" r="3.5" fill="white" />
        </g>
      )}
    </svg>
  );
}
