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
    tagline: "旅行の立て替えを、かんたんに精算。",
    description: "誰がいくら払ったかを記録して、最後に最小の送金回数でまとめて割り勘。",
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
