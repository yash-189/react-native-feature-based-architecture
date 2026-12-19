import {
  Calendar,
  ChevronLeft,
  CircleX,
  Compass,
  Heart,
  Inbox,
  LogOut,
  MapPin,
  Moon,
  Search,
  Settings,
  Smartphone,
  Sun,
  WifiOff,
} from 'lucide-react-native';
import type { ColorToken } from '../theme/colors';
import { useColor } from './useColor';

// The only file that imports the icon library: swapping packs, or
// replacing one glyph with a custom SVG, happens here.
const ICONS = {
  back: ChevronLeft,
  calendar: Calendar,
  discover: Compass,
  empty: Inbox,
  error: CircleX,
  heart: Heart,
  location: MapPin,
  moon: Moon,
  offline: WifiOff,
  phone: Smartphone,
  search: Search,
  settings: Settings,
  signOut: LogOut,
  sun: Sun,
} as const;

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  size?: number;
  color?: ColorToken;
  filled?: boolean;
}

export function Icon({ name, size = 22, color = 'text', filled }: IconProps) {
  const resolve = useColor();
  const Glyph = ICONS[name];
  return (
    <Glyph
      size={size}
      color={resolve(color)}
      fill={filled ? resolve(color) : 'none'}
    />
  );
}
