/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          "Documents",
          ["はじめに"],
          "Guidelines",
          [
            "Design",
            ["デザイン原則", "アクセシビリティ", "日本語の組み方と文章", "色と状態", "階層と余白", "コンポーネント", "モーション", "画像とアイコン", "フォーム", "レイアウト", "*"],
            "Coding",
            ["HTMLとアクセシビリティ実装", "CSS設計とトークン運用", "JavaScript規約", "レスポンシブ実装", "モーションとフォーム実装", "パフォーマンスと検証", "*"],
          ],
          "Foundations",
          ["Color", "Typography", "Spacing", "Radius", "Shadow", "Motion", "Breakpoints", "Icon", "Grid", "Z-Index", "*"],
          "Components",
          ["Button", ["Docs", "Default", "Variants", "Sizes", "States", "Icon and Placement"], "Link", ["Docs", "Default", "Variants", "States", "External", "Icon"], "Icon", ["Docs", "Default", "Gallery", "Sizes", "Stroke", "Usage"], "Input", ["Text", ["Docs", "Default", "Types", "States", "Error", "With Icon"], "*"], "*"],
          "Catalog",
          ["*"],
          "*",
        ],
      },
    },
  },
};

export default preview;
