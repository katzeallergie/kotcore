/** 公開可能な架空データのUI。実在の旅程・支出は使わない。 */

export function TabiwariPreview() {
  const rows = [
    ["宿泊 2泊", "¥64,000"],
    ["夕食 1日目", "¥18,400"],
    ["新幹線 往復", "¥32,060"],
    ["タクシー", "¥6,200"],
  ];
  return (
    <div className="pv" data-preview>
      <div className="pv-l pv-back" data-layer="back">
        <p>メンバーごとの負担</p>
        {[78, 64, 52, 41].map((w, i) => (
          <i key={i} style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="pv-l pv-main" data-layer="main">
        <div className="pv-bar">
          <b>旅わり</b>
          <span>支出</span>
        </div>
        <h4>京都旅行</h4>
        <small>11.22 – 11.24 ／ 4人</small>
        <div className="pv-total">
          <span>合計支出</span>
          <strong>¥128,460</strong>
        </div>
        <ul>
          {rows.map(([a, b]) => (
            <li key={a}>
              <span>{a}</span>
              <em>{b}</em>
            </li>
          ))}
        </ul>
      </div>
      <div className="pv-l pv-chip" data-layer="chip">
        <small>1人あたり</small>
        <strong>¥32,115</strong>
      </div>
    </div>
  );
}

export function ItineraryPreview() {
  const rows = [
    ["07:10", "東京 発"],
    ["09:33", "京都 着"],
    ["10:30", "伏見稲荷大社"],
    ["13:00", "昼食 ／ 錦市場"],
  ];
  return (
    <div className="pv pv-it" data-preview>
      <div className="pv-l pv-back" data-layer="back" aria-hidden>
        <svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMax slice">
          <rect width="320" height="220" fill="#1a1a1a" />
          <circle cx="238" cy="62" r="26" fill="#b6fa16" />
          <path d="M0 170 L60 128 L110 160 L170 112 L240 164 L320 124 V220 H0Z" fill="#2c2c2c" />
          <path d="M96 176h88l-14-18h-60zM104 158h72l-12-16h-48zM114 142h52l-10-16h-32zM140 126h0l0-22h0M140 104v-14" fill="#0b0b0b" stroke="#0b0b0b" strokeWidth="3" />
          <rect x="0" y="176" width="320" height="44" fill="#0b0b0b" />
        </svg>
      </div>
      <div className="pv-l pv-main" data-layer="main">
        <div className="pv-bar">
          <b>Itinerary Archive</b>
          <span>Day 1</span>
        </div>
        <h4>晩秋の京都、ゆるやかな3日間</h4>
        <small>11.22 – 11.24</small>
        <ul className="pv-time">
          {rows.map(([a, b]) => (
            <li key={a}>
              <em>{a}</em>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="pv-l pv-chip" data-layer="chip">
        <small>出発まで</small>
        <strong>あと3日</strong>
      </div>
    </div>
  );
}
