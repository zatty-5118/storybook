import { create } from "storybook/theming";

export default create({
  base: "dark",

  fontBase: '"Noto Sans JP", sans-serif',
  fontCode: "ui-monospace, monospace",

  brandTitle: "zatty Design System",
  brandUrl: "https://zatty-5118.github.io/storybook/",
  brandTarget: "_self",

  colorPrimary: "#bf9293",
  colorSecondary: "#bf9293",

  appBg: "#1b171c",
  appContentBg: "#241e26",
  appPreviewBg: "#ffffff",
  appBorderColor: "#3a303c",
  appBorderRadius: 10,

  textColor: "#f3ecef",
  textInverseColor: "#1b171c",
  textMutedColor: "#b8a8b2",

  barBg: "#241e26",
  barTextColor: "#d8c9d2",
  barSelectedColor: "#e3b7b9",
  barHoverColor: "#e3b7b9",

  inputBg: "#2c242e",
  inputBorder: "#4a3a4c",
  inputTextColor: "#f3ecef",
  inputBorderRadius: 8,
});
