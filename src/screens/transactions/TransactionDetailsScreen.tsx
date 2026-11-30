import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppErrorState } from '../../components/feedback/AppFeedback';
import { AmountText } from '../../components/financial/AmountText';
import { MerchantAvatar } from '../../components/financial/MerchantAvatar';
import {
  AppBadge,
  AppButton,
  AppCard,
  AppText,
} from '../../components/ui/AppPrimitives';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useTransactionDetailsScreen } from '../../hooks/transactions/useTransactionDetailsScreen';
import { spacing } from '../../theme/tokens';

export function TransactionDetailsScreen() {
  const screen = useTransactionDetailsScreen();
  if (!screen.transaction) {
    return (
      <AppScreen>
        <AppErrorState
          message="This prototype transaction is unavailable."
          onRetry={screen.onBack}
        />
      </AppScreen>
    );
  }

  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="Transaction details" onBack={screen.onBack} />
        <AppCard style={styles.summary}>
          <AppText variant="label">{screen.transaction.kind}</AppText>
          <AmountText
            paise={screen.transaction.amountPaise}
            tone={
              screen.transaction.kind === 'income' ? 'positive' : 'negative'
            }
            typography="dotMatrix"
          />
          <AppText variant="subtext">{screen.transaction.date}</AppText>
        </AppCard>
        <AppSection title="Payment recipient" variant="heading3">
          <AppText variant="cardTitle">{screen.transaction.merchant}</AppText>
          <AppText variant="bodySmall">{screen.transaction.category}</AppText>
          <AppBadge label={screen.verificationStatus} />
        </AppSection>
        {screen.confirmedMerchant ? (
          <AppSection title="Confirmed merchant" variant="heading3">
            <View style={styles.merchantRow}>
              <MerchantAvatar
                merchantId={screen.confirmedMerchant.id}
                name={screen.confirmedMerchant.displayName}
                category={screen.confirmedMerchant.category}
              />
              <AppText variant="cardTitle">
                {screen.confirmedMerchant.displayName}
              </AppText>
            </View>
          </AppSection>
        ) : null}
        {screen.suggestedMerchant ? (
          <AppSection title="Suggested association" variant="heading3">
            <AppText variant="bodyMedium">
              {screen.suggestedMerchant.displayName}
            </AppText>
            <AppText variant="subtext">
              A suggestion is not a confirmed merchant identity.
            </AppText>
          </AppSection>
        ) : null}
        {screen.verificationFixture ? (
          <AppText variant="subtext">
            Prototype verification fixture is available.
          </AppText>
        ) : null}
        {screen.onVerify ? (
          <AppButton label="Review verification" onPress={screen.onVerify} />
        ) : null}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg },
  merchantRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  summary: { gap: spacing.sm },
});
