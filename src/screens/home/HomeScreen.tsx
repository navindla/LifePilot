import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppButton, AppText} from '../../components/ui/AppPrimitives';
import {AppHeader} from '../../components/layout/AppHeader';
import {AppScreen} from '../../components/layout/AppScreen';
import {AppSection} from '../../components/layout/AppSection';
import {BalanceCard} from '../../components/financial/BalanceCard';
import {BudgetProgressCard} from '../../components/financial/BudgetProgressCard';
import {ExpenseCard} from '../../components/financial/ExpenseCard';
import {IncomeCard} from '../../components/financial/IncomeCard';
import {IntelligenceCard} from '../../components/financial/IntelligenceCard';
import {TransactionItem} from '../../components/financial/TransactionItem';
import {spacing} from '../../theme/tokens';
import {useHomeScreen} from '../../hooks/home/useHomeScreen';

export function HomeScreen() {
  const screen = useHomeScreen();
  return <AppScreen scrollable><View style={styles.content}><AppHeader title="Financial overview" /><BalanceCard title="Monthly surplus" subtitle="Income minus recorded expenses" paise={screen.monthlySurplusPaise} visible={screen.amountVisible} onToggleVisibility={screen.onToggleAmountVisibility} /><View style={styles.summaryRow}><IncomeCard paise={screen.monthlyIncomePaise} period="This month" /><ExpenseCard paise={screen.monthlyExpensePaise} period="This month" /></View><AppSection title="Recent transactions"><AppText variant="subtext">{`${screen.pendingVerificationCount} payment${screen.pendingVerificationCount === 1 ? '' : 's'} pending verification`}</AppText>{screen.recentTransactions.map(transaction => <TransactionItem key={transaction.id} recipient={transaction.merchant} merchantId={transaction.merchantId} merchantVerified={transaction.verified} category={transaction.category} dateTime={transaction.date} paymentMethod="UPI" amountPaise={transaction.amountPaise} kind={transaction.kind} verification={transaction.verification} onPress={transaction.onPress} />)}<AppButton label="View transactions" onPress={screen.onOpenTransactions} /></AppSection><BudgetProgressCard title={screen.budget.name} spentPaise={screen.budget.spentPaise} limitPaise={screen.budget.limitPaise} remainingPaise={screen.budget.remainingPaise} progressPercent={screen.budget.progressPercent} status={screen.budget.status} /><IntelligenceCard title={screen.insight.title} description={screen.insight.body} category="transportation" actionLabel="Review verification" onAction={screen.onOpenVerification} /></View></AppScreen>;
}
const styles = StyleSheet.create({content: {gap: spacing.xl}, summaryRow: {flexDirection: 'row', gap: spacing.md}});
