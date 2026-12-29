export default function Home() {
  return (
    <main>
      <h1>Understand the market. Discover the connections.</h1>
      <p className="lead">THOTHESIS is building crypto market intelligence through interactive data visualization. The site is on its way.</p>
      <figure>
        <svg viewBox="0 0 640 170" role="img" aria-label="Decorative drawing of a candlestick chart" fill="none" stroke="currentColor" strokeWidth="2">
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
      <div className="columns">
        <section>
          <h2>What this will be</h2>
          <p>A place to explore crypto markets through charts you can interact with, made to help you see what the data shows and how it connects.</p>
        </section>
        <section>
          <h2>What comes first</h2>
          <p>One chart, done clearly: a candlestick view of Bitcoin&apos;s daily price and trading volume, updated weekly, with its source and last update always shown.</p>
        </section>
        <section>
          <h2>The name</h2>
          <p>THOTHESIS joins Thoth, the Egyptian god of writing, measurement and knowledge, with <em>noesis</em>, the Greek word for understanding.</p>
        </section>
      </div>
    </main>
  );
}
