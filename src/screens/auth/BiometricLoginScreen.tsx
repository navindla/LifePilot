import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Fingerprint} from 'lucide-react-native';
import {AppButton, AppText} from '../../components/ui/AppPrimitives';
import {AppScreen} from '../../components/layout/AppScreen';
import {spacing} from '../../theme/tokens';
import {useBiometricLoginScreen} from '../../hooks/auth/useBiometricLoginScreen';

export function BiometricLoginScreen() {
  const screen = useBiometricLoginScreen();
  return <AppScreen><View style={styles.content}><AppText variant="heading1">LifePilot</AppText><Fingerprint size={64} /><AppText variant="bodyLarge">Use the prototype biometric action to continue.</AppText><AppText variant="subtext">{screen.status}</AppText>{screen.error ? <AppText variant="bodySmall">{screen.error}</AppText> : null}<AppButton label={screen.isLoading ? 'Authenticating…' : 'Mock biometric login'} onPress={screen.onAuthenticate} disabled={screen.isLoading} /></View></AppScreen>;
}
const styles = StyleSheet.create({content: {flex: 1, justifyContent: 'center', alignItems: 'center', gap: spacing.lg, padding: spacing.lg}});
