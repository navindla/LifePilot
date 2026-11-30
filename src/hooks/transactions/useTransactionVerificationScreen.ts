import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { financialRepository } from '../../mocks/financialData';
import type { MerchantAssociationStatus } from '../../types/financial';
import type { RootStackParamList } from '../../navigation/types';
import { resolveMerchant } from '../../utils/merchantResolver';
import {
  selectTransactionById,
  selectVerificationFixtureByTransactionId,
} from '../../utils/financialSelectors';

export function useTransactionVerificationScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route =
    useRoute<RouteProp<RootStackParamList, 'TransactionVerification'>>();
  const transactionId = route.params?.transactionId;
  const transaction = selectTransactionById(
    financialRepository.transactions,
    transactionId,
  );
  const fixture = selectVerificationFixtureByTransactionId(
    financialRepository.verificationFixtures,
    transactionId,
  );
  const [temporaryDecision, setTemporaryDecision] =
    useState<MerchantAssociationStatus>();
  const status =
    temporaryDecision ?? transaction?.merchantAssociationStatus ?? 'pending';
  const suggestedMerchant = transaction?.suggestedMerchantId
    ? resolveMerchant({ merchantId: transaction.suggestedMerchantId })
    : undefined;
  const canDecide = Boolean(transaction && fixture && status === 'pending');

  return {
    fixture,
    onBack: () => navigation.goBack(),
    onConfirm: canDecide ? () => setTemporaryDecision('confirmed') : undefined,
    onReject: canDecide ? () => setTemporaryDecision('rejected') : undefined,
    status,
    suggestedMerchant,
    transaction,
  };
}
