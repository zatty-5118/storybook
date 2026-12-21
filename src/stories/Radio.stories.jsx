import React from "react";
import { Radio } from "../components/Radio/Radio.jsx";

const col = { display: "flex", flexDirection: "column", gap: "14px" };

export default {
  title: "Components/Inputs/Radio",
  component: Radio,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "1つだけ選ぶ選択肢です。同じnameを付けてグループにします。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-301)" } },
  },
};

export const Group = {
  render: () => (
    <fieldset style={{ border: "none", margin: 0, padding: 0 }}>
      <legend style={{ fontWeight: 700, marginBottom: 12 }}>表示テーマ</legend>
      <div style={col}>
        <Radio name="theme" value="portfolio" label="portfolio" description="青を軸にしたテーマ" defaultChecked />
        <Radio name="theme" value="blog" label="blog" description="セージを軸にしたテーマ" />
        <Radio name="theme" value="other" label="その他（準備中）" disabled />
      </div>
    </fieldset>
  ),
};
