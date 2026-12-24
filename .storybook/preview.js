const preview = {
  parameters: {
    options: {
      storySort: {
        order: ["Introduction", "Catalog", "Guidelines", "Direction", "Layout", "Color", "Typography", "Motion", "Components"],
      },
    },
    controls: { matchers: { color: /(background|color)$/i } },
  },
};
export default preview;
