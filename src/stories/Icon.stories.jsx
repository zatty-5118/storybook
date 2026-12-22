import React from "react";
import { Icon } from "../components/Icon/Icon.jsx";
import { ICON_NAMES } from "../components/Icon/iconNames.js";

const meta = {
  title: "Components/Display/Icon",
  component: Icon,
  tags: ["autodocs"],
  args: { name: "check", size: 24 },
  argTypes: {
    name: { control: "select", options: ICON_NAMES },
    size: { control: { type: "range", min: 12, max: 64, step: 2 } },
  },
  parameters: {
    docs: {
      description: {
        component:
          "システムで使うアイコンはここに集約します。24pxグリッドの線アイコンで、色はcurrentColorに追従します。意味を伝える場合はlabelを付け、装飾の場合は付けません。新しいアイコンはIconコンポーネントへ追加してから使います。",
      },
    },
  },
};

export default meta;

export const Primary = {};

export const AllIcons = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 16 }}>
      {ICON_NAMES.map((name) => (
        <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: 16, border: "1px solid var(--zds-color-border)", borderRadius: 12 }}>
          <Icon name={name} size={28} />
          <code style={{ fontSize: 12 }}>{name}</code>
        </div>
      ))}
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      {[16, 20, 24, 32, 40].map((size) => (
        <span key={size} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <Icon name="star" size={size} />
          <code style={{ fontSize: 12 }}>{size}px</code>
        </span>
      ))}
    </div>
  ),
};
