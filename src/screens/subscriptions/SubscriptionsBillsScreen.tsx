import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppEmptyState } from '../../components/feedback/AppFeedback';
import { AmountText } from '../../components/financial/AmountText';
import { SubscriptionCard } from '../../components/financial/SubscriptionCard';
import { BalanceCard } from '../../components/financial/BalanceCard';
import { AppText } from '../../components/ui/AppPrimitives';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useSubscriptionsBillsScreen } from '../../hooks/subscriptions/useSubscriptionsBillsScreen';
import { spacing } from '../../theme/tokens';

export function SubscriptionsBillsScreen() {
  const screen = useSubscriptionsBillsScreen();
  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="Subscriptions & bills" />
        <BalanceCard
          title="Estimated monthly commitment"
          subtitle={`${screen.activeCount} active subscription${
            screen.activeCount === 1 ? '' : 's'
          }`}
          paise={screen.estimatedMonthlyPaise}
        />
        <AppText variant="subtext">
          This estimate is not recorded transaction expenditure.
        </AppText>
        <AppSection title="Active" variant="heading3">
          {screen.activeSubscriptions.length === 0 ? (
            <AppEmptyState
              title="No active subscriptions"
              message="This scenario has no active recurring commitments."
            />
          ) : (
            screen.activeSubscriptions.map(subscription => (
              <SubscriptionCard
                key={subscription.id}
                amountPaise={subscription.amountPaise}
                frequency={subscription.frequency}
                merchantId={subscription.merchantId}
                merchantName={subscription.merchant}
                merchantVerified={Boolean(subscription.merchantId)}
                name={subscription.name}
                nextRenewal={subscription.nextRenewal}
                status={subscription.status}
              />
            ))
          )}
        </AppSection>
        <AppSection title="Paused" variant="heading3">
          {screen.pausedSubscriptions.length === 0 ? (
            <AppText variant="subtext">No paused subscriptions.</AppText>
          ) : (
            screen.pausedSubscriptions.map(subscription => (
              <SubscriptionCard
                key={subscription.id}
                amountPaise={subscription.amountPaise}
                frequency={subscription.frequency}
                merchantId={subscription.merchantId}
                merchantName={subscription.merchant}
                merchantVerified={Boolean(subscription.merchantId)}
                name={subscription.name}
                nextRenewal={subscription.nextRenewal}
                status={subscription.status}
              />
            ))
          )}
        </AppSection>
        <AppSection title="Cancelled" variant="heading3">
          {screen.cancelledSubscriptions.length === 0 ? (
            <AppText variant="subtext">No cancelled subscriptions.</AppText>
          ) : (
            screen.cancelledSubscriptions.map(subscription => (
              <SubscriptionCard
                key={subscription.id}
                amountPaise={subscription.amountPaise}
                frequency={subscription.frequency}
                merchantId={subscription.merchantId}
                merchantName={subscription.merchant}
                merchantVerified={Boolean(subscription.merchantId)}
                name={subscription.name}
                nextRenewal={subscription.nextRenewal}
                status={subscription.status}
              />
            ))
          )}
        </AppSection>
        <AmountText paise={screen.estimatedMonthlyPaise} tone="negative" />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg },
});
