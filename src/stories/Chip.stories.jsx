import React, { useState } from "react";
import { Chip } from "../components/Chip/Chip.jsx";

const row = { display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" };

export default {
  title: "Components/Display/Chip",
  component: Chip,
  tags: ["autodocs"],
  args: { children: "React" },
  parameters: {
    docs: {
      description: {
        component:
          "タグや絞り込みに使います。onClick でトグルボタン（aria-pressed）、onRemove で削除ボタン付きになります。",
      },
    },
  },
};

export const Default = {};
export const Variants = {
  render: (args) => (
    <div style={row}>
      <Chip {...args} variant="soft">soft</Chip>
      <Chip {...args} variant="outline">outline</Chip>
      <Chip {...args} variant="solid">solid</Chip>
      <Chip {...args} size="sm">small</Chip>
    </div>
  ),
};
export const Filter = {
  render: function FilterStory() {
    const tags = ["すべて", "React", "Next.js", "TypeScript", "Sass"];
    const [active, setActive] = useState("すべて");
    return (
      <div style={row}>
        {tags.map((tag) => (
          <Chip key={tag} selected={active === tag} onClick={() => setActive(tag)}>
            {tag}
          </Chip>
        ))}
      </div>
    );
  },
};
export const Removable = {
  render: function RemovableStory() {
    const [tags, setTags] = useState(["React", "Storybook", "デザインシステム"]);
    return (
      <div style={row}>
        {tags.map((tag) => (
          <Chip
            key={tag}
            variant="outline"
            removeLabel={`${tag}を削除`}
            onRemove={() => setTags(tags.filter((t) => t !== tag))}
          >
            {tag}
          </Chip>
        ))}
      </div>
    );
  },
};
