import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { financialRepository } from '../../mocks/financialData';
import type { RootStackParamList } from '../../navigation/types';
import type { BudgetStatus } from '../../components/financial/BudgetProgressCard';
import {
  selectBudgetRemainingPaise,
  selectBudgetUtilizationPercent,
  selectConfirmedMerchantExpenseTotals,
  selectGroceryExpenseTotal,
  selectRecentTransactions,
  selectTransactionCount,
  selectTransactionsByCategory,
} from '../../utils/financialSelectors';

export function useGroceryIntelligenceScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const groceryTransactions = selectTransactionsByCategory(
    financialRepository.transactions,
    'Groceries',
  );
  const budget = financialRepository.budgets.find(
    item => item.name === 'Groceries',
  );
  const merchantTotals =
    selectConfirmedMerchantExpenseTotals(groceryTransactions);
  const budgetPresentation = budget
    ? (() => {
        const progressPercent = selectBudgetUtilizationPercent(budget);
        const status: BudgetStatus =
          budget.limitPaise <= 0
            ? 'not-configured'
            : progressPercent > 100
            ? 'over-budget'
            : progressPercent === 100
            ? 'reached'
            : progressPercent >= 80
            ? 'approaching-limit'
            : 'within-budget';
        return {
          ...budget,
          progressPercent,
          remainingPaise: selectBudgetRemainingPaise(budget),
          status,
        };
      })()
    : undefined;

  return {
    budget: budgetPresentation,
    groceryExpensePaise: selectGroceryExpenseTotal(
      financialRepository.transactions,
    ),
    groceryTransactionCount: selectTransactionCount(groceryTransactions),
    merchantBreakdown: Object.entries(merchantTotals).map(
      ([merchantId, amountPaise]) => ({
        amountPaise,
        merchant: financialRepository.merchants.find(
          item => item.id === merchantId,
        ),
      }),
    ),
    recentTransactions: selectRecentTransactions(groceryTransactions).map(
      transaction => ({
        ...transaction,
        verification:
          transaction.merchantAssociationStatus ??
          (transaction.verified ? 'confirmed' : 'pending'),
        onPress: () =>
          navigation.navigate('TransactionDetails', {
            transactionId: transaction.id,
          }),
      }),
    ),
  };
}
