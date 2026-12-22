import React, { useState } from "react";
import { BottomMenu } from "../patterns/BottomMenu/BottomMenu.jsx";

export default {
  title: "Patterns/Portfolio/BottomMenu",
  component: BottomMenu,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "portfolioの下部中央メニューです。半透明＋blur 2pxのピルで、選択ピルが滑って移動します。hrefでリンク、なければボタンになります。",
      },
    },
  },
};


const items = [
  { id: "top", label: "TOP" },
  { id: "works", label: "WORKS" },
  { id: "profile", label: "PROFILE" },
  { id: "skills", label: "SKILLS" },
  { id: "news", label: "NEWS" },
];

function PrimaryStory() {
    const [current, setCurrent] = useState("works");
    return (
      <div style={{ minHeight: 160 }}>
        <p>選択中: {current}</p>
        <BottomMenu items={items} currentId={current} onSelect={setCurrent} />
      </div>
    );
}


export const Primary = { render: () => <PrimaryStory /> };
