import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {financialRepository} from '../../mocks/financialData';
import type {RootStackParamList} from '../../navigation/types';
import {selectBudgetRemainingPaise, selectBudgetUtilizationPercent, selectFinancialSummary, selectPendingVerificationCount, selectRecentTransactions} from '../../utils/financialSelectors';

export function useHomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [amountVisible, setAmountVisible] = useState(true);
  const summary = selectFinancialSummary(financialRepository.transactions);
  const budget = financialRepository.budgets[0];
  const budgetProgressPercent = selectBudgetUtilizationPercent(budget);
  const budgetRemainingPaise = selectBudgetRemainingPaise(budget);
  const onTransactionPress = (transactionId: string) => navigation.navigate('TransactionDetails', {transactionId});

  return {
    monthlyIncomePaise: summary.income,
    monthlyExpensePaise: summary.expense,
    monthlySurplusPaise: summary.surplus,
    amountVisible,
    onToggleAmountVisibility: () => setAmountVisible(value => !value),
    recentTransactions: selectRecentTransactions(financialRepository.transactions).map(transaction => ({
      ...transaction,
      verification: transaction.merchantAssociationStatus ?? (transaction.verified ? 'confirmed' : 'pending'),
      onPress: () => onTransactionPress(transaction.id),
    })),
    pendingVerificationCount: selectPendingVerificationCount(financialRepository.transactions),
    budget: {
      ...budget,
      remainingPaise: budgetRemainingPaise,
      progressPercent: budgetProgressPercent,
      status: budgetProgressPercent >= 100 ? 'reached' as const : budgetProgressPercent >= 80 ? 'approaching-limit' as const : 'within-budget' as const,
    },
    insight: financialRepository.insights[0],
    onOpenTransactions: () => navigation.navigate('Main', {screen: 'Transactions'}),
    onOpenVerification: () => navigation.navigate('TransactionVerification', {transactionId: 'txn-rapido-upi'}),
  };
}
