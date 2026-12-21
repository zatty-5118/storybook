import React from "react";
import { expect, userEvent, within } from "storybook/test";
import { Button } from "../components/Button/Button.jsx";
import { ToastProvider } from "../components/Toast/Toast.jsx";
import { useToast } from "../components/Toast/ToastContext.js";

function Demo() {
  const toast = useToast();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <Button onClick={() => toast.push({ title: "保存しました", description: "変更が反映されています。", variant: "success" })}>
        成功
      </Button>
      <Button variant="outline" onClick={() => toast.push({ title: "お知らせ", description: "新しい記事が公開されました。" })}>
        お知らせ
      </Button>
      <Button variant="danger" onClick={() => toast.push({ title: "保存できませんでした", variant: "danger" })}>
        エラー
      </Button>
    </div>
  );
}

export default {
  title: "Components/Feedback/Toast",
  component: ToastProvider,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "一時的な通知です。ToastProviderで包み、useToast().push()で表示します。5秒で自動的に消えます。",
      },
    },
  },
};

export const Default = {
  render: () => (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "成功" }));
    await expect(await canvas.findByText("保存しました")).toBeVisible();
  },
};
