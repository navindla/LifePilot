import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { financialRepository } from '../../mocks/financialData';
import type { RootStackParamList } from '../../navigation/types';
import { selectTransactionById } from '../../utils/financialSelectors';

export function useLifePilotIntelligenceScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const verificationOpportunities = financialRepository.verificationFixtures
    .filter(fixture => fixture.associationStatus === 'pending')
    .map(fixture => {
      const transaction = selectTransactionById(
        financialRepository.transactions,
        fixture.transactionId,
      );
      return transaction
        ? {
            fixture,
            transaction,
            onReview: () =>
              navigation.navigate('TransactionVerification', {
                transactionId: transaction.id,
              }),
          }
        : undefined;
    })
    .filter(
      (opportunity): opportunity is NonNullable<typeof opportunity> =>
        opportunity !== undefined,
    );

  return {
    insights: financialRepository.insights.map(insight => {
      const transaction = selectTransactionById(
        financialRepository.transactions,
        insight.relatedTransactionId,
      );
      return {
        ...insight,
        relatedTransaction: transaction,
        onOpen: transaction
          ? () =>
              navigation.navigate('TransactionDetails', {
                transactionId: transaction.id,
              })
          : undefined,
      };
    }),
    verificationOpportunities,
  };
}
