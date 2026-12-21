import React, { useState } from "react";
import { Button } from "../components/Button/Button.jsx";
import { WorkModal } from "../patterns/WorkModal/WorkModal.jsx";

export default {
  title: "Patterns/Portfolio/WorkModal",
  component: WorkModal,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "作品詳細モーダルです。土台はDialogを使います。" } } },
};

export const Default = {
  render: function DefaultStory() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>作品詳細を開く</Button>
        <WorkModal
          open={open}
          onClose={() => setOpen(false)}
          category="ゲーム"
          title="原神 カードデュエル"
          description="キャラ3枚とアクション20枚でデッキを組み、CPUと対戦できる七聖召喚風カードゲームです。"
          tags={["Next.js", "React", "SCSS"]}
          links={[
            { label: "サイトを見る", href: "https://genshin-card-duel.pages.dev/", primary: true },
            { label: "ポートフォリオへ", href: "https://zatty-5118.github.io/portfolio/" },
          ]}
        />
      </>
    );
  },
};
