import React, { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Switch } from "../components/Switch/Switch.jsx";

const col = { display: "flex", flexDirection: "column", gap: "16px" };

export default {
  title: "Components/Inputs/Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "即時に反映されるON/OFF設定に使います。送信して確定するものはCheckboxです。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-317)" } },
  },
};

export const Default = {
  render: function DefaultStory() {
    const [checked, setChecked] = useState(false);
    return <Switch label="ダークモード" checked={checked} onChange={setChecked} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sw = canvas.getByRole("switch", { name: "ダークモード" });
    await userEvent.click(sw);
    await expect(sw).toHaveAttribute("aria-checked", "true");
  },
};
export const States = {
  render: () => (
    <div style={col}>
      <Switch label="通知を受け取る" description="新しい記事が公開されたら知らせます。" checked onChange={() => {}} />
      <Switch label="無効" disabled checked={false} onChange={() => {}} />
    </div>
  ),
};
