import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { financialRepository } from '../../mocks/financialData';
import type { RootStackParamList } from '../../navigation/types';
import {
  selectConfirmedMerchantExpenseTotals,
  selectPendingVerificationCount,
  selectRecentTransactions,
  selectTransactionCount,
  selectTransactionsByCategory,
  selectTransportationExpenseTotal,
} from '../../utils/financialSelectors';

export function useTransportationIntelligenceScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const transportationTransactions = selectTransactionsByCategory(
    financialRepository.transactions,
    'Transportation',
  );
  const merchantTotals = selectConfirmedMerchantExpenseTotals(
    transportationTransactions,
  );

  return {
    confirmedMerchantBreakdown: Object.entries(merchantTotals).map(
      ([merchantId, amountPaise]) => ({
        amountPaise,
        merchant: financialRepository.merchants.find(
          item => item.id === merchantId,
        ),
      }),
    ),
    pendingAssociationCount: selectPendingVerificationCount(
      transportationTransactions,
    ),
    recentTransactions: selectRecentTransactions(
      transportationTransactions,
    ).map(transaction => ({
      ...transaction,
      onPress: () =>
        navigation.navigate('TransactionDetails', {
          transactionId: transaction.id,
        }),
      onVerify:
        transaction.merchantAssociationStatus === 'pending'
          ? () =>
              navigation.navigate('TransactionVerification', {
                transactionId: transaction.id,
              })
          : undefined,
      verification:
        transaction.merchantAssociationStatus ??
        (transaction.verified ? 'confirmed' : 'pending'),
    })),
    transportationExpensePaise: selectTransportationExpenseTotal(
      financialRepository.transactions,
    ),
    transportationTransactionCount: selectTransactionCount(
      transportationTransactions,
    ),
  };
}
