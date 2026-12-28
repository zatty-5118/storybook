import { useState } from "react";
import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Text } from "../Text/Text.jsx";
import { Modal } from "./Modal.jsx";
import cssSource from "./Modal.module.css?raw";

const componentDescription = [
  "ページの上に重ねて出す小さな画面です。",
  "",
  "確認や入力など、今の作業を止めて見せたいときに使います。",
  "",
  "真ん中に出る形と、下から滑り上がる形があります。背景やEscキーでも閉じられます。",
].join("\n");

const meta = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: componentDescription,
      },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

const Demo = ({ label, modalProps, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button label={label} onClick={() => setOpen(true)} />
      <Modal open={open} onClose={() => setOpen(false)} {...modalProps}>
        {children}
      </Modal>
    </>
  );
};

export const Default = {
  render: () => (
    <Demo label="モーダルを開く" modalProps={{ title: "お知らせ" }}>
      <p>モーダルの中身です。背景を押すか、閉じるボタンか、Escキーで閉じられます。</p>
    </Demo>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ボタンで開く基本形です。実際に開いて確かめられます。\n中身はchildrenで受けます。\n開いている間は後ろを流せません。",
      },
      source: {
        code: [
          '<Button label="モーダルを開く" onClick={() => setOpen(true)} />',
          '<Modal open={open} onClose={() => setOpen(false)} title="お知らせ">',
          "  <p>モーダルの中身です。背景を押すか、閉じるボタンか、Escキーで閉じられます。</p>",
          "</Modal>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const BottomSheet = {
  render: () => (
    <Demo
      label="ログインを開く"
      modalProps={{ title: "アカウントログイン", variant: "bottom" }}
    >
      <div className="sb-demo-section">
        <Text label="ユーザー名/メールアドレス" placeholder="ユーザー名/メールアドレス" />
        <Text label="パスワード" type="password" placeholder="パスワード" showPasswordToggle />
        <Button label="ログイン" />
      </div>
    </Demo>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "下から滑り上がる形です。上だけ角丸にします。\n右上に閉じるボタンを置きます。\nスマホの入力に向いています。",
      },
      source: {
        code: [
          '<Button label="ログインを開く" onClick={() => setOpen(true)} />',
          '<Modal open={open} onClose={() => setOpen(false)} title="アカウントログイン" variant="bottom">',
          '  <Text label="ユーザー名/メールアドレス" placeholder="ユーザー名/メールアドレス" />',
          '  <Text label="パスワード" type="password" placeholder="パスワード" showPasswordToggle />',
          '  <Button label="ログイン" />',
          "</Modal>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div className="sb-demo-row">
      <Demo label="小さいモーダル" modalProps={{ title: "小さいモーダル", size: "sm" }}>
        <p>短い確認に向いています。</p>
      </Demo>
      <Demo label="大きいモーダル" modalProps={{ title: "大きいモーダル", size: "lg" }}>
        <p>入力項目が多いときに使います。</p>
      </Demo>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "小さい形と大きい形です。\n中身の量で選びます。\nSPでは画面の幅に収まります。",
      },
      source: {
        code: [
          '<Modal open={open} onClose={() => setOpen(false)} title="小さいモーダル" size="sm">',
          "  <p>短い確認に向いています。</p>",
          "</Modal>",
          '<Modal open={open} onClose={() => setOpen(false)} title="大きいモーダル" size="lg">',
          "  <p>入力項目が多いときに使います。</p>",
          "</Modal>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

const ConfirmDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button label="保存の確認を開く" onClick={() => setOpen(true)} />
        <Modal open={open} onClose={() => setOpen(false)} title="変更を保存しますか">
          <div className="sb-demo-section">
            <p>保存すると、前の内容には戻せません。</p>
            <div className="sb-demo-row">
              <Button label="保存する" onClick={() => setOpen(false)} />
              <Button variant="outline" label="キャンセル" onClick={() => setOpen(false)} />
            </div>
          </div>
      </Modal>
    </>
  );
};

export const Confirm = {
  render: () => <ConfirmDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "確認の形です。\n保存とキャンセルはButtonを直接書きます。\n取り消せない操作の前に出します。",
      },
      source: {
        code: [
          '<Modal open={open} onClose={() => setOpen(false)} title="変更を保存しますか">',
          "  <p>保存すると、前の内容には戻せません。</p>",
          '  <Button label="保存する" onClick={() => setOpen(false)} />',
          '  <Button variant="outline" label="キャンセル" onClick={() => setOpen(false)} />',
          "</Modal>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Scrollable = {
  render: () => (
    <Demo label="長い内容を開く" modalProps={{ title: "利用規約" }}>
      {Array.from({ length: 12 }, (_, index) => (
        <p key={index}>
          第{index + 1}条 この規約は、サービスの利用条件を定めるものです。利用者は、本規約に同意した上でサービスを利用するものとします。
        </p>
      ))}
    </Demo>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "中身が長い形です。\n中だけ流せるようにします。\n見出しと閉じるボタンは常に見えます。",
      },
      source: {
        code: [
          '<Modal open={open} onClose={() => setOpen(false)} title="利用規約">',
          "  <p>第1条　この規約は、サービスの利用条件を定めるものです。</p>",
          "</Modal>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <Demo label="状態を確認する" modalProps={{ title: "状態" }}>
      <p>開いている状態です。閉じるときも滑らかに消えます。閉じるボタンにフォーカスが移ります。</p>
    </Demo>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "開いている、閉じている、フォーカスの見え方です。\n開くと閉じるボタンにフォーカスが移ります。\n閉じるときも動きを付けます。",
      },
      source: {
        code: [
          '<Modal open={open} onClose={() => setOpen(false)} title="状態">',
          "  <p>開いている状態です。閉じるときも滑らかに消えます。閉じるボタンにフォーカスが移ります。</p>",
          "</Modal>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

const UsageDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="danger" label="削除する" onClick={() => setOpen(true)} />
        <Modal open={open} onClose={() => setOpen(false)} title="削除しますか" size="sm">
          <div className="sb-demo-section">
            <p>この項目を削除すると、元に戻せません。</p>
            <div className="sb-demo-row">
              <Button variant="danger" label="削除する" onClick={() => setOpen(false)} />
              <Button variant="outline" label="キャンセル" onClick={() => setOpen(false)} />
            </div>
          </div>
      </Modal>
    </>
  );
};

export const Usage = {
  render: () => <UsageDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "削除の確認の形です。\n危ない操作は赤いボタンにします。\nキャンセルは枠線のボタンにします。",
      },
      source: {
        code: [
          '<Button variant="danger" label="削除する" onClick={() => setOpen(true)} />',
          '<Modal open={open} onClose={() => setOpen(false)} title="削除しますか" size="sm">',
          "  <p>この項目を削除すると、元に戻せません。</p>",
          '  <Button variant="danger" label="削除する" onClick={() => setOpen(false)} />',
          '  <Button variant="outline" label="キャンセル" onClick={() => setOpen(false)} />',
          "</Modal>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
