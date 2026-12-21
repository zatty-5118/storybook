/** @type { import('@storybook/react-vite').Preview } */
import docsTheme from "./theme-docs";
import { ComponentDocs } from "../src/design/ComponentDocs.jsx";
import "../src/tokens/index.css";
import "../src/styles/global.scss";

const withTheme = (Story, context) => {
  const { theme, mode, accent } = context.globals;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.mode = mode;
  if (theme === "portfolio" && accent !== "none") {
    root.dataset.accent = accent;
  } else {
    delete root.dataset.accent;
  }
  return Story();
};

const preview = {
  globalTypes: {
    theme: {
      description: "テーマ",
      defaultValue: "portfolio",
      toolbar: {
        title: "Theme",
        items: [
          { value: "portfolio", title: "portfolio" },
          { value: "blog", title: "blog" },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      description: "ライト / ダーク",
      defaultValue: "light",
      toolbar: {
        title: "Mode",
        items: [
          { value: "light", title: "light" },
          { value: "dark", title: "dark" },
        ],
        dynamicTitle: true,
      },
    },
    accent: {
      description: "portfolioのページ別アクセント",
      defaultValue: "works",
      toolbar: {
        title: "Accent",
        items: [
          { value: "none", title: "none" },
          { value: "works", title: "works" },
          { value: "profile", title: "profile" },
          { value: "skills", title: "skills" },
          { value: "numbers", title: "numbers" },
          { value: "news", title: "news" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: docsTheme,
      page: ComponentDocs,
    },
    options: {
      storySort: {
        order: ["Introduction", "Design", "Foundations", "Components", "Patterns"],
      },
    },
    a11y: {
      // Existing components are legacy and not yet migrated to the system.
      // Raise to "error" once they are rebuilt on the tokens.
      test: "todo",
    },
  },
};

export default preview;
