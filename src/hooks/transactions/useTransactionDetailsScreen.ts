import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { financialRepository } from '../../mocks/financialData';
import type { RootStackParamList } from '../../navigation/types';
import { resolveMerchant } from '../../utils/merchantResolver';
import {
  selectTransactionById,
  selectVerificationFixtureByTransactionId,
} from '../../utils/financialSelectors';

export function useTransactionDetailsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'TransactionDetails'>>();
  const transactionId = route.params?.transactionId;
  const transaction = selectTransactionById(
    financialRepository.transactions,
    transactionId,
  );
  const verificationFixture = selectVerificationFixtureByTransactionId(
    financialRepository.verificationFixtures,
    transactionId,
  );
  const verificationStatus =
    transaction?.merchantAssociationStatus ??
    (transaction?.verified ? 'confirmed' : 'pending');
  const confirmedMerchant =
    transaction?.merchantId && verificationStatus === 'confirmed'
      ? resolveMerchant({ merchantId: transaction.merchantId })
      : undefined;
  const suggestedMerchant = transaction?.suggestedMerchantId
    ? resolveMerchant({ merchantId: transaction.suggestedMerchantId })
    : undefined;

  return {
    confirmedMerchant,
    onBack: () => navigation.goBack(),
    onVerify:
      transaction?.merchantAssociationStatus === 'pending'
        ? () =>
            navigation.navigate('TransactionVerification', {
              transactionId: transaction.id,
            })
        : undefined,
    suggestedMerchant,
    transaction,
    verificationFixture,
    verificationStatus,
  };
}
