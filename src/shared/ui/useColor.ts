import { useColorScheme } from 'nativewind';
import { type ColorToken, colors } from '../theme/colors';

/**
 * For props that take a color string rather than a className (icon
 * color, ActivityIndicator, placeholderTextColor). Reads the generated
 * mirror of global.css, so the value can't drift from the class.
 */
export function useColor(): (token: ColorToken) => string {
  const { colorScheme } = useColorScheme();
  const palette = colors[colorScheme === 'dark' ? 'dark' : 'light'];
  return (token) => palette[token];
}
