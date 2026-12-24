const preview = {
  parameters: {
    options: {
      storySort: {
        order: [
          "Introduction",
          "Guidelines",
          ["一覧", "Design", "Coding"],
          "Catalog",
          ["Composer", "Direction", "Layout", "Color", "Typography", "Motion"],
          "Components",
          ["一覧", "ボタン", "カード", "ナビゲーション", "フォーム", "モーダル", "通知"],
        ],
      },
    },
    controls: { matchers: { color: /(background|color)$/i } },
  },
};
export default preview;
