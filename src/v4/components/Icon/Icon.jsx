import {
  Home,
  Search,
  Menu,
  X,
  Check,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  User,
  Settings,
  Mail,
  Calendar,
  Clock,
  Heart,
  Star,
  Trash2,
  Pencil,
  Download,
  Upload,
  Info,
} from "lucide-react";
import styles from "./Icon.module.css";

const iconComponents = {
  home: Home,
  search: Search,
  menu: Menu,
  close: X,
  check: Check,
  plus: Plus,
  minus: Minus,
  "arrow-right": ArrowRight,
  "arrow-left": ArrowLeft,
  "chevron-down": ChevronDown,
  "chevron-right": ChevronRight,
  external: ExternalLink,
  user: User,
  settings: Settings,
  mail: Mail,
  calendar: Calendar,
  clock: Clock,
  heart: Heart,
  star: Star,
  trash: Trash2,
  edit: Pencil,
  download: Download,
  upload: Upload,
  info: Info,
};

const sizeClasses = {
  16: styles.size16,
  20: styles.size20,
  24: styles.size24,
  32: styles.size32,
};

export const Icon = ({ name = "home", size = 24, stroke = 2 }) => {
  const LucideIcon = iconComponents[name] ?? Home;
  const className = [styles.root, sizeClasses[size]].filter(Boolean).join(" ");
  return (
    <LucideIcon
      aria-hidden="true"
      focusable="false"
      size={size}
      strokeWidth={stroke}
      className={className}
    />
  );
};

export default Icon;
