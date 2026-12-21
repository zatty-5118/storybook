import React from "react";
import { WorkCard } from "../patterns/WorkCard/WorkCard.jsx";

export default {
  title: "Patterns/Portfolio/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "作品カードです。hrefで全体リンク、onClickでボタンになります。" } } },
};

export const Grid = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, maxWidth: 820 }}>
      <WorkCard number="W.01" category="Webアプリ" title="原神管理アプリ" description="育成・編成・DPSを管理するアプリです。" tags={["Next.js", "React"]} href="https://zatty-5118.github.io/portfolio/" />
      <WorkCard number="W.07" category="ゲーム" title="原神 カードデュエル" description="七聖召喚風のカードゲームです。" tags={["Next.js", "SCSS"]} href="https://genshin-card-duel.pages.dev/" />
    </div>
  ),
};
