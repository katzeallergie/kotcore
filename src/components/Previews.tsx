/** 公開可能な架空データのUI。実在の旅程・支出は使わない。 */

export function TabiwariPreview() {
  const rows = [
    ["宿泊 3泊", "現金 €320.00", "¥52,800"],
    ["夕食", "カード €48.50", "¥8,109"],
    ["市内交通", "現金 €94.60", "¥15,609"],
    ["美術館", "カード €68.00", "¥11,220"],
  ];
  return (
    <div className="pv" data-preview>
      <div className="pv-l pv-back" data-layer="back">
        <p>適用レート</p>
        <dl>
          <dt>現金で両替</dt>
          <dd>€1 = ¥165.0</dd>
          <dt>カード決済</dt>
          <dd>€1 = ¥167.2</dd>
        </dl>
      </div>
      <div className="pv-l pv-main" data-layer="main">
        <div className="pv-bar">
          <b>旅わり</b>
          <span>支出</span>
        </div>
        <h4>ウィーン旅行</h4>
        <small>4人 ／ ユーロ → 日本円</small>
        <div className="pv-total">
          <span>合計（円換算）</span>
          <strong>¥87,738</strong>
        </div>
        <ul>
          {rows.map(([a, sub, jpy]) => (
            <li key={a}>
              <span>
                {a}
                <small>{sub}</small>
              </span>
              <em>{jpy}</em>
            </li>
          ))}
        </ul>
      </div>
      <div className="pv-l pv-chip" data-layer="chip">
        <small>1人あたり</small>
        <strong>¥21,935</strong>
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

export function RpcPreview() {
  return (
    <div className="pv pv-rpc" data-preview>
      <div className="pv-l pv-back" data-layer="back" aria-hidden>
        <p>今日の勝率</p>
        <dl>
          <dt>1位</dt>
          <dd>ハル 72%</dd>
          <dt>2位</dt>
          <dd>ミナ 64%</dd>
        </dl>
      </div>
      <div className="pv-l pv-main" data-layer="main">
        <div className="pv-bar">
          <b>RPC</b>
          <span>開催</span>
        </div>
        <h4>日曜の練習会</h4>
        <small>参加 4人 ／ 7点先取 ／ おまかせ</small>
        <div className="pv-tabs" aria-hidden>
          <span className="on">1面</span>
          <span>2面</span>
        </div>
        <p className="pv-next">次の試合</p>
        <div className="pv-pairs">
          <b>さくら</b>
          <b>ケン</b>
          <i>vs</i>
          <b className="r">ミナ</b>
          <b className="r">ゴウ</b>
        </div>
        <div className="pv-start">1面で開始</div>
        <div className="pv-ghost">終わった試合の結果を入れる</div>
      </div>
      <div className="pv-l pv-chip" data-layer="chip">
        <small>撮った動画</small>
        <strong>試合に紐付け</strong>
      </div>
    </div>
  );
}
