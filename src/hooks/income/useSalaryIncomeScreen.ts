import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { financialRepository } from '../../mocks/financialData';
import type { RootStackParamList } from '../../navigation/types';
import {
  selectFinancialSummary,
  selectRecentTransactions,
  selectTransactionCount,
  selectTransactionsByCategory,
} from '../../utils/financialSelectors';

export function useSalaryIncomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const incomeTransactions = selectTransactionsByCategory(
    financialRepository.transactions,
    'Income',
  );

  return {
    incomeTransactionCount: selectTransactionCount(incomeTransactions),
    otherIncomeAvailable: false,
    recentIncomeTransactions: selectRecentTransactions(incomeTransactions).map(
      transaction => ({
        ...transaction,
        onPress: () =>
          navigation.navigate('TransactionDetails', {
            transactionId: transaction.id,
          }),
        verification:
          transaction.merchantAssociationStatus ??
          (transaction.verified ? 'confirmed' : 'pending'),
      }),
    ),
    salaryClassificationAvailable: false,
    totalIncomePaise: selectFinancialSummary(financialRepository.transactions)
      .income,
  };
}
