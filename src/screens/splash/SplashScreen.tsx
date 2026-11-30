import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {AppText} from '../../components/ui/AppPrimitives';
import {AppScreen} from '../../components/layout/AppScreen';
import {spacing} from '../../theme/tokens';
import {useSplashScreen} from '../../hooks/splash/useSplashScreen';

export function SplashScreen() {
  const screen = useSplashScreen();
  return <AppScreen><View style={styles.content}><AppText variant="display">LifePilot</AppText><ActivityIndicator accessibilityLabel="Initializing LifePilot" animating={screen.isInitializing} /><AppText variant="bodyMedium">{screen.status}</AppText></View></AppScreen>;
}
const styles = StyleSheet.create({content: {flex: 1, justifyContent: 'center', alignItems: 'center', gap: spacing.lg, padding: spacing.lg}});
