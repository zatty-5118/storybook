import React, { useState } from "react";
import { Button } from "../components/Button/Button.jsx";
import { Dialog } from "../components/Dialog/Dialog.jsx";

export default {
  title: "Components/Overlay/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "ネイティブのdialog要素を使います。フォーカスの閉じ込め、Esc、背景はブラウザ任せです。open と onClose で制御します。",
      },
    },
  },
};

export const Default = {
  render: function DefaultStory() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>ダイアログを開く</Button>
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          title="変更を保存しますか？"
          description="保存すると公開ページにも反映されます。"
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>キャンセル</Button>
              <Button onClick={() => setOpen(false)}>保存する</Button>
            </>
          }
        >
          本文が入ります。背景クリックやEscでも閉じられます。
        </Dialog>
      </>
    );
  },
};
export const Danger = {
  render: function DangerStory() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>削除する</Button>
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          size="sm"
          title="本当に削除しますか？"
          description="この操作は取り消せません。"
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>やめる</Button>
              <Button variant="danger" onClick={() => setOpen(false)}>削除する</Button>
            </>
          }
        />
      </>
    );
  },
};
