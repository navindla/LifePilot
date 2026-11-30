import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppInput} from '../../components/ui/AppPrimitives';
import {AppEmptyState} from '../../components/feedback/AppFeedback';
import {AppHeader} from '../../components/layout/AppHeader';
import {AppScreen} from '../../components/layout/AppScreen';
import {AppSection} from '../../components/layout/AppSection';
import {CategoryChip} from '../../components/financial/CategoryChip';
import {TransactionItem} from '../../components/financial/TransactionItem';
import {spacing} from '../../theme/tokens';
import {useTransactionsScreen} from '../../hooks/transactions/useTransactionsScreen';

export function TransactionsScreen() {
  const screen = useTransactionsScreen();
  return <AppScreen scrollable><View style={styles.content}><AppHeader title="Transactions" /><AppInput placeholder="Search transactions" value={screen.searchQuery} onChangeText={screen.onSearchChange} /><View style={styles.filters}>{screen.filterOptions.map(option => <CategoryChip key={option.id} label={option.label} selected={screen.filter === option.id} onPress={option.onPress} />)}</View><AppSection title="Activity" variant="heading3">{screen.transactions.length === 0 ? <AppEmptyState title="No transactions" message="Try another prototype filter or search term." /> : screen.transactions.map(transaction => <TransactionItem key={transaction.id} recipient={transaction.merchant} merchantId={transaction.merchantId} merchantVerified={transaction.verified} category={transaction.category} dateTime={transaction.date} paymentMethod="UPI" amountPaise={transaction.amountPaise} kind={transaction.kind} verification={transaction.verification} showChevron onPress={transaction.onPress} />)}</AppSection></View></AppScreen>;
}
const styles = StyleSheet.create({content: {gap: spacing.lg}, filters: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm}});
