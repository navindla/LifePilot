import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppEmptyState } from '../../components/feedback/AppFeedback';
import { AmountText } from '../../components/financial/AmountText';
import { BalanceCard } from '../../components/financial/BalanceCard';
import { MerchantAvatar } from '../../components/financial/MerchantAvatar';
import { TransactionItem } from '../../components/financial/TransactionItem';
import { AppButton, AppCard, AppText } from '../../components/ui/AppPrimitives';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useTransportationIntelligenceScreen } from '../../hooks/transportation/useTransportationIntelligenceScreen';
import { spacing } from '../../theme/tokens';

export function TransportationIntelligenceScreen() {
  const screen = useTransportationIntelligenceScreen();
  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="Transportation intelligence" />
        <BalanceCard
          paise={screen.transportationExpensePaise}
          subtitle={`${
            screen.transportationTransactionCount
          } recorded transportation transaction${
            screen.transportationTransactionCount === 1 ? '' : 's'
          }`}
          title="Transportation expenditure"
        />
        <AppText variant="bodyMedium">{`${
          screen.pendingAssociationCount
        } merchant association${
          screen.pendingAssociationCount === 1 ? '' : 's'
        } pending review`}</AppText>
        <AppSection title="Confirmed merchant spend" variant="heading3">
          {screen.confirmedMerchantBreakdown.length === 0 ? (
            <AppEmptyState
              title="No confirmed transportation merchants"
              message="Pending suggested associations are excluded from this total."
            />
          ) : (
            screen.confirmedMerchantBreakdown.map(item =>
              item.merchant ? (
                <AppCard key={item.merchant.id} style={styles.merchantCard}>
                  <MerchantAvatar
                    merchantId={item.merchant.id}
                    name={item.merchant.displayName}
                    category={item.merchant.category}
                  />
                  <AppText variant="cardTitle">
                    {item.merchant.displayName}
                  </AppText>
                  <AmountText paise={item.amountPaise} tone="negative" />
                </AppCard>
              ) : null,
            )
          )}
        </AppSection>
        <AppSection title="Recent transportation" variant="heading3">
          {screen.recentTransactions.length === 0 ? (
            <AppEmptyState
              title="No transportation transactions"
              message="There are no transportation records in this scenario."
            />
          ) : (
            screen.recentTransactions.map(transaction => (
              <View key={transaction.id} style={styles.transaction}>
                <TransactionItem
                  amountPaise={transaction.amountPaise}
                  category={transaction.category}
                  dateTime={transaction.date}
                  kind={transaction.kind}
                  merchantId={transaction.merchantId}
                  merchantVerified={transaction.verified}
                  onPress={transaction.onPress}
                  paymentMethod="UPI"
                  recipient={transaction.merchant}
                  verification={transaction.verification}
                />
                {transaction.onVerify ? (
                  <AppButton
                    label="Review association"
                    onPress={transaction.onVerify}
                  />
                ) : null}
              </View>
            ))
          )}
        </AppSection>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg },
  merchantCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  transaction: { gap: spacing.sm },
});
