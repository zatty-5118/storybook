/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  stories: ["../src/v4/**/*.mdx", "../src/v4/**/*.stories.@(js|jsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
};

export default config;
