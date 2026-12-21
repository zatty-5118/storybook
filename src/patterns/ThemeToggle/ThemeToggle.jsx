import React from "react";
import PropTypes from "prop-types";
import { IconButton } from "../../components/IconButton/IconButton.jsx";

const SunIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const MoonIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z" />
  </svg>
);

/**
 * Pattern — ThemeToggle
 * Light/dark switch. The site owns the state and sets data-mode.
 */
function ThemeToggle({ mode = "light", onChange }) {
  const next = mode === "light" ? "dark" : "light";
  return (
    <IconButton
      label={mode === "light" ? "ダークモードに切り替える" : "ライトモードに切り替える"}
      onClick={() => onChange?.(next)}
    >
      {mode === "light" ? MoonIcon : SunIcon}
    </IconButton>
  );
}

ThemeToggle.propTypes = {
  mode: PropTypes.oneOf(["light", "dark"]),
  onChange: PropTypes.func,
};

export { ThemeToggle };
export default ThemeToggle;
