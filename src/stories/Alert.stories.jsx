import React, { useState } from "react";
import { Alert } from "../components/Alert/Alert.jsx";
import { Button } from "../components/Button/Button.jsx";

const col = { display: "flex", flexDirection: "column", gap: "16px", maxWidth: 560 };

export default {
  title: "Components/Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "ページ内に残るお知らせです。一時的な通知はToastを使います。" } },
  },
};

export const Variants = {
  render: () => (
    <div style={col}>
      <Alert variant="info" title="お知らせ">新しい記事が公開されました。</Alert>
      <Alert variant="success" title="保存しました">変更が反映されています。</Alert>
      <Alert variant="warning" title="確認してください">未保存の変更があります。</Alert>
      <Alert variant="danger" title="保存できませんでした">通信状態を確認して、もう一度試してください。</Alert>
    </div>
  ),
};
export const Dismissible = {
  render: function DismissibleStory() {
    const [visible, setVisible] = useState(true);
    return visible ? (
      <div style={{ maxWidth: 560 }}>
        <Alert variant="info" title="ヒント" onClose={() => setVisible(false)}>
          ツールバーからテーマを切り替えられます。
        </Alert>
      </div>
    ) : (
      <Button variant="outline" onClick={() => setVisible(true)}>もう一度表示</Button>
    );
  },
};
