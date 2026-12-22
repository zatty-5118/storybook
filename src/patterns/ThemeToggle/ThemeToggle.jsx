import React from "react";
import PropTypes from "prop-types";
import { Icon } from "../../components/Icon/Icon.jsx";
import { IconButton } from "../../components/IconButton/IconButton.jsx";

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
      <Icon name={mode === "light" ? "moon" : "sun"} size={20} />
    </IconButton>
  );
}

ThemeToggle.propTypes = {
  mode: PropTypes.oneOf(["light", "dark"]),
  onChange: PropTypes.func,
};

export { ThemeToggle };
export default ThemeToggle;
