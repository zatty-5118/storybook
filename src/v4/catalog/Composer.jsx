import { useEffect, useId, useMemo, useState } from "react";
import { Button } from "../components/Button/Button.jsx";
import { Icon } from "../components/Icon/Icon.jsx";
import { InputText } from "../components/InputText/InputText.jsx";
import { InputTextarea } from "../components/InputTextarea/InputTextarea.jsx";
import { CATEGORIES, TYPES } from "./types.js";
import { composeDesignMd } from "./composeDesignMd.js";
import styles from "./Composer.module.css";

const NONE_VALUE = "";

const typesByCategory = (categoryId) =>
  TYPES.filter((type) => type.category === categoryId);

// defaultSelection が渡されなければ、各分類の先頭の型を選んだ状態から始めます。
// 渡された場合はその内容をそのまま使い、書かれていない分類は「なし」にします。
const initialSelection = (defaultSelection) =>
  Object.fromEntries(
    CATEGORIES.map((category) => {
      if (defaultSelection == null) {
        return [category.id, typesByCategory(category.id)[0]?.id ?? NONE_VALUE];
      }
      return [category.id, defaultSelection[category.id] ?? NONE_VALUE];
    }),
  );

const copyWithFallback = async (text) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
};

export const Composer = ({
  defaultName = "サンプルサイト",
  defaultDescription = "操作画面・プロダクトUIのデザイン方針です。",
  defaultPurpose = "",
  defaultUsers = "",
  defaultTasks = "",
  defaultStates = "",
  defaultConstraints = "",
  defaultDensity = "",
  defaultSelection,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const [name, setName] = useState(defaultName);
  const [description, setDescription] = useState(defaultDescription);
  const [purpose, setPurpose] = useState(defaultPurpose);
  const [users, setUsers] = useState(defaultUsers);
  const [tasks, setTasks] = useState(defaultTasks);
  const [states, setStates] = useState(defaultStates);
  const [constraints, setConstraints] = useState(defaultConstraints);
  const [density, setDensity] = useState(defaultDensity);
  const [selection, setSelection] = useState(() =>
    initialSelection(defaultSelection),
  );
  const [copyStatus, setCopyStatus] = useState("");

  // StorybookのControlsなど、外から初期値を変えた時に追従します。
  useEffect(() => {
    setName(defaultName);
  }, [defaultName]);
  useEffect(() => {
    setDescription(defaultDescription);
  }, [defaultDescription]);
  useEffect(() => {
    setPurpose(defaultPurpose);
  }, [defaultPurpose]);
  useEffect(() => {
    setUsers(defaultUsers);
  }, [defaultUsers]);
  useEffect(() => {
    setTasks(defaultTasks);
  }, [defaultTasks]);
  useEffect(() => {
    setStates(defaultStates);
  }, [defaultStates]);
  useEffect(() => {
    setConstraints(defaultConstraints);
  }, [defaultConstraints]);
  useEffect(() => {
    setDensity(defaultDensity);
  }, [defaultDensity]);
  const defaultSelectionKey = JSON.stringify(defaultSelection ?? null);
  useEffect(() => {
    setSelection(initialSelection(JSON.parse(defaultSelectionKey)));
  }, [defaultSelectionKey]);

  // コピーの知らせは少し置いて消します。
  useEffect(() => {
    if (!copyStatus) {
      return undefined;
    }
    const timer = setTimeout(() => setCopyStatus(""), 3000);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  const markdown = useMemo(() => {
    const chosen = Object.fromEntries(
      Object.entries(selection).filter(([, typeId]) => typeId !== NONE_VALUE),
    );
    try {
      return composeDesignMd(chosen, {
        name,
        description,
        purpose,
        users,
        tasks,
        states,
        constraints: [constraints, density].filter(Boolean).join("／"),
      });
    } catch {
      return "DESIGN.mdを生成できませんでした。選択を確認してください。";
    }
  }, [
    selection,
    name,
    description,
    purpose,
    users,
    tasks,
    states,
    constraints,
    density,
  ]);

  const selectedCount = Object.values(selection).filter(
    (typeId) => typeId !== NONE_VALUE,
  ).length;

  const handleSelect = (categoryId, typeId) => {
    setSelection((current) => ({ ...current, [categoryId]: typeId }));
    setCopyStatus("");
  };

  const handleCopy = async () => {
    try {
      await copyWithFallback(markdown);
      setCopyStatus("コピーしました。");
    } catch {
      setCopyStatus(
        "コピーできませんでした。プレビューを選んでコピーしてください。",
      );
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "DESIGN.md";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const renderOption = (category, option) => {
    const checked = selection[category.id] === option.value;
    const inputId = `c-catalog-${generatedId}-${category.id}-${option.value || "none"}`;
    return (
      <label
        key={option.value || "none"}
        htmlFor={inputId}
        className={[
          styles["c-catalog__option"],
          checked ? styles["is-selected"] : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <input
          id={inputId}
          type="radio"
          name={`c-catalog-${generatedId}-${category.id}`}
          value={option.value}
          checked={checked}
          onChange={() => handleSelect(category.id, option.value)}
          className={styles["c-catalog__option-input"]}
        />
        <span className={styles["c-catalog__option-head"]}>
          <span
            aria-hidden="true"
            className={styles["c-catalog__option-mark"]}
          >
            {checked ? <Icon name="check" size={16} stroke={2} /> : null}
          </span>
          <span className={styles["c-catalog__option-name"]}>{option.name}</span>
          {option.swatch ? (
            <span
              aria-hidden="true"
              className={styles["c-catalog__option-swatch"]}
              style={{ background: option.swatch }}
            />
          ) : null}
        </span>
        {option.direction ? (
          <span className={styles["c-catalog__option-direction"]}>
            {option.direction}
          </span>
        ) : null}
        {option.suitable ? (
          <span className={styles["c-catalog__option-suitable"]}>
            {Array.isArray(option.suitable)
              ? option.suitable.join("、")
              : option.suitable}
          </span>
        ) : null}
      </label>
    );
  };


  return (
    <div className={styles["c-catalog"]}>
      <div className={styles["c-catalog__intro"]}>
        <h2 className={styles["c-catalog__title"]}>DESIGN.mdを作る</h2>
        <p className={styles["c-catalog__lead"]}>
          対象は操作画面・プロダクトUIです。まず画面の目的、利用者、主要タスク、状態と例外を決めます。
          型の選択は任意の補助で、目的とタスクが主です。
          未記入の場合は、制作側が題材から決めて明示する指示が入ります。
          渡す時はtokens.cssとcommon.cssが実物のまま必須で、部品・トークン・パターン・状態を全面的に使う運用です。
          対話しながら作る場合は、代表画面と主要フローの試作の承認を得てから全体へ進む指示が入ります。
          スマートフォンでページ全体が横スクロールする状態はNGです。
        </p>
      </div>

      <div className={styles["c-catalog__layout"]}>
        <div className={styles["c-catalog__controls"]}>
          <section
            className={styles["c-catalog__section"]}
            aria-labelledby={`c-catalog-${generatedId}-purpose`}
          >
            <h3
              id={`c-catalog-${generatedId}-purpose`}
              className={styles["c-catalog__section-title"]}
            >
              目的と利用者
            </h3>
            <div className={styles["c-catalog__fields"]}>
              <InputText
                label="画面の目的（一文）"
                placeholder="例）予約の確認と変更を、受付スタッフが迷わず終えられる"
                value={purpose}
                onChange={(event) => {
                  setPurpose(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputText
                label="利用者"
                placeholder="例）受付スタッフ、毎日使う管理者"
                value={users}
                onChange={(event) => {
                  setUsers(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputText
                label="主要タスク"
                placeholder="例）検索する、絞り込む、詳細を開く、保存する"
                value={tasks}
                onChange={(event) => {
                  setTasks(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputTextarea
                label="状態と例外"
                placeholder="読み込み中・空・エラー・権限なし・完了で何を示すか書きます"
                rows={2}
                value={states}
                onChange={(event) => {
                  setStates(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputTextarea
                label="制約"
                placeholder="件数、権限、既存データ、対応デバイスなどを書きます"
                rows={2}
                value={constraints}
                onChange={(event) => {
                  setConstraints(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputTextarea
                label="密度と文章の声"
                placeholder="高密度か中密度か、ラベルやエラー文の声を書きます"
                rows={2}
                value={density}
                onChange={(event) => {
                  setDensity(event.target.value);
                  setCopyStatus("");
                }}
              />
            </div>
          </section>

          <section
            className={styles["c-catalog__section"]}
            aria-labelledby={`c-catalog-${generatedId}-site`}
          >
            <h3
              id={`c-catalog-${generatedId}-site`}
              className={styles["c-catalog__section-title"]}
            >
              サイト情報
            </h3>
            <div className={styles["c-catalog__fields"]}>
              <InputText
                label="画面・サービス名"
                placeholder="サンプルサイト"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputTextarea
                label="説明"
                placeholder="画面の目的や利用場面を書きます"
                rows={3}
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  setCopyStatus("");
                }}
              />
            </div>
          </section>

          <div className={styles["c-catalog__intro"]}>
            <h3 className={styles["c-catalog__section-title"]}>
              型（補助・任意）
            </h3>
            <p className={styles["c-catalog__lead"]}>
              型は画面のトーンと種別を言葉にするための補助語彙です。処方ではないため、
              合わない分類は「なし」を選んでください。
            </p>
          </div>

          {CATEGORIES.map((category) => (
            <fieldset
              key={category.id}
              className={styles["c-catalog__section"]}
            >
              <legend className={styles["c-catalog__section-title"]}>
                {category.label}
              </legend>
              <div className={styles["c-catalog__options"]}>
                {typesByCategory(category.id).map((type) =>
                  renderOption(category, {
                    value: type.id,
                    name: type.name,
                    direction: type.direction,
                    suitable: type.suitable,
                    swatch: type.primary?.primary,
                  }),
                )}
                {renderOption(category, {
                  value: NONE_VALUE,
                  name: "なし",
                  direction: "この分類は指定しません。",
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <section
          className={styles["c-catalog__preview"]}
          aria-labelledby={`c-catalog-${generatedId}-preview`}
        >
          <div className={styles["c-catalog__preview-head"]}>
            <h3
              id={`c-catalog-${generatedId}-preview`}
              className={styles["c-catalog__section-title"]}
            >
              プレビュー
            </h3>
            <p className={styles["c-catalog__preview-count"]}>
              補助の型：{CATEGORIES.length}
              分類中{selectedCount}分類を選択中
            </p>
          </div>
          <div className={styles["c-catalog__actions"]}>
            <Button variant="primary" label="コピーする" onClick={handleCopy} />
            <Button
              variant="outline"
              label="DESIGN.mdをダウンロード"
              onClick={handleDownload}
            />
          </div>
          <p aria-live="polite" className={styles["c-catalog__copy-status"]}>
            {copyStatus}
          </p>
          <pre
            tabIndex={0}
            aria-label="生成されたDESIGN.md"
            className={styles["c-catalog__code"]}
          >
            {markdown}
          </pre>
        </section>
      </div>
    </div>
  );
};

export default Composer;
