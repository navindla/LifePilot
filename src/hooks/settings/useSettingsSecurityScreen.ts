import { useTheme } from '../../theme/ThemeProvider';
import type { ThemeMode } from '../../theme/tokens';

export function useSettingsSecurityScreen() {
  const { mode, setMode } = useTheme();

  return {
    mode,
    themeOptions: (['light', 'dark', 'system'] as const).map(option => ({
      id: option,
      label: option[0].toUpperCase() + option.slice(1),
      selected: mode === option,
      onPress: () => setMode(option),
    })),
    applicationName: 'LifePilot',
    applicationVersion: 'Unavailable in prototype',
    prototypeStatus: 'Prototype foundation — local mock data only',
    unavailableFeatures: [
      'Biometric authentication is not implemented.',
      'Notification and permission access are not requested.',
      'Local financial data management is not available.',
    ],
  } satisfies {
    mode: ThemeMode;
    themeOptions: readonly {
      id: ThemeMode;
      label: string;
      selected: boolean;
      onPress: () => void;
    }[];
    applicationName: string;
    applicationVersion: string;
    prototypeStatus: string;
    unavailableFeatures: readonly string[];
  };
}
