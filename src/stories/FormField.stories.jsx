import React from "react";
import { FormField } from "../components/FormField/FormField.jsx";
import { Input } from "../components/Input/Input.jsx";
import { Select } from "../components/Select/Select.jsx";
import { Textarea } from "../components/Textarea/Textarea.jsx";

const col = { display: "flex", flexDirection: "column", gap: "20px", maxWidth: 420 };

export default {
  title: "Components/Inputs/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "ラベル・説明・エラーと入力欄を1組にします。idとaria-describedby、aria-invalidは子へ自動で渡ります。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-227)",
      },
    },
  },
};

export const Default = {
  render: () => (
    <div style={col}>
      <FormField label="名前" required>
        <Input placeholder="山田 太郎" />
      </FormField>
      <FormField label="メールアドレス" description="返信先として使います。" required>
        <Input type="email" placeholder="you@example.com" />
      </FormField>
      <FormField label="カテゴリ">
        <Select placeholder="選択してください" options={[
          { value: "react", label: "React" },
          { value: "css", label: "CSS" },
        ]} />
      </FormField>
      <FormField label="メッセージ">
        <Textarea placeholder="内容を入力してください" />
      </FormField>
    </div>
  ),
};
export const WithError = {
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <FormField label="メールアドレス" error="メールアドレスの形式が正しくありません。" required>
        <Input type="email" defaultValue="you.example.com" />
      </FormField>
    </div>
  ),
};
