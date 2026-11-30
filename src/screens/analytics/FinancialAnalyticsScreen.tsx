import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppEmptyState } from '../../components/feedback/AppFeedback';
import { AmountText } from '../../components/financial/AmountText';
import { BalanceCard } from '../../components/financial/BalanceCard';
import { ExpenseCard } from '../../components/financial/ExpenseCard';
import { IncomeCard } from '../../components/financial/IncomeCard';
import { MerchantAvatar } from '../../components/financial/MerchantAvatar';
import { TransactionItem } from '../../components/financial/TransactionItem';
import { CategoryChip } from '../../components/financial/CategoryChip';
import { AppCard, AppText } from '../../components/ui/AppPrimitives';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useFinancialAnalyticsScreen } from '../../hooks/analytics/useFinancialAnalyticsScreen';
import { spacing } from '../../theme/tokens';

export function FinancialAnalyticsScreen() {
  const screen = useFinancialAnalyticsScreen();
  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="Financial analytics" />
        <View style={styles.filters}>
          {screen.rangeOptions.map(option => (
            <CategoryChip
              key={option.id}
              label={option.label}
              selected={screen.range === option.id}
              onPress={option.onPress}
            />
          ))}
        </View>
        <BalanceCard
          title="Financial surplus"
          subtitle="Income minus recorded expenses, not a bank balance"
          paise={screen.summary.surplus}
        />
        <View style={styles.summaryRow}>
          <IncomeCard paise={screen.summary.income} period="Available dates" />
          <ExpenseCard
            paise={screen.summary.expense}
            period="Available dates"
          />
        </View>
        <AppText variant="subtext">
          {`${screen.transactionCount} recorded transaction${
            screen.transactionCount === 1 ? '' : 's'
          }`}
        </AppText>
        <AppSection title="Expense categories" variant="heading3">
          {screen.categoryTotals.length === 0 ? (
            <AppEmptyState
              title="No recorded expenses"
              message="Category totals appear when expense transactions are available."
            />
          ) : (
            screen.categoryTotals.map(category => (
              <AppCard key={category.category} style={styles.summaryCard}>
                <AppText variant="cardTitle">{category.category}</AppText>
                <AmountText paise={category.amountPaise} tone="negative" />
              </AppCard>
            ))
          )}
        </AppSection>
        <AppSection title="Confirmed merchant spend" variant="heading3">
          {screen.merchantTotals.length === 0 ? (
            <AppText variant="subtext">
              No confirmed merchant expenditure is available.
            </AppText>
          ) : (
            screen.merchantTotals.map(item =>
              item.merchant ? (
                <AppCard key={item.merchant.id} style={styles.merchantCard}>
                  <MerchantAvatar
                    merchantId={item.merchant.id}
                    name={item.merchant.displayName}
                    category={item.merchant.category}
                  />
                  <AppText style={styles.flex} variant="cardTitle">
                    {item.merchant.displayName}
                  </AppText>
                  <AmountText paise={item.amountPaise} tone="negative" />
                </AppCard>
              ) : null,
            )
          )}
        </AppSection>
        <AppSection title="Recent activity" variant="heading3">
          {screen.recentTransactions.length === 0 ? (
            <AppEmptyState
              title="No financial activity"
              message="There are no transactions in this date range."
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
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  flex: { flex: 1 },
  merchantCard: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  summaryCard: { gap: spacing.xs },
  summaryRow: { flexDirection: 'row', gap: spacing.md },
});
