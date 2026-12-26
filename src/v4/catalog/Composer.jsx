import { useEffect, useId, useMemo, useState } from "react";
import { Button } from "../components/Button/Button.jsx";
import { Icon } from "../components/Icon/Icon.jsx";
import { InputText } from "../components/InputText/InputText.jsx";
import { InputTextarea } from "../components/InputTextarea/InputTextarea.jsx";
import { CATEGORIES, TYPES } from "./types.js";
import { composeDesignMd, MODES } from "./composeDesignMd.js";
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
  defaultDescription = "読みやすく、落ち着いた印象のサイトです。",
  defaultConcept = "",
  defaultAudience = "",
  defaultFeeling = "",
  defaultReference = "",
  defaultAntiReference = "",
  defaultMaterial = "",
  defaultMode = "showcase",
  defaultSelection,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const [name, setName] = useState(defaultName);
  const [description, setDescription] = useState(defaultDescription);
  const [concept, setConcept] = useState(defaultConcept);
  const [audience, setAudience] = useState(defaultAudience);
  const [feeling, setFeeling] = useState(defaultFeeling);
  const [reference, setReference] = useState(defaultReference);
  const [antiReference, setAntiReference] = useState(defaultAntiReference);
  const [material, setMaterial] = useState(defaultMaterial);
  const [mode, setMode] = useState(
    MODES[defaultMode] ? defaultMode : "showcase",
  );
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
    setConcept(defaultConcept);
  }, [defaultConcept]);
  useEffect(() => {
    setAudience(defaultAudience);
  }, [defaultAudience]);
  useEffect(() => {
    setFeeling(defaultFeeling);
  }, [defaultFeeling]);
  useEffect(() => {
    setReference(defaultReference);
  }, [defaultReference]);
  useEffect(() => {
    setAntiReference(defaultAntiReference);
  }, [defaultAntiReference]);
  useEffect(() => {
    setMaterial(defaultMaterial);
  }, [defaultMaterial]);
  useEffect(() => {
    setMode(MODES[defaultMode] ? defaultMode : "showcase");
  }, [defaultMode]);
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
        concept,
        audience,
        feeling,
        reference,
        antiReference,
        material,
        mode,
      });
    } catch {
      return "DESIGN.mdを生成できませんでした。選択を確認してください。";
    }
  }, [
    selection,
    name,
    description,
    concept,
    audience,
    feeling,
    reference,
    antiReference,
    material,
    mode,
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

  const MODE_OPTIONS = [
    {
      value: "showcase",
      name: "見せ場（Showcase）",
      direction:
        "ポートフォリオ・ブランド・ラグジュアリーなど、デザイン・動き・素材が主役のサイト。Storybookは下限だけに留め、成功は記憶に残ることとオリジナリティで測ります。",
    },
    {
      value: "product",
      name: "プロダクト（Product）",
      direction:
        "アプリ・管理画面・予約・ECの操作画面など、使いやすさ・一貫性・速さが主役の画面。Storybookを全面的に使い、成功はタスク完了と崩れなさで測ります。",
    },
  ];

  const renderModeOption = (option) => {
    const checked = mode === option.value;
    const inputId = `c-catalog-${generatedId}-mode-${option.value}`;
    return (
      <label
        key={option.value}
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
          name={`c-catalog-${generatedId}-mode`}
          value={option.value}
          checked={checked}
          onChange={() => {
            setMode(option.value);
            setCopyStatus("");
          }}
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
        </span>
        <span className={styles["c-catalog__option-direction"]}>
          {option.direction}
        </span>
      </label>
    );
  };

  return (
    <div className={styles["c-catalog"]}>
      <div className={styles["c-catalog__intro"]}>
        <h2 className={styles["c-catalog__title"]}>DESIGN.mdを作る</h2>
        <p className={styles["c-catalog__lead"]}>
          まずモードを選びます。見せ場は下限だけ、プロダクトは全面的に使う形で、成功の物差しが変わります。
          次にコンセプトを決めます。型の選択は任意の補助で、コンセプトが主です。
          コンセプトが未記入の場合は、制作側が題材から決めて明示する指示が入ります。
          渡す時はtokens.cssとcommon.cssが実物のまま必須で、機能部品は実物を材料として使い、見せ場はコンセプトから自由に決める運用です。
          ページ構成は定型のセクション順にせず、コンセプトから決める指示が入ります。
          参考と反参考は必須の入力で、素材と文章の声はレイアウトより先に決めます。
          対話しながら作る場合は、ヒーローと動きの試作の承認を得てから全体へ進む指示が入ります。
        </p>
      </div>

      <div className={styles["c-catalog__layout"]}>
        <div className={styles["c-catalog__controls"]}>
          <fieldset className={styles["c-catalog__section"]}>
            <legend className={styles["c-catalog__section-title"]}>
              モード（最初に選ぶ）
            </legend>
            <div className={styles["c-catalog__options"]}>
              {MODE_OPTIONS.map(renderModeOption)}
            </div>
          </fieldset>

          <section
            className={styles["c-catalog__section"]}
            aria-labelledby={`c-catalog-${generatedId}-concept`}
          >
            <h3
              id={`c-catalog-${generatedId}-concept`}
              className={styles["c-catalog__section-title"]}
            >
              コンセプト
            </h3>
            <div className={styles["c-catalog__fields"]}>
              <InputText
                label="コンセプト（一文）"
                placeholder="例）旅の途中で拾った光を、奥行きのある海に沈めて見せる"
                value={concept}
                onChange={(event) => {
                  setConcept(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputText
                label="誰に届けるか"
                placeholder="例）採用・依頼を検討する人"
                value={audience}
                onChange={(event) => {
                  setAudience(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputText
                label="感じてほしいこと"
                placeholder="例）静かな高揚と、技術への信頼"
                value={feeling}
                onChange={(event) => {
                  setFeeling(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputTextarea
                label="参考（必須）"
                placeholder="近い空気のサイト・作品と、借りる原理を書きます。形はコピーしません"
                rows={2}
                value={reference}
                onChange={(event) => {
                  setReference(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputTextarea
                label="反参考（必須・これは違う）"
                placeholder="避けたい形を具体的に書きます"
                rows={2}
                value={antiReference}
                onChange={(event) => {
                  setAntiReference(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputTextarea
                label="素材と文章の声"
                placeholder="使える写真・文章・実績と、文章の声を書きます。レイアウトより先に決めます"
                rows={2}
                value={material}
                onChange={(event) => {
                  setMaterial(event.target.value);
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
                label="サイト名"
                placeholder="サンプルサイト"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setCopyStatus("");
                }}
              />
              <InputTextarea
                label="説明"
                placeholder="サイトの目的や雰囲気を書きます"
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
              型はコンセプトを言葉にするための補助語彙です。処方ではないため、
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
              モード：{MODES[mode].label}／補助の型：{CATEGORIES.length}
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
