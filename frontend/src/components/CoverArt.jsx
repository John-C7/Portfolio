// Generated cover illustrations for featured projects. Pure SVG + currentColor,
// tinted per project via the --h hue custom property on the parent.

function Agent() {
  const nodes = [
    [120, 70], [250, 50], [330, 130], [300, 230], [170, 250], [80, 170],
  ];
  return (
    <>
      <g fill="none" stroke="currentColor" strokeOpacity="0.18">
        <circle cx="200" cy="150" r="60" />
        <circle cx="200" cy="150" r="105" strokeDasharray="4 8" />
        <circle cx="200" cy="150" r="150" strokeOpacity="0.08" />
      </g>
      <g stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2">
        {nodes.map(([x, y], i) => (
          <line key={i} x1="200" y1="150" x2={x} y2={y} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="13" fill="var(--bg-2)" stroke="currentColor" strokeOpacity="0.7" />
          <circle cx={x} cy={y} r="4" fill="currentColor" />
        </g>
      ))}
      <rect x="160" y="118" width="80" height="64" rx="16" fill="currentColor" fillOpacity="0.16" stroke="currentColor" />
      <text x="200" y="157" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="18" fontWeight="600" fill="currentColor">
        MR
      </text>
      <text x="270" y="40" fontFamily="var(--font-mono)" fontSize="10" fill="currentColor" opacity="0.7">snyk</text>
      <text x="350" y="120" fontFamily="var(--font-mono)" fontSize="10" fill="currentColor" opacity="0.7">wiz</text>
      <text x="46" y="196" fontFamily="var(--font-mono)" fontSize="10" fill="currentColor" opacity="0.7">mvn</text>
    </>
  );
}

function Ocr() {
  return (
    <>
      <path
        d="M40 110c18-30 30 30 46 0s22-34 34-4 18 22 30-6 24-10 30 14 18 10 26-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M40 168c14-22 26 20 40-2s20-24 30 0 22 12 32-8 16-6 26 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
      <g fill="currentColor" opacity="0.18">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="210" y={78 + i * 34} width="18" height="18" rx="4" />
        ))}
      </g>
      <path d="M232 87h18M232 121h18M232 155h18M232 189h18" stroke="currentColor" strokeOpacity="0.4" />
      <g fill="currentColor">
        <rect x="262" y="80" width="96" height="12" rx="6" opacity="0.9" />
        <rect x="262" y="114" width="72" height="12" rx="6" opacity="0.7" />
        <rect x="262" y="148" width="88" height="12" rx="6" opacity="0.55" />
        <rect x="262" y="182" width="56" height="12" rx="6" opacity="0.4" />
      </g>
      <text x="40" y="236" fontFamily="var(--font-mono)" fontSize="11" fill="currentColor" opacity="0.75">
        CER 15% → 5%
      </text>
      <text x="262" y="236" fontFamily="var(--font-mono)" fontSize="11" fill="currentColor" opacity="0.75">
        WER 25% → 8%
      </text>
    </>
  );
}

function Forensics() {
  const cells = [];
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 11; c++) {
      const hot = (r * 7 + c * 3) % 9 === 0;
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={36 + c * 30}
          y={40 + r * 30}
          width="22"
          height="22"
          rx="4"
          fill="currentColor"
          opacity={hot ? 0.75 : 0.1}
        />
      );
    }
  return (
    <>
      {cells}
      <circle cx="250" cy="140" r="58" fill="var(--bg-2)" fillOpacity="0.55" stroke="currentColor" strokeWidth="3" />
      <path d="M292 182l46 46" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <text x="250" y="136" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="12" fill="currentColor">
        malfind
      </text>
      <text x="250" y="154" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="currentColor" opacity="0.7">
        0x7ffe…
      </text>
    </>
  );
}

function Hand() {
  // 21 MediaPipe-style hand landmarks.
  const p = [
    [200, 250], [160, 225], [135, 190], [118, 160], [102, 132],
    [170, 150], [162, 105], [158, 78], [155, 52],
    [200, 145], [200, 95], [200, 64], [200, 36],
    [230, 150], [238, 104], [242, 76], [246, 52],
    [258, 165], [276, 130], [288, 108], [298, 86],
  ];
  const bones = [
    [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20],
  ];
  return (
    <>
      <g stroke="currentColor" strokeWidth="2.4" strokeOpacity="0.55" strokeLinecap="round">
        {bones.map(([a, b], i) => (
          <line key={i} x1={p[a][0]} y1={p[a][1]} x2={p[b][0]} y2={p[b][1]} />
        ))}
      </g>
      {p.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 6 : 4.5} fill="currentColor" />
      ))}
      <rect x="300" y="200" width="64" height="40" rx="10" fill="currentColor" fillOpacity="0.15" stroke="currentColor" />
      <text x="332" y="226" textAnchor="middle" fontFamily="var(--font-display)" fontSize="20" fontWeight="700" fill="currentColor">
        B
      </text>
    </>
  );
}

const ART = { agent: Agent, ocr: Ocr, forensics: Forensics, hand: Hand };

export function CoverArt({ glyph }) {
  const Art = ART[glyph] || Agent;
  return (
    <svg className="art" viewBox="0 0 400 290" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <Art />
    </svg>
  );
}
