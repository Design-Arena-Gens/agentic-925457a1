export default function Home() {
  return (
    <main className="page">
      <div className="logo-scene" aria-label="Wig Surgeon luxury logo animation">
        <svg
          className="logo"
          viewBox="0 0 600 600"
          role="img"
          aria-labelledby="wig-surgeon-title wig-surgeon-desc"
        >
          <title id="wig-surgeon-title">Wig Surgeon</title>
          <desc id="wig-surgeon-desc">
            Luxury logo with gold circle, flowing blonde hair, and silver scissors and comb.
          </desc>
          <defs>
            <radialGradient id="bg-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255,221,145,0.35)" />
              <stop offset="70%" stopColor="rgba(255,221,145,0.12)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            <linearGradient id="hair-gradient" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#fce8ba" />
              <stop offset="40%" stopColor="#f7d88d" />
              <stop offset="70%" stopColor="#f1c873" />
              <stop offset="100%" stopColor="#e6b458" />
            </linearGradient>
            <linearGradient id="metal-silver" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#f9fbfc" />
              <stop offset="40%" stopColor="#c7d2d9" />
              <stop offset="60%" stopColor="#eef2f5" />
              <stop offset="100%" stopColor="#a9b7c4" />
            </linearGradient>
          </defs>

          <circle className="halo" cx="300" cy="300" r="210" fill="url(#bg-glow)" />
          <circle className="gold-ring" cx="300" cy="300" r="200" />

          <g className="hair-group">
            <path
              className="hair-strand"
              d="M210 190 C260 160 340 220 360 320 C372 390 330 430 300 456"
            />
            <path
              className="hair-strand"
              d="M250 170 C300 150 360 210 370 310 C378 380 342 420 320 450"
            />
            <path
              className="hair-strand"
              d="M280 180 C330 150 380 210 390 300 C395 360 360 410 330 440"
            />
          </g>

          <g className="comb" transform="translate(180 320) rotate(-12)">
            <rect x="0" y="0" width="170" height="18" rx="9" ry="9" />
            {[...Array(11)].map((_, index) => {
              const spacing = 12;
              return (
                <rect
                  key={`tooth-${index}`}
                  x={14 + index * spacing}
                  y={-18}
                  width="3.5"
                  height="36"
                  rx="1.2"
                  ry="1.2"
                />
              );
            })}
          </g>

          <g className="scissors" transform="translate(330 340) rotate(18)">
            <circle className="scissor-ring" cx="0" cy="0" r="24" />
            <circle className="scissor-ring" cx="80" cy="-10" r="20" />
            <path
              className="scissor-blade"
              d="M6 -4 L140 -46 Q164 -52 176 -30 Q150 -18 96 -2 Z"
            />
            <path
              className="scissor-blade"
              d="M-2 8 L132 34 Q150 46 162 72 Q126 52 64 28 Z"
            />
            <circle className="pivot" cx="54" cy="12" r="8" />
          </g>

          <text className="brand" x="300" y="455">
            Wig Surgeon
          </text>
          <text className="tagline" x="300" y="495">
            LUXURY HAIR ARTISTRY
          </text>
        </svg>
      </div>
    </main>
  );
}
