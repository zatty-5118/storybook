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
  ArrowUp,
  ArrowDown,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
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
  TriangleAlert,
  CircleCheck,
  CircleX,
  CircleHelp,
  Eye,
  EyeOff,
  Lock,
  Copy,
  Link,
  Bell,
  Filter,
  Ellipsis,
  Sun,
  Moon,
  MapPin,
  Phone,
  Share2,
  Bookmark,
  RefreshCw,
  Globe,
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
  "arrow-up": ArrowUp,
  "arrow-down": ArrowDown,
  "chevron-down": ChevronDown,
  "chevron-right": ChevronRight,
  "chevron-left": ChevronLeft,
  "chevron-up": ChevronUp,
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
  warning: TriangleAlert,
  success: CircleCheck,
  error: CircleX,
  help: CircleHelp,
  eye: Eye,
  "eye-off": EyeOff,
  lock: Lock,
  copy: Copy,
  link: Link,
  bell: Bell,
  filter: Filter,
  more: Ellipsis,
  sun: Sun,
  moon: Moon,
  "map-pin": MapPin,
  phone: Phone,
  share: Share2,
  bookmark: Bookmark,
  refresh: RefreshCw,
  globe: Globe,
};

const sizeClasses = {
  16: styles["c-icon--size-16"],
  20: styles["c-icon--size-20"],
  24: styles["c-icon--size-24"],
  32: styles["c-icon--size-32"],
};

export const Icon = ({ name = "home", size = 24, stroke = 2 }) => {
  const LucideIcon = iconComponents[name] ?? Home;
  const className = [styles["c-icon"], sizeClasses[size]].filter(Boolean).join(" ");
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
