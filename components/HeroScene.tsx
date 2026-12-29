/**
 * Home hero illustration for the gradient theme: a reader in bed with a lesson on a
 * phone, a friend reading on the moon. Flat shapes only, no JS, drawn for AI in Bed.
 */
export function HeroScene() {
  return (
    <div className="hero-art">
      <svg viewBox="0 0 600 440" className="flat-hero" aria-hidden focusable="false">
        {/* soft shapes */}
        <mask id="cres"><rect width="600" height="440" fill="#fff"/><circle cx="524" cy="56" r="42" fill="#000"/></mask>
        <circle cx="500" cy="70" r="46" fill="#fff6d8" mask="url(#cres)"/>
        <g fill="#fff" opacity=".85">
          <circle cx="420" cy="40" r="3"/><circle cx="572" cy="150" r="2.4"/><circle cx="80" cy="60" r="2.6"/>
          <circle cx="300" cy="22" r="2"/><circle cx="40" cy="190" r="2"/>
          <path d="M360 90l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
          <path d="M120 120l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>
        </g>
        <circle cx="70" cy="300" r="26" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="3"/>
        <rect x="540" y="250" width="34" height="34" rx="8" fill="#ffd166" transform="rotate(18 557 267)"/>
        {/* phone / lesson panel */}
        <g transform="translate(250 70)">
          <rect x="0" y="0" width="230" height="300" rx="26" fill="#1b2559"/>
          <rect x="10" y="12" width="210" height="276" rx="18" fill="#fff"/>
          <rect x="26" y="28" width="60" height="8" rx="4" fill="#d6dcf5"/>
          <circle cx="200" cy="32" r="6" fill="#ff7a59"/>
          <rect x="26" y="50" width="178" height="110" rx="12" fill="#ff5f7e"/>
          <g stroke="#fff" strokeWidth="3" fill="#fff">
            <line x1="66" y1="80" x2="114" y2="70"/><line x1="66" y1="80" x2="114" y2="105"/>
            <line x1="66" y1="130" x2="114" y2="105"/><line x1="66" y1="130" x2="114" y2="140"/>
            <line x1="114" y1="70" x2="164" y2="105"/><line x1="114" y1="105" x2="164" y2="105"/><line x1="114" y1="140" x2="164" y2="105"/>
            <circle cx="66" cy="80" r="8"/><circle cx="66" cy="130" r="8"/>
            <circle cx="114" cy="70" r="7"/><circle cx="114" cy="105" r="7"/><circle cx="114" cy="140" r="7"/>
            <circle cx="164" cy="105" r="10" fill="#ffd166" stroke="#ffd166"/>
          </g>
          <rect x="26" y="174" width="140" height="9" rx="4.5" fill="#1b2559"/>
          <rect x="26" y="192" width="170" height="7" rx="3.5" fill="#c9d0ea"/>
          <rect x="26" y="206" width="120" height="7" rx="3.5" fill="#c9d0ea"/>
          <rect x="26" y="228" width="84" height="40" rx="10" fill="#7b4cf0"/>
          <rect x="120" y="228" width="84" height="40" rx="10" fill="#2d5bea"/>
          <path d="M58 248l8 8 14-16" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <text x="162" y="254" textAnchor="middle" fontWeight="800" fontSize="15" fill="#fff">?</text>
        </g>
        {/* chat bubble */}
        <g transform="translate(160 60)">
          <rect width="96" height="58" rx="16" fill="#fff"/>
          <path d="M24 56l-4 18 20-18z" fill="#fff"/>
          <rect x="16" y="16" width="62" height="7" rx="3.5" fill="#7b4cf0"/>
          <rect x="16" y="31" width="44" height="7" rx="3.5" fill="#ffb199"/>
        </g>
        {/* person sitting on the moon reading */}
        <g transform="translate(470 18)">
          <path d="M18 70c0-20 12-36 30-40-6 16 0 34 18 40 12 4 22 0 28-8-4 22-22 36-44 34-18-2-32-12-32-26z" fill="#ffd166"/>
          <path d="M44 66 L40 96" stroke="#2b2f77" strokeWidth="7" strokeLinecap="round"/>
          <path d="M52 64 L56 94" stroke="#2b2f77" strokeWidth="7" strokeLinecap="round"/>
          <rect x="34" y="30" width="28" height="38" rx="12" fill="#ff7a59"/>
          <circle cx="48" cy="18" r="11" fill="#8d5a3b"/>
          <path d="M37 16c0-10 8-15 15-13 7 2 10 8 8 14-4-5-14-6-23-1z" fill="#1b1d3a"/>
          <rect x="52" y="40" width="20" height="14" rx="3" fill="#fff" transform="rotate(-18 62 47)"/>
          <path d="M40 42 L60 48" stroke="#8d5a3b" strokeWidth="6" strokeLinecap="round"/>
        </g>
        {/* person lying on a pillow with a phone */}
        <g transform="translate(40 300)">
          <rect x="0" y="66" width="330" height="40" rx="20" fill="#2d3a8c"/>
          <ellipse cx="44" cy="62" rx="46" ry="22" fill="#fff"/>
          <path d="M70 48 C150 30 250 34 330 56 L330 92 L70 92 Z" fill="#ff7a59"/>
          <path d="M70 48 C150 30 250 34 330 56" stroke="#ffb199" strokeWidth="6" fill="none"/>
          <g stroke="#ffb199" strokeWidth="3" opacity=".7"><line x1="140" y1="60" x2="160" y2="88"/><line x1="200" y1="56" x2="220" y2="88"/><line x1="260" y1="58" x2="280" y2="88"/></g>
          <circle cx="52" cy="36" r="17" fill="#f2b48c"/>
          <path d="M34 34c-2-14 10-24 24-20 10 3 14 10 13 16-8-6-24-6-37 4z" fill="#4a2a1d"/>
          <path d="M72 40 L96 16" stroke="#f2b48c" strokeWidth="8" strokeLinecap="round"/>
          <rect x="92" y="-6" width="20" height="32" rx="5" fill="#1b2559" transform="rotate(20 102 10)"/>
          <rect x="96" y="-2" width="13" height="23" rx="3" fill="#9fe3ff" transform="rotate(20 102 10)"/>
        </g>
        {/* plant */}
        <g transform="translate(520 330)">
          <path d="M18 0c-14 8-18 26-6 40M22 4c14 6 20 22 10 36M20 0v44" stroke="#3ccf91" strokeWidth="7" fill="none" strokeLinecap="round"/>
          <path d="M0 44h42l-6 30H6z" fill="#ffd166"/>
        </g>
      </svg>
    </div>
  );
}
