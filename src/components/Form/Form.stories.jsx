import { useRef, useState } from "react";
import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Form, FormGrid, FormItem, FormSection } from "./Form.jsx";
import styles from "./Form.module.css";
import { Text } from "../Text/Text.jsx";
import { Textarea } from "../Textarea/Textarea.jsx";
import { Select } from "../Select/Select.jsx";
import { Checkbox } from "../Checkbox/Checkbox.jsx";
import { DateField } from "../Date/Date.jsx";
import { Button } from "../Button/Button.jsx";
import cssSource from "./Form.module.css?raw";

const componentDescription = [
  "入力項目をまとめて送信する形です。",
  "",
  "ログインやお問い合わせ、設定の変更など、入力を受け取るときに使います。",
  "",
  "スマートフォンでは縦に並べ、広い画面では短い入力を横に並べます。エラーは項目ごとに示し、送信の操作は最後に置きます。",
].join("\n");

const ValidationForm = () => {
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = (event) => {
    const data = new FormData(event.currentTarget);
    const nextErrors = {};
    if (!String(data.get("name") ?? "").trim()) {
      nextErrors.name = "名前を入力してください。";
    }
    if (!String(data.get("email") ?? "").includes("@")) {
      nextErrors.email = "メールアドレスの書き方が合っていません。";
    }
    setErrors(nextErrors);
    setDone(Object.keys(nextErrors).length === 0);
    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector('[aria-invalid="true"]')
          ?.focus();
      });
    }
  };

  return (
    <div ref={formRef}>
      <Form onSubmit={handleSubmit}>
        <FormGrid>
          <FormItem half>
            <Text
              label="名前"
              name="name"
              placeholder="山田 太郎"
              error={errors.name}
              required
            />
          </FormItem>
          <FormItem half>
            <Text
              label="メールアドレス"
              name="email"
              type="email"
              placeholder="taro@example.com"
              error={errors.email}
              required
            />
          </FormItem>
        </FormGrid>
        {done ? <p className="sb-demo-caption">送信できました。</p> : null}
        <div className={styles["c-form__actions"]}>
          <Button type="submit" label="送信する" />
        </div>
      </Form>
    </div>
  );
};

const meta = {
  title: "Components/Form",
  component: Form,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: componentDescription,
      },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

export const Default = {
  render: () => (
    <div className="sb-demo-field">
      <Form>
        <FormGrid>
          <FormItem>
            <Text
              label="メールアドレス"
              type="email"
              placeholder="taro@example.com"
              autoComplete="email"
              required
            />
          </FormItem>
          <FormItem>
            <Text
              label="パスワード"
              type="password"
              placeholder="パスワードを入力"
              autoComplete="current-password"
              showPasswordToggle
              required
            />
          </FormItem>
        </FormGrid>
        <div className={styles["c-form__actions"]}>
          <Button type="submit" label="ログイン" />
        </div>
      </Form>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "メールアドレスとパスワードのログインです。\n項目は縦に並べ、送信のボタンは最後に置きます。\n必須マークはラベルの左に置きます。",
      },
      source: {
        code: [
          "<Form>",
          "  <FormGrid>",
          "    <FormItem>",
          "      <Text",
          "        label=\"メールアドレス\"",
          "        type=\"email\"",
          "        placeholder=\"taro@example.com\"",
          "        autoComplete=\"email\"",
          "        required",
          "      />",
          "    </FormItem>",
          "    <FormItem>",
          "      <Text",
          "        label=\"パスワード\"",
          "        type=\"password\"",
          "        placeholder=\"パスワードを入力\"",
          "        autoComplete=\"current-password\"",
          "        showPasswordToggle",
          "        required",
          "      />",
          "    </FormItem>",
          "  </FormGrid>",
          "  <div className={styles[\"c-form__actions\"]}>",
          "    <Button type=\"submit\" label=\"ログイン\" />",
          "  </div>",
          "</Form>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Layout = {
  render: () => (
    <div className="sb-demo-form">
      <Form>
        <FormGrid>
          <FormItem half>
            <Text label="姓" placeholder="山田" required />
          </FormItem>
          <FormItem half>
            <Text label="名" placeholder="太郎" required />
          </FormItem>
          <FormItem half>
            <DateField label="生年月日" />
          </FormItem>
          <FormItem half>
            <Text label="電話番号" type="tel" placeholder="090-0000-0000" />
          </FormItem>
          <FormItem>
            <Textarea label="備考" placeholder="自由に書いてください" />
          </FormItem>
        </FormGrid>
        <div className={styles["c-form__actions"]}>
          <Button type="submit" label="保存する" />
        </div>
      </Form>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "広い画面では、名前や日付のような短い入力を2つ横に並べます。\nスマートフォンでは全部縦に並びます。\n長い文章の入力は、広い画面でも横いっぱいにします。",
      },
      source: {
        code: [
          "<Form>",
          "  <FormGrid>",
          "    <FormItem half>",
          "      <Text label=\"姓\" placeholder=\"山田\" required />",
          "    </FormItem>",
          "    <FormItem half>",
          "      <Text label=\"名\" placeholder=\"太郎\" required />",
          "    </FormItem>",
          "    <FormItem half>",
          "      <DateField label=\"生年月日\" />",
          "    </FormItem>",
          "    <FormItem half>",
          "      <Text label=\"電話番号\" type=\"tel\" placeholder=\"090-0000-0000\" />",
          "    </FormItem>",
          "    <FormItem>",
          "      <Textarea label=\"備考\" placeholder=\"自由に書いてください\" />",
          "    </FormItem>",
          "  </FormGrid>",
          "  <div className={styles[\"c-form__actions\"]}>",
          "    <Button type=\"submit\" label=\"保存する\" />",
          "  </div>",
          "</Form>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Validation = {
  render: () => (
    <div className="sb-demo-form">
      <ValidationForm />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "空のまま送信すると、足りない項目にエラーが出ます。\n最初のエラーへ視点が移るので、直す場所が分かります。\n名前とメールアドレスを書いて送信すると、完了が表示されます。",
      },
      source: {
        code: [
          "<Form onSubmit={handleSubmit}>",
          "  <FormGrid>",
          "    <FormItem half>",
          "      <Text",
          "        label=\"名前\"",
          "        name=\"name\"",
          "        placeholder=\"山田 太郎\"",
          "        error={errors.name}",
          "        required",
          "      />",
          "    </FormItem>",
          "    <FormItem half>",
          "      <Text",
          "        label=\"メールアドレス\"",
          "        name=\"email\"",
          "        type=\"email\"",
          "        placeholder=\"taro@example.com\"",
          "        error={errors.email}",
          "        required",
          "      />",
          "    </FormItem>",
          "  </FormGrid>",
          "  <div className={styles[\"c-form__actions\"]}>",
          "    <Button type=\"submit\" label=\"送信する\" />",
          "  </div>",
          "</Form>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Actions = {
  render: () => (
    <div className="sb-demo-form">
      <div className="sb-demo-section">
        <Form>
          <div className={styles["c-form__actions"]}>
            <Button variant="outline" label="キャンセル" />
            <Button type="submit" label="保存する" />
          </div>
        </Form>
        <Form>
          <div className={styles["c-form__actions"]}>
            <Button variant="outline" label="キャンセル" disabled />
            <Button type="submit" label="送信中" loading />
          </div>
        </Form>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "キャンセルと送信を並べ、送信を右に置きます。\n送信中は読み込みの表示に変わり、押せなくなります。\nスマートフォンでは、ボタンが横いっぱいに広がります。",
      },
      source: {
        code: [
          "<Form>",
          "  <div className={styles[\"c-form__actions\"]}>",
          "    <Button variant=\"outline\" label=\"キャンセル\" />",
          "    <Button type=\"submit\" label=\"保存する\" />",
          "  </div>",
          "</Form>",
          "",
          "<Form>",
          "  <div className={styles[\"c-form__actions\"]}>",
          "    <Button variant=\"outline\" label=\"キャンセル\" disabled />",
          "    <Button type=\"submit\" label=\"送信中\" loading />",
          "  </div>",
          "</Form>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Sections = {
  render: () => (
    <div className="sb-demo-form">
      <Form>
        <FormSection title="基本情報" description="名前と連絡先を書いてください。">
          <FormItem half>
            <Text label="姓" placeholder="山田" required />
          </FormItem>
          <FormItem half>
            <Text label="名" placeholder="太郎" required />
          </FormItem>
          <FormItem>
            <Text label="メールアドレス" type="email" placeholder="taro@example.com" required />
          </FormItem>
        </FormSection>
        <FormSection title="希望条件">
          <FormItem half>
            <Select
              label="希望する連絡方法"
              options={[
                { value: "email", label: "メール" },
                { value: "phone", label: "電話" },
              ]}
            />
          </FormItem>
          <FormItem half>
            <DateField label="希望日" />
          </FormItem>
        </FormSection>
        <div className={styles["c-form__actions"]}>
          <Button variant="outline" label="キャンセル" />
          <Button type="submit" label="申し込む" />
        </div>
      </Form>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "項目が多いときは、見出しで区切ってまとめます。\n区切りごとに、短い入力は横に並びます。\n説明は見出しの下に短く書きます。",
      },
      source: {
        code: [
          "<Form>",
          "  <FormSection title=\"基本情報\" description=\"名前と連絡先を書いてください。\">",
          "    <FormItem half>",
          "      <Text label=\"姓\" placeholder=\"山田\" required />",
          "    </FormItem>",
          "    <FormItem half>",
          "      <Text label=\"名\" placeholder=\"太郎\" required />",
          "    </FormItem>",
          "    <FormItem>",
          "      <Text",
          "        label=\"メールアドレス\"",
          "        type=\"email\"",
          "        placeholder=\"taro@example.com\"",
          "        required",
          "      />",
          "    </FormItem>",
          "  </FormSection>",
          "  <FormSection title=\"希望条件\">",
          "    <FormItem half>",
          "      <Select",
          "        label=\"希望する連絡方法\"",
          "        options={[",
          "          { value: \"email\", label: \"メール\" },",
          "          { value: \"phone\", label: \"電話\" },",
          "        ]}",
          "      />",
          "    </FormItem>",
          "    <FormItem half>",
          "      <DateField label=\"希望日\" />",
          "    </FormItem>",
          "  </FormSection>",
          "  <div className={styles[\"c-form__actions\"]}>",
          "    <Button variant=\"outline\" label=\"キャンセル\" />",
          "    <Button type=\"submit\" label=\"申し込む\" />",
          "  </div>",
          "</Form>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-form">
      <Form>
        <FormGrid>
          <FormItem half>
            <Text label="名前" placeholder="山田 太郎" required />
          </FormItem>
          <FormItem half>
            <Text label="メールアドレス" type="email" placeholder="taro@example.com" required />
          </FormItem>
          <FormItem>
            <Select
              label="お問い合わせの種別"
              options={[
                { value: "product", label: "製品について" },
                { value: "support", label: "サポートについて" },
                { value: "other", label: "その他" },
              ]}
              required
            />
          </FormItem>
          <FormItem>
            <Textarea label="内容" placeholder="お問い合わせの内容を書いてください" required />
          </FormItem>
          <FormItem>
            <Checkbox label="個人情報の取り扱いに同意する" />
          </FormItem>
        </FormGrid>
        <div className={styles["c-form__actions"]}>
          <Button variant="outline" label="キャンセル" />
          <Button type="submit" label="送信する" />
        </div>
      </Form>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "お問い合わせの並びです。\n短い入力は横に、種別と内容は横いっぱいにします。\n同意のチェックは送信の直前に置きます。",
      },
      source: {
        code: [
          "<Form>",
          "  <FormGrid>",
          "    <FormItem half>",
          "      <Text label=\"名前\" placeholder=\"山田 太郎\" required />",
          "    </FormItem>",
          "    <FormItem half>",
          "      <Text",
          "        label=\"メールアドレス\"",
          "        type=\"email\"",
          "        placeholder=\"taro@example.com\"",
          "        required",
          "      />",
          "    </FormItem>",
          "    <FormItem>",
          "      <Select",
          "        label=\"お問い合わせの種別\"",
          "        options={[",
          "          { value: \"product\", label: \"製品について\" },",
          "          { value: \"support\", label: \"サポートについて\" },",
          "          { value: \"other\", label: \"その他\" },",
          "        ]}",
          "        required",
          "      />",
          "    </FormItem>",
          "    <FormItem>",
          "      <Textarea",
          "        label=\"内容\"",
          "        placeholder=\"お問い合わせの内容を書いてください\"",
          "        required",
          "      />",
          "    </FormItem>",
          "    <FormItem>",
          "      <Checkbox label=\"個人情報の取り扱いに同意する\" />",
          "    </FormItem>",
          "  </FormGrid>",
          "  <div className={styles[\"c-form__actions\"]}>",
          "    <Button variant=\"outline\" label=\"キャンセル\" />",
          "    <Button type=\"submit\" label=\"送信する\" />",
          "  </div>",
          "</Form>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
