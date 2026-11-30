import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {financialRepository} from '../../mocks/financialData';
import type {RootStackParamList} from '../../navigation/types';
import {sortTransactionsByDate} from '../../utils/financialSelectors';

type TransactionFilter = 'all' | 'income' | 'expenses' | 'pending';

export function useTransactionsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [filter, setFilter] = useState<TransactionFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTransactions = sortTransactionsByDate(financialRepository.transactions)
    .filter(transaction => filter === 'all' || (filter === 'income' && transaction.kind === 'income') || (filter === 'expenses' && transaction.kind === 'expense') || (filter === 'pending' && transaction.merchantAssociationStatus === 'pending'))
    .filter(transaction => !normalizedQuery || transaction.title.toLowerCase().includes(normalizedQuery) || transaction.merchant.toLowerCase().includes(normalizedQuery))
    .map(transaction => ({
      ...transaction,
      verification: transaction.merchantAssociationStatus ?? (transaction.verified ? 'confirmed' : 'pending'),
      onPress: () => navigation.navigate('TransactionDetails', {transactionId: transaction.id}),
      onVerify: transaction.merchantAssociationStatus === 'pending' ? () => navigation.navigate('TransactionVerification', {transactionId: transaction.id}) : undefined,
    }));

  return {
    filter,
    filterOptions: [
      {id: 'all' as const, label: 'All', onPress: () => setFilter('all')},
      {id: 'income' as const, label: 'Income', onPress: () => setFilter('income')},
      {id: 'expenses' as const, label: 'Expenses', onPress: () => setFilter('expenses')},
      {id: 'pending' as const, label: 'Pending', onPress: () => setFilter('pending')},
    ],
    searchQuery,
    onSearchChange: setSearchQuery,
    transactions: filteredTransactions,
  };
}
