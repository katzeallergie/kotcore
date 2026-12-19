export type Project = {
  id: "tabiwari" | "itinerary";
  title: string;
  subtitle: string;
  url: string;
  host: string;
  theme: "dark" | "lime";
  tagline: string;
  description: string;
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
  },
];
