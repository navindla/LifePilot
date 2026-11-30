import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppEmptyState } from '../../components/feedback/AppFeedback';
import { AmountText } from '../../components/financial/AmountText';
import { BalanceCard } from '../../components/financial/BalanceCard';
import { BudgetProgressCard } from '../../components/financial/BudgetProgressCard';
import { MerchantAvatar } from '../../components/financial/MerchantAvatar';
import { TransactionItem } from '../../components/financial/TransactionItem';
import { AppCard, AppText } from '../../components/ui/AppPrimitives';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useGroceryIntelligenceScreen } from '../../hooks/grocery/useGroceryIntelligenceScreen';
import { spacing } from '../../theme/tokens';

export function GroceryIntelligenceScreen() {
  const screen = useGroceryIntelligenceScreen();
  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="Grocery intelligence" />
        <BalanceCard
          paise={screen.groceryExpensePaise}
          subtitle={`${
            screen.groceryTransactionCount
          } recorded grocery transaction${
            screen.groceryTransactionCount === 1 ? '' : 's'
          }`}
          title="Grocery expenditure"
        />
        {screen.budget ? (
          <BudgetProgressCard
            limitPaise={screen.budget.limitPaise}
            progressPercent={screen.budget.progressPercent}
            remainingPaise={screen.budget.remainingPaise}
            spentPaise={screen.budget.spentPaise}
            status={screen.budget.status}
            title={screen.budget.name}
          />
        ) : (
          <AppEmptyState
            title="No grocery budget"
            message="No configured grocery budget is available in this prototype scenario."
          />
        )}
        <AppSection title="Confirmed merchant spend" variant="heading3">
          {screen.merchantBreakdown.length === 0 ? (
            <AppEmptyState
              title="No confirmed merchants"
              message="Suggested or unknown merchants are not included here."
            />
          ) : (
            screen.merchantBreakdown.map(item =>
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
        <AppSection title="Recent groceries" variant="heading3">
          {screen.recentTransactions.length === 0 ? (
            <AppEmptyState
              title="No grocery transactions"
              message="There are no grocery records in this scenario."
            />
          ) : (
            screen.recentTransactions.map(transaction => (
              <TransactionItem
                key={transaction.id}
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
});
