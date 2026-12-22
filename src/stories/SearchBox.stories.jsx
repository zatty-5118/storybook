import React, { useState } from "react";
import { SearchBox } from "../patterns/SearchBox/SearchBox.jsx";

export default {
  title: "Patterns/Blog/SearchBox",
  component: SearchBox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "blog記事一覧のキーワード検索です。ピル型フィールドにクリアボタン付きで、入力は16px（iPhoneの自動ズーム回避）です。",
      },
    },
  },
};


function PrimaryStory() {
    const [value, setValue] = useState("");
    return (
      <div style={{ maxWidth: 420 }}>
        <SearchBox value={value} onChange={setValue} />
        <p>入力中: {value || "（なし）"}</p>
      </div>
    );
}


export const Primary = { render: () => <PrimaryStory /> };
