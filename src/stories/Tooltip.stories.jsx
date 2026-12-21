import React from "react";
import { IconButton } from "../components/IconButton/IconButton.jsx";
import { Tooltip } from "../components/Tooltip/Tooltip.jsx";

const MoonIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z" />
  </svg>
);

export default {
  title: "Components/Overlay/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "hoverとフォーカスで出る短い補足です。必須の情報をここだけに置かないでください。",
      },
    },
  },
  decorators: [(storyFn) => <div style={{ padding: "48px 24px" }}>{storyFn()}</div>],
};

export const Default = {
  render: () => (
    <Tooltip label="ダークモードに切り替える">
      <IconButton label="ダークモードに切り替える">{MoonIcon}</IconButton>
    </Tooltip>
  ),
};
export const Bottom = {
  render: () => (
    <Tooltip label="下に出るツールチップ" placement="bottom">
      <IconButton label="ダークモードに切り替える">{MoonIcon}</IconButton>
    </Tooltip>
  ),
};
