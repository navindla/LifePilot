import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppErrorState } from '../../components/feedback/AppFeedback';
import { VerificationCard } from '../../components/financial/VerificationCard';
import { AppText } from '../../components/ui/AppPrimitives';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useTransactionVerificationScreen } from '../../hooks/transactions/useTransactionVerificationScreen';
import { spacing } from '../../theme/tokens';

export function TransactionVerificationScreen() {
  const screen = useTransactionVerificationScreen();
  if (!screen.transaction || !screen.fixture) {
    return (
      <AppScreen>
        <AppErrorState
          message="No prototype verification fixture is available for this transaction."
          onRetry={screen.onBack}
        />
      </AppScreen>
    );
  }

  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="Verify transaction" onBack={screen.onBack} />
        <VerificationCard
          amountPaise={screen.transaction.amountPaise}
          onReject={screen.onReject}
          onVerify={screen.onConfirm}
          recipient={screen.transaction.merchant}
          reason="Prototype merchant association review"
          status={screen.status}
          suggestedCategory={screen.transaction.category}
          suggestedMerchant={screen.suggestedMerchant?.displayName}
          verifiedMerchantId={
            screen.status === 'confirmed'
              ? screen.suggestedMerchant?.id
              : undefined
          }
        />
        <AppSection title="Available evidence" variant="heading3">
          <AppText variant="bodyMedium">
            Prototype verification fixture available.
          </AppText>
          <AppText variant="subtext">
            The actual payment recipient remains unchanged.
          </AppText>
        </AppSection>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({ content: { gap: spacing.lg } });
