import { CATEGORIES, TYPES } from "./types.js";
import styles from "./Types.module.css";

const tendencyLabels = [
  ["color", "色"],
  ["typography", "文字"],
  ["spacing", "余白"],
  ["motion", "動き"],
];

const primaryLabels = [
  ["primary", "Primary"],
  ["hover", "Hover"],
  ["active", "Active"],
  ["onPrimary", "On primary"],
  ["soft", "Soft"],
  ["softHover", "Soft hover"],
  ["softActive", "Soft active"],
];

const surfaceLabels = [
  ["background", "Background"],
  ["surface", "Surface"],
  ["textPrimary", "Text primary"],
  ["textSecondary", "Text secondary"],
  ["border", "Border"],
  ["accent", "Accent"],
];

const asText = (value) =>
  Array.isArray(value) ? value.join("、") : value;

const TypeCard = ({ type }) => {
  const tendencies = tendencyLabels
    .map(([key, label]) => ({ key, label, value: type.tendencies?.[key] }))
    .filter((tendency) => tendency.value);
  const surfaceSwatches = type.surface
    ? surfaceLabels
        .map(([key, label]) => ({ key, label, value: type.surface[key] }))
        .filter((swatch) => swatch.value)
    : [];
  const swatches = type.primary
    ? primaryLabels
        .map(([key, label]) => ({ key, label, value: type.primary[key] }))
        .filter((swatch) => swatch.value)
    : [];

  return (
    <article className={styles["c-catalog-types__card"]}>
      <h3 className={styles["c-catalog-types__name"]}>{type.name}</h3>
      {type.direction ? (
        <p className={styles["c-catalog-types__direction"]}>{type.direction}</p>
      ) : null}
      {type.suitable ? (
        <p className={styles["c-catalog-types__suitable"]}>
          <span className={styles["c-catalog-types__term"]}>向いている用途</span>
          {asText(type.suitable)}
        </p>
      ) : null}

      {tendencies.length > 0 ? (
        <dl className={styles["c-catalog-types__tendencies"]}>
          {tendencies.map((tendency) => (
            <div
              key={tendency.key}
              className={styles["c-catalog-types__tendency"]}
            >
              <dt className={styles["c-catalog-types__term"]}>
                {tendency.label}
              </dt>
              <dd className={styles["c-catalog-types__tendency-value"]}>
                {asText(tendency.value)}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {swatches.length > 0 ? (
        <div className={styles["c-catalog-types__swatches"]}>
          <p className={styles["c-catalog-types__term"]}>Primaryの色</p>
          <ul className={styles["c-catalog-types__swatch-list"]}>
            {swatches.map((swatch) => (
              <li key={swatch.key} className={styles["c-catalog-types__swatch"]}>
                <span
                  aria-hidden="true"
                  className={styles["c-catalog-types__swatch-chip"]}
                  style={{ background: swatch.value }}
                />
                <span className={styles["c-catalog-types__swatch-label"]}>
                  {swatch.label}
                </span>
                <span className={styles["c-catalog-types__swatch-hex"]}>
                  {swatch.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {surfaceSwatches.length > 0 ? (
        <div className={styles["c-catalog-types__swatches"]}>
          <p className={styles["c-catalog-types__term"]}>地と面の色</p>
          <ul className={styles["c-catalog-types__swatch-list"]}>
            {surfaceSwatches.map((swatch) => (
              <li key={swatch.key} className={styles["c-catalog-types__swatch"]}>
                <span
                  aria-hidden="true"
                  className={styles["c-catalog-types__swatch-chip"]}
                  style={{ background: swatch.value }}
                />
                <span className={styles["c-catalog-types__swatch-label"]}>
                  {swatch.label}
                </span>
                <span className={styles["c-catalog-types__swatch-hex"]}>
                  {swatch.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {type.suggestedComponents?.length > 0 ? (
        <div className={styles["c-catalog-types__components"]}>
          <p className={styles["c-catalog-types__term"]}>
            合わせやすいコンポーネント
          </p>
          <ul className={styles["c-catalog-types__component-list"]}>
            {type.suggestedComponents.map((component) => (
              <li
                key={component}
                className={styles["c-catalog-types__component"]}
              >
                {component}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {type.signature?.length > 0 ? (
        <div className={styles["c-catalog-types__donts"]}>
          <p className={styles["c-catalog-types__term"]}>
            見せ場（最低1つは必須）
          </p>
          <ul className={styles["c-catalog-types__dont-list"]}>
            {type.signature.map((move) => (
              <li key={move} className={styles["c-catalog-types__dont"]}>
                {move}
              </li>
            ))}
          </ul>
          {type.composition ? (
            <p className={styles["c-catalog-types__suitable"]}>
              <span className={styles["c-catalog-types__term"]}>構図</span>
              {type.composition}
            </p>
          ) : null}
          {type.motif ? (
            <p className={styles["c-catalog-types__suitable"]}>
              <span className={styles["c-catalog-types__term"]}>モチーフ</span>
              {type.motif}
            </p>
          ) : null}
        </div>
      ) : null}

      {type.motionSignature?.length > 0 ? (
        <div className={styles["c-catalog-types__donts"]}>
          <p className={styles["c-catalog-types__term"]}>
            動きの見せ場（最低1つは必須）
          </p>
          <ul className={styles["c-catalog-types__dont-list"]}>
            {type.motionSignature.map((move) => (
              <li key={move} className={styles["c-catalog-types__dont"]}>
                {move}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {type.choreography?.length > 0 ? (
        <div className={styles["c-catalog-types__donts"]}>
          <p className={styles["c-catalog-types__term"]}>振り付け</p>
          <ul className={styles["c-catalog-types__dont-list"]}>
            {type.choreography.map((item) => (
              <li key={item} className={styles["c-catalog-types__dont"]}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {type.breakOne ? (
        <p className={styles["c-catalog-types__suitable"]}>
          <span className={styles["c-catalog-types__term"]}>骨格の崩し</span>
          {type.breakOne}
        </p>
      ) : null}

      {type.donts?.length > 0 ? (
        <div className={styles["c-catalog-types__donts"]}>
          <p className={styles["c-catalog-types__term"]}>避けること</p>
          <ul className={styles["c-catalog-types__dont-list"]}>
            {type.donts.map((dont) => (
              <li key={dont} className={styles["c-catalog-types__dont"]}>
                {dont}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
};

export const Types = ({ category = "all" }) => {
  const visibleCategories =
    category === "all"
      ? CATEGORIES
      : CATEGORIES.filter((item) => item.id === category);

  return (
    <div className={styles["c-catalog-types"]}>
      <div className={styles["c-catalog-types__intro"]}>
        <h2 className={styles["c-catalog-types__title"]}>型の一覧</h2>
        <p className={styles["c-catalog-types__lead"]}>
          型は任意の補助語彙です。まずコンセプトを決め、言葉にする手がかりとして参照します。
          処方ではないため、コンセプトと合わない型は使わず、外れた判断は逸脱として記録します。
        </p>
      </div>

      {visibleCategories.map((item) => {
        const types = TYPES.filter((type) => type.category === item.id);
        return (
          <section
            key={item.id}
            className={styles["c-catalog-types__section"]}
            aria-labelledby={`c-catalog-types-${item.id}`}
          >
            <div className={styles["c-catalog-types__section-head"]}>
              <h3
                id={`c-catalog-types-${item.id}`}
                className={styles["c-catalog-types__section-title"]}
              >
                {item.label}
              </h3>
              <p className={styles["c-catalog-types__count"]}>
                {types.length}件
              </p>
            </div>
            <div className={styles["c-catalog-types__grid"]}>
              {types.map((type) => (
                <TypeCard key={type.id} type={type} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default Types;
