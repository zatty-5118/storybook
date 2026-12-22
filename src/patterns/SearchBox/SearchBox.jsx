import React, { useId } from "react";
import PropTypes from "prop-types";
import { Icon } from "../../components/Icon/Icon.jsx";
import styles from "./SearchBox.module.scss";

/**
 * Pattern (blog) — SearchBox
 * Pill search field with a small caps label and a clear button,
 * matching the blog article list search.
 */
function SearchBox({
  label = "キーワード検索",
  value,
  onChange,
  onClear,
  placeholder = "キーワードを入力",
  name = "q",
}) {
  const id = useId();
  return (
    <div className={styles.searchBox} role="search">
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <div className={styles.field}>
        <Icon name="search" size={18} className={styles.icon} />
        <input
          id={id}
          className={styles.input}
          type="search"
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange?.(event.target.value)}
        />
        {value ? (
          <button
            type="button"
            className={styles.clear}
            aria-label="検索をクリア"
            onClick={() => (onClear ? onClear() : onChange?.(""))}
          >
            <Icon name="close" size={18} />
          </button>
        ) : null}
      </div>
    </div>
  );
}

SearchBox.propTypes = {
  label: PropTypes.node,
  value: PropTypes.string,
  onChange: PropTypes.func,
  onClear: PropTypes.func,
  placeholder: PropTypes.string,
  name: PropTypes.string,
};

export { SearchBox };
export default SearchBox;
