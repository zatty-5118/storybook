import {
  Title,
  Subtitle,
  Description,
  Primary,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "./Button.jsx";
import cssSource from "./Button.module.css?raw";

const componentDescription = [
  "操作を実行するための部品です。",
  "",
  "保存や送信など、押した結果として何かが起こる場面に使います。移動だけが目的の場合は、リンクを使います。",
  "",
  "主役の操作を一番目立つ面で示し、それ以外は弱い面や枠線で示します。文言は「保存する」のように、動作が分かる言葉にします。",
].join("\n");

const meta = {
  title: "Components/Button",
  component: Button,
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
          <Primary />
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

export const Default = {
  render: () => <Button label="保存する" />,
  parameters: {
    docs: {
      description: {
        story:
          "標準のボタンです。\n画面の中で一番進めたい操作に使います。\n文言は「保存する」のように、押した結果が分かる言葉にします。",
      },
      source: {
        code: '<Button label="保存する" />',
        language: "jsx",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div className="sb-demo-row">
      <Button variant="primary" label="保存する" />
      <Button variant="secondary" label="下書き保存" />
      <Button variant="outline" label="キャンセル" />
      <Button variant="ghost" label="詳しく見る" />
      <Button variant="danger" label="削除する" />
      <span className="sb-demo-dark">
        <Button variant="inverse" label="濃い面で使う" />
      </span>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "主役はPrimaryを1つだけ置きます。\nSecondaryは主役の次に進めたい操作、Outlineはキャンセルなどの対になる操作、Ghostは弱い補助操作に使います。\nDangerは削除など、結果が重い操作だけに使います。\nInverseは濃い面・primary面の上でPrimaryが沈む場合に使う反転primaryです。\nボタンを並べる時はPrimaryを一番左に置き、削除の確認ではDangerを左、キャンセルを右に置きます。",
      },
      source: {
        code: [
          '<Button variant="primary" label="保存する" />',
          '<Button variant="secondary" label="下書き保存" />',
          '<Button variant="outline" label="キャンセル" />',
          '<Button variant="ghost" label="詳しく見る" />',
          '<Button variant="danger" label="削除する" />',
          '<Button variant="inverse" label="濃い面で使う" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div className="sb-demo-row">
      <Button size="sm" label="Small" />
      <Button size="md" label="Medium" />
      <Button size="lg" label="Large" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "標準はMediumです。\nSmallは表の中など、置ける場所が限られる場合に使います。\nLargeは画面の主役の操作を大きく見せたい場合に使います。\nSmallでも押せる範囲は44px四方を下回りません。",
      },
      source: {
        code: [
          '<Button size="sm" label="Small" />',
          '<Button size="md" label="Medium" />',
          '<Button size="lg" label="Large" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-row">
      <Button label="通常" />
      <Button label="ホバー" state="hover" />
      <Button label="押下" state="active" />
      <Button label="フォーカス" state="focus" />
      <Button label="無効" disabled />
      <Button label="送信中…" loading />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "状態は色だけでなく、輪郭や文言でも分かるようにします。\nフォーカスの輪郭は消しません。\n無効は、押せない理由が画面の中で分かる場合に使います。\n読み込み中は回転表示と進行中の文言を出し、押せない状態にして二重送信を防ぎます。",
      },
      source: {
        code: [
          '<Button label="通常" />',
          '<Button label="無効" disabled />',
          '<Button label="送信中…" loading />',
          "",
          "// ホバー、押下、フォーカスはCSSの疑似クラスで表します。",
          "// 詳細はDocs末尾のCSSを参照してください。",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Icon = {
  render: () => (
    <div className="sb-demo-section">
      <div>
        <p className="sb-demo-caption">アイコンなしが標準です。</p>
        <div className="sb-demo-row sb-demo-offset">
          <Button label="保存する" />
          <Button variant="outline" label="キャンセル" />
        </div>
      </div>
      <div>
        <p className="sb-demo-caption">
          アイコンは文字の補助として、文言の前に添えます。
        </p>
        <div className="sb-demo-row sb-demo-offset">
          <Button label="追加する" icon="plus" />
          <Button variant="outline" label="追加する" icon="plus" />
          <Button variant="ghost" label="次へ" icon="arrow-right" />
        </div>
      </div>
      <div>
        <p className="sb-demo-caption">
          アイコンのみは、意味が広く通じる操作に限ります。
        </p>
        <div className="sb-demo-row sb-demo-offset">
          <Button variant="outline" icon="search" iconOnly ariaLabel="検索" />
          <Button variant="outline" icon="settings" iconOnly ariaLabel="設定" />
          <Button variant="outline" icon="close" iconOnly ariaLabel="閉じる" />
          <Button size="sm" variant="outline" icon="search" iconOnly ariaLabel="検索" />
          <Button size="lg" variant="outline" icon="search" iconOnly ariaLabel="検索" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンだけでは意味を伝えず、動作の文言を必ず添えるのが標準です。\n装飾のアイコンは読み上げの対象から外します。\nアイコンのみにする場合は、検索や閉じるなど意味が広く通じる操作に限り、ariaLabelで操作名を必ず付けます。\nアイコンのみのボタンも、押せる範囲は44px四方を下回りません。",
      },
      source: {
        code: [
          '<Button label="保存する" />',
          '<Button label="追加する" icon="plus" />',
          '<Button variant="outline" icon="search" iconOnly ariaLabel="検索" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
