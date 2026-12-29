export default function Home() {
  return (
    <main className="chart-page">
      <h1 className="visually-hidden">
        THOTHESIS: crypto market intelligence, visualized
      </h1>
      <figure aria-labelledby="chart-title">
        <div className="chart-head">
          <h2 id="chart-title">Bitcoin daily price (sample)</h2>
          <p>
            Each candle is one day. Green and hollow: the price rose. Red and
            filled: it fell. The thin lines reach the day&apos;s high and low.
          </p>
        </div>
        <svg viewBox="0 0 640 170" preserveAspectRatio="none" role="img" aria-label="Decorative drawing of a candlestick chart" fill="none" stroke="currentColor" strokeWidth="2">
          <path className="guides" d="M0 34H640M0 68H640M0 102H640M0 136H640" />
          <g className="rising" stroke="currentColor">
            <path d="M26 96V104M26 120V126" /><rect x="15" y="104" width="22" height="16" />
          </g>
          <g className="falling" stroke="currentColor">
            <path d="M71 94V104M71 112V117" /><rect x="60" y="104" width="22" height="8" fill="currentColor" />
          </g>
          <g className="rising" stroke="currentColor">
            <path d="M116 83V88M116 112V121" /><rect x="105" y="88" width="22" height="24" />
          </g>
          <g className="falling" stroke="currentColor">
            <path d="M161 81V88M161 96V104" /><rect x="150" y="88" width="22" height="8" fill="currentColor" />
          </g>
          <g className="rising" stroke="currentColor">
            <path d="M206 61V70M206 96V100" /><rect x="195" y="70" width="22" height="26" />
          </g>
          <g className="falling" stroke="currentColor">
            <path d="M251 58V70M251 82V88" /><rect x="240" y="70" width="22" height="12" fill="currentColor" />
          </g>
          <g className="rising" stroke="currentColor">
            <path d="M296 73V78M296 82V92" /><rect x="285" y="78" width="22" height="4" />
          </g>
          <g className="rising" stroke="currentColor">
            <path d="M341 48V54M341 78V85" /><rect x="330" y="54" width="22" height="24" />
          </g>
          <g className="falling" stroke="currentColor">
            <path d="M386 46V54M386 66V75" /><rect x="375" y="54" width="22" height="12" fill="currentColor" />
          </g>
          <g className="rising" stroke="currentColor">
            <path d="M431 50V60M431 66V71" /><rect x="420" y="60" width="22" height="6" />
          </g>
          <g className="rising" stroke="currentColor">
            <path d="M476 31V38M476 60V66" /><rect x="465" y="38" width="22" height="22" />
          </g>
          <g className="falling" stroke="currentColor">
            <path d="M521 29V38M521 50V58" /><rect x="510" y="38" width="22" height="12" fill="currentColor" />
          </g>
          <g className="rising" stroke="currentColor">
            <path d="M566 38V44M566 50V60" /><rect x="555" y="44" width="22" height="6" />
          </g>
          <g className="rising" stroke="currentColor">
            <path d="M611 20V28M611 44V49" /><rect x="600" y="28" width="22" height="16" />
            <path strokeWidth="1" strokeDasharray="3 4" d="M0 28H596" />
          </g>
        </svg>
        <figcaption>Illustration only, not market data.</figcaption>
      </figure>
    </main>
  );
}
