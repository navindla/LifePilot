import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppButton, AppText} from '../../components/ui/AppPrimitives';
import {AppScreen} from '../../components/layout/AppScreen';
import {CategoryChip} from '../../components/financial/CategoryChip';
import {spacing} from '../../theme/tokens';
import {useInitialSetupScreen} from '../../hooks/setup/useInitialSetupScreen';

export function InitialSetupScreen() {
  const screen = useInitialSetupScreen();
  return <AppScreen><View style={styles.content}><AppText variant="heading1">Welcome to LifePilot</AppText><AppText variant="bodyMedium">Choose how you would like to explore this prototype. No permissions or financial credentials are requested.</AppText><View style={styles.options}>{screen.options.map(option => <CategoryChip key={option.id} label={option.label} selected={screen.selectedOption === option.id} onPress={option.onPress} />)}</View><AppButton label="Continue" onPress={screen.onContinue} /></View></AppScreen>;
}
const styles = StyleSheet.create({content: {flex: 1, gap: spacing.lg, padding: spacing.lg}, options: {gap: spacing.sm}});
