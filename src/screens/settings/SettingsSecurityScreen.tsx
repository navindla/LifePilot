import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppBadge,
  AppButton,
  AppCard,
  AppText,
} from '../../components/ui/AppPrimitives';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useSettingsSecurityScreen } from '../../hooks/settings/useSettingsSecurityScreen';
import { spacing } from '../../theme/tokens';

export function SettingsSecurityScreen() {
  const screen = useSettingsSecurityScreen();
  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="Settings & security" />
        <AppSection title="Appearance" variant="heading3">
          <AppText variant="bodyMedium">
            Select a theme using the existing saved preference.
          </AppText>
          <View style={styles.options}>
            {screen.themeOptions.map(option => (
              <AppButton
                key={option.id}
                label={option.label}
                onPress={option.onPress}
                style={option.selected ? undefined : styles.optionButton}
              />
            ))}
          </View>
        </AppSection>
        <AppSection title="Privacy & security" variant="heading3">
          {screen.unavailableFeatures.map(feature => (
            <AppCard key={feature} style={styles.unavailableCard}>
              <AppBadge label="Planned" />
              <AppText style={styles.flex} variant="bodyMedium">
                {feature}
              </AppText>
            </AppCard>
          ))}
        </AppSection>
        <AppSection title="Application" variant="heading3">
          <AppCard style={styles.applicationCard}>
            <AppText variant="cardTitle">{screen.applicationName}</AppText>
            <AppText variant="subtext">{screen.applicationVersion}</AppText>
            <AppText variant="bodySmall">{screen.prototypeStatus}</AppText>
          </AppCard>
        </AppSection>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  applicationCard: { gap: spacing.xs },
  content: { gap: spacing.lg },
  flex: { flex: 1 },
  options: { gap: spacing.sm },
  optionButton: { opacity: 0.72 },
  unavailableCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
});
