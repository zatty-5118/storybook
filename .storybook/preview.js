import React from "react";
import "../src/styles/vendor/reset.css";
import "../src/styles/storybook-only.css";
import "../src/styles/tokens.css";

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  globalTypes: {
    deviceType: {
      name: "デバイスタイプ",
      description: "表示デバイスの切り替え",
      defaultValue: "pc",
      toolbar: {
        icon: "mobile",
        items: [
          { value: "pc", title: "PC" },
          { value: "sp", title: "SP" },
        ],
        dynamicTitle: true,
      },
    },
  },

  decorators: [
    (Story, context) => {
      const isSP = context.globals.deviceType === "sp";

      return React.createElement(
        "div",
        {
          className: isSP ? "sb-components-inner-sp" : "sb-components-inner-pc",
        },
        React.createElement(Story)
      );
    },
  ],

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
          "Catalog",
          ["Composer", "Types", "*"],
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
          ["Button", ["Docs", "Default", "Variants", "Sizes", "States", "Icon"], "Link", ["Docs", "Default", "Variants", "States", "External", "Icon"], "Icon", ["Docs", "Default", "Gallery", "Sizes", "Stroke", "Usage"], "Input", ["Text", ["Docs", "Default", "Types", "States", "Error", "With Icon"], "Textarea", ["Docs", "Default", "States", "Error", "Character Count"], "Select", ["Docs", "Default", "States", "Error", "Groups"], "Checkbox", ["Docs", "Default", "States", "Group", "Horizontal", "With Description", "Error", "Usage"], "Radio", ["Docs", "Default", "States", "Horizontal", "With Description", "Error", "Usage"], "Switch", ["Docs", "Default", "States", "With Description", "Settings List", "Error", "Usage"], "Date", ["Docs", "Default", "Types", "States", "Range", "Error", "Usage"], "File", ["Docs", "Default", "Selected", "Multiple", "States", "Error", "Usage"], "Range", ["Docs", "Default", "States", "Steps", "With Number Input", "Usage"], "Color", ["Docs", "Default", "Swatches", "States", "Error", "Usage"], "*"], "Card", ["Docs", "Default", "Variants", "With Image", "Clickable", "States", "Layout", "Usage"], "Badge", ["Docs", "Default", "Variants", "With Dot", "Count", "On Icon", "Usage"], "Tag", ["Docs", "Default", "Variants", "Removable", "Selectable", "States", "Usage"], "Avatar", ["Docs", "Default", "Sizes", "Variants", "Status", "Group", "Usage"], "Header", ["Docs", "Default", "Glass", "Mobile", "With Action", "Usage"], "Footer", ["Docs", "Default", "Light", "Mobile", "Usage"], "Navigation", ["Docs", "Default", "Vertical", "With Icon", "With Badge", "States", "Mobile", "Usage"], "Breadcrumb", ["Docs", "Default", "With Icon", "Long", "States", "Usage"], "Pagination", ["Docs", "Default", "Many Pages", "First And Last", "States", "Mobile", "Usage"], "Tabs", ["Docs", "Default", "Sliding", "Pill", "With Badge", "With Icon", "States", "Many Tabs", "Usage"], "Accordion", ["Docs", "Default", "Multiple", "Single", "With Icon", "States", "Usage"], "Modal", ["Docs", "Default", "Bottom Sheet", "Sizes", "Confirm", "Scrollable", "States", "Usage"], "Hamburger Menu", ["Docs", "Default", "Left", "With Navigation", "Usage"], "Drawer", ["Docs", "Default", "Variants", "States", "Usage"], "Tooltip", ["Docs", "Default", "Placement", "With Icon", "Long Text", "States", "Usage"], "Toast", ["Docs", "Default", "Variants", "States", "Usage"], "Alert", ["Docs", "Default", "Variants", "With Action", "Dismissible", "States", "Usage"], "Table", ["Docs", "Default", "Striped", "With Status", "Sortable", "States", "Usage"], "List", ["Docs", "Default", "With Icon", "With Avatar", "Clickable", "States", "Bulleted", "Numbered", "Notes", "Usage"], "Form", ["Docs", "Default", "Layout", "Validation", "Actions", "Sections", "Usage"], "Loading", ["Docs", "Default", "Sizes", "Skeleton", "Full Screen", "Usage"], "Empty State", ["Docs", "Default", "With Action", "Search", "Usage"], "*"],
          "Patterns",
          ["LPセクション", ["Docs", "Hero", "Features", "Steps", "Pricing", "Testimonials", "Stats", "Faq", "CtaBand"], "LPセクション Bento", ["Docs", "Hero", "Features", "Steps", "Pricing", "Testimonials", "Stats", "Faq", "CtaBand"], "LPセクション ダーク", ["Docs", "Hero", "Features", "Steps", "Pricing", "Testimonials", "Stats", "Faq", "CtaBand"], "LPセクション 非対称", ["Docs", "Hero", "Features", "Steps", "Pricing", "Testimonials", "Stats", "Faq", "CtaBand"], "*"],
          "*",
        ],
      },
    },
  },
};

export default preview;