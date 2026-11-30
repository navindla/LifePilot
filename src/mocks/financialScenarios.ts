import type {Budget, Insight, MerchantPresentationExample, Subscription, Transaction} from '../types/financial';
import {budgets, insights, merchantPresentationExamples, subscriptions, transactions} from './financialData';

export type FinancialMockScenario = {
  id:
    | 'normal'
    | 'empty-transactions'
    | 'pending-verification'
    | 'rejected-verification'
    | 'large-financial-amounts'
    | 'zero-budget'
    | 'exceeded-budget'
    | 'no-active-subscriptions'
    | 'missing-merchant-logo'
    | 'unknown-merchant';
  transactions: readonly Transaction[];
  budgets: readonly Budget[];
  subscriptions: readonly Subscription[];
  insights: readonly Insight[];
  verificationFixtures: readonly MerchantPresentationExample[];
  /** Allows future previews to exercise an avatar fallback without changing the merchant registry. */
  merchantAssetAvailability?: Readonly<Record<string, boolean>>;
};

const cloneTransactions = (records: readonly Transaction[]): Transaction[] => records.map(record => ({...record}));
const cloneBudgets = (records: readonly Budget[]): Budget[] => records.map(record => ({...record}));
const cloneSubscriptions = (records: readonly Subscription[]): Subscription[] => records.map(record => ({...record}));
const cloneInsights = (records: readonly Insight[]): Insight[] => records.map(record => ({...record}));
const cloneVerificationFixtures = (records: readonly MerchantPresentationExample[]): MerchantPresentationExample[] => records.map(record => ({...record}));

const scenario = (id: FinancialMockScenario['id'], overrides: Partial<Omit<FinancialMockScenario, 'id'>> = {}): FinancialMockScenario => ({
  id,
  transactions: overrides.transactions ?? cloneTransactions(transactions),
  budgets: overrides.budgets ?? cloneBudgets(budgets),
  subscriptions: overrides.subscriptions ?? cloneSubscriptions(subscriptions),
  insights: overrides.insights ?? cloneInsights(insights),
  verificationFixtures: overrides.verificationFixtures ?? cloneVerificationFixtures(merchantPresentationExamples),
  merchantAssetAvailability: overrides.merchantAssetAvailability,
});

const pendingTransaction = transactions.find(transaction => transaction.id === 'txn-rapido-upi');
const salaryTransaction = transactions.find(transaction => transaction.id === 'txn-salary');

if (!pendingTransaction || !salaryTransaction) {
  throw new Error('Canonical P1 financial fixtures are incomplete');
}

export const financialMockScenarios: Readonly<Record<FinancialMockScenario['id'], FinancialMockScenario>> = {
  normal: scenario('normal'),
  'empty-transactions': scenario('empty-transactions', {transactions: []}),
  'pending-verification': scenario('pending-verification', {transactions: [{...pendingTransaction}]}),
  'rejected-verification': scenario('rejected-verification', {transactions: [{...pendingTransaction, merchantAssociationStatus: 'rejected'}]}),
  'large-financial-amounts': scenario('large-financial-amounts', {transactions: [{...salaryTransaction, amountPaise: 900000000000000}]}),
  'zero-budget': scenario('zero-budget', {budgets: [{...budgets[0], limitPaise: 0, spentPaise: 0}]}),
  'exceeded-budget': scenario('exceeded-budget', {budgets: [{...budgets[0], spentPaise: 900000}]}),
  'no-active-subscriptions': scenario('no-active-subscriptions', {subscriptions: subscriptions.map(subscription => ({...subscription, status: 'paused'}))}),
  'missing-merchant-logo': scenario('missing-merchant-logo', {merchantAssetAvailability: {airtel: false}}),
  'unknown-merchant': scenario('unknown-merchant', {transactions: [{...pendingTransaction, id: 'txn-unknown-merchant', merchant: 'Corner Store', suggestedMerchantId: undefined, merchantAssociationStatus: undefined, verified: false}]}),
};
