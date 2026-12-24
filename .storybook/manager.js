import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

const theme = create({
  base: "light",
  brandTitle: "zatty Design System",
  brandTarget: "_self",
  colorPrimary: "#0017c1",
  colorSecondary: "#0017c1",
  appBg: "#ffffff",
  appContentBg: "#ffffff",
  appPreviewBg: "#ffffff",
  appBorderColor: "#e5e5e5",
  appBorderRadius: 4,
  fontBase: "'Noto Sans JP', sans-serif",
  fontCode: "'Noto Sans Mono', monospace",
  textColor: "#1a1a1a",
  textInverseColor: "#ffffff",
  textMutedColor: "#595959",
  barTextColor: "#1a1a1a",
  barSelectedColor: "#0017c1",
  barHoverColor: "#0017c1",
  barBg: "#ffffff",
  inputBg: "#ffffff",
  inputBorder: "#e5e5e5",
  inputTextColor: "#1a1a1a",
  inputBorderRadius: 4,
});

addons.setConfig({ theme });
