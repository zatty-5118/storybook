import React, { useState } from "react";
import { SiteHeader } from "../patterns/SiteHeader/SiteHeader.jsx";
import { ThemeToggle } from "../patterns/ThemeToggle/ThemeToggle.jsx";

export default {
  title: "Patterns/Common/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { description: { component: "ロゴ・ナビ・アクションの共通ヘッダーです。サイト固有の演出はサイト側に置きます。" } } },
};

export const Default = {
  render: function DefaultStory() {
    const [mode, setMode] = useState("light");
    return (
      <SiteHeader
        logo="zatty's Portfolio"
        items={[
          { label: "Works", href: "#works" },
          { label: "Profile", href: "#profile" },
          { label: "Skills", href: "#skills" },
        ]}
        currentHref="#works"
        actions={<ThemeToggle mode={mode} onChange={setMode} />}
      />
    );
  },
};
