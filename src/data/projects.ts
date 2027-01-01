export type Project = {
  id: "tabiwari" | "itinerary" | "rpc";
  title: string;
  subtitle: string;
  url: string;
  host: string;
  theme: "dark" | "lime" | "paper";
  tagline: string;
  description: string;
  /** 誰のためのものか。カード上部のバッジに出す。 */
  audience: string;
  audienceNote: string;
};

/** タイトル・URL・テーマ・説明はここだけで管理する。 */
export const projects: Project[] = [
  {
    id: "tabiwari",
    title: "旅わり",
    subtitle: "Tabiwari",
    url: "https://tabiwari.kotcore.dev/",
    host: "tabiwari.kotcore.dev",
    theme: "dark",
    tagline: "海外旅行の支払いを、円でひと目に。",
    description: "現金の両替払いも、クレジットカードも。現地通貨のまま記録して、レートごとに日本円へ換算。割り勘の精算までまとめて。",
    audience: "自分用",
    audienceNote: "いまは自分が使うために作っています。ほかの人が使える形にするかは、これから考えます。",
  },
  {
    id: "itinerary",
    title: "Itinerary Archive",
    subtitle: "旅程としおり",
    url: "https://itinerary.kotcore.dev/",
    host: "itinerary.kotcore.dev",
    theme: "lime",
    tagline: "旅のしおりを、いつでも手元に。",
    description: "出発から帰宅までの予定を、スマホで開きやすい一冊のしおりに。",
    audience: "個人用",
    audienceNote: "自分の旅程をまとめた、完全に個人のしおりです。ほかの人が使うものではありません。",
  },
  {
    id: "rpc",
    title: "RPC",
    subtitle: "ピックルボール",
    url: "https://rpc.kotcore.dev/",
    host: "rpc.kotcore.dev",
    theme: "paper",
    tagline: "試合をコートで回して、記録に残す。",
    description: "次の組み合わせを決めて、勝敗と点数を記録。撮った動画は試合に紐付けて、場面ごとにメモできます。電波が切れても操作は止まりません。",
    audience: "友人向け",
    audienceNote: "友人10〜20人で使う、招待制のアプリです。Google でログインした招待済みの人だけが入れます。",
  },
];
