import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { financialRepository } from '../../mocks/financialData';
import type { RootStackParamList } from '../../navigation/types';
import {
  selectConfirmedMerchantExpenseTotals,
  selectExpenseTotalsByCategory,
  selectFinancialSummary,
  selectRecentTransactions,
  selectTransactionCount,
  selectTransactionsInDateRange,
} from '../../utils/financialSelectors';

type AnalyticsRange = 'all' | 'november-2026';

const novemberRange = { start: '2026-11-01', end: '2026-11-30' };

export function useFinancialAnalyticsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [range, setRange] = useState<AnalyticsRange>('all');
  const transactions =
    range === 'all'
      ? financialRepository.transactions
      : selectTransactionsInDateRange(
          financialRepository.transactions,
          novemberRange,
        );
  const merchantTotals = selectConfirmedMerchantExpenseTotals(transactions);

  return {
    range,
    rangeOptions: [
      {
        id: 'all' as const,
        label: 'All available',
        onPress: () => setRange('all'),
      },
      {
        id: 'november-2026' as const,
        label: 'Nov 2026',
        onPress: () => setRange('november-2026'),
      },
    ],
    summary: selectFinancialSummary(transactions),
    transactionCount: selectTransactionCount(transactions),
    categoryTotals: Object.entries(
      selectExpenseTotalsByCategory(transactions),
    ).map(([category, amountPaise]) => ({ category, amountPaise })),
    merchantTotals: Object.entries(merchantTotals).map(
      ([merchantId, amountPaise]) => ({
        amountPaise,
        merchant: financialRepository.merchants.find(
          merchant => merchant.id === merchantId,
        ),
      }),
    ),
    recentTransactions: selectRecentTransactions(transactions).map(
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
