import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppEmptyState } from '../../components/feedback/AppFeedback';
import { IncomeCard } from '../../components/financial/IncomeCard';
import { TransactionItem } from '../../components/financial/TransactionItem';
import { AppText } from '../../components/ui/AppPrimitives';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useSalaryIncomeScreen } from '../../hooks/income/useSalaryIncomeScreen';
import { spacing } from '../../theme/tokens';

export function SalaryIncomeScreen() {
  const screen = useSalaryIncomeScreen();
  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="Salary and income" />
        <IncomeCard paise={screen.totalIncomePaise} period="Recorded income" />
        <AppText variant="bodyMedium">{`${
          screen.incomeTransactionCount
        } income transaction${
          screen.incomeTransactionCount === 1 ? '' : 's'
        } recorded`}</AppText>
        {!screen.salaryClassificationAvailable ||
        !screen.otherIncomeAvailable ? (
          <AppText variant="subtext">
            Income subtype metadata is unavailable in the canonical prototype
            data.
          </AppText>
        ) : null}
        <AppSection title="Recent income" variant="heading3">
          {screen.recentIncomeTransactions.length === 0 ? (
            <AppEmptyState
              title="No income transactions"
              message="No recorded income is available in this scenario."
            />
          ) : (
            screen.recentIncomeTransactions.map(transaction => (
              <TransactionItem
                key={transaction.id}
                amountPaise={transaction.amountPaise}
                category={transaction.category}
                dateTime={transaction.date}
                kind={transaction.kind}
                merchantId={transaction.merchantId}
                merchantVerified={transaction.verified}
                onPress={transaction.onPress}
                paymentMethod="Recorded income"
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

const styles = StyleSheet.create({ content: { gap: spacing.lg } });
