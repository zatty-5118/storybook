import { themes } from "storybook/theming";

const preview = {
  parameters: {
    options: {
      storySort: {
        order: [
          "Documents",
          ["はじめに"],
          "Guidelines",
          [
            "概要",
            "Design",
            [
              "概要と比較",
              "Apple HIG",
              "Material Design 3",
              "デジタル庁",
              "WCAG 2.2 AA",
              "GOV.UK",
              "コンポーネント",
              ["概要", "ボタン", "カード", "ナビゲーション", "フォーム", "モーダル", "通知"],
            ],
            "Coding",
          ],
          "Catalog",
          ["Composer", "Direction", "Layout", "Color", "Typography", "Motion"],
        ],
      },
    },
    docs: {
      theme: themes.light,
      toc: { title: "ON THIS PAGE" },
    },
    controls: { matchers: { color: /(background|color)$/i } },
  },
};
export default preview;
