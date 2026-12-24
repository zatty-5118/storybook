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
            ["デザイン原則", "アクセシビリティ", "*"],
            "Coding",
            ["*"],
          ],
          "Catalog",
          ["*"],
          "Components",
          ["*"],
          "*",
        ],
      },
    },
  },
};

export default preview;
