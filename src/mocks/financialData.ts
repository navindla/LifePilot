import type {
  Budget,
  Insight,
  MerchantPresentationExample,
  Subscription,
  Transaction,
} from '../types/financial';
import {merchants} from '../constants/merchants';
import {selectFinancialSummary} from '../utils/financialSelectors';
import {assertValidFinancialRepository} from '../utils/financialValidation';

export const transactions: Transaction[] = [
  {
    id: 'txn-rapido-upi', title: 'UPI payment to R. Kumar', date: '2026-11-27',
    amountPaise: 18400, kind: 'expense', category: 'Transportation', merchant: 'R. Kumar',
    verified: false, suggestedMerchantId: 'rapido', merchantAssociationStatus: 'pending',
  },
  {
    id: 'txn-salary', title: 'November salary', date: '2026-11-01', amountPaise: 8500000,
    kind: 'income', category: 'Income', merchant: 'Acme India', verified: true,
  },
  {
    id: 'txn-groceries', title: 'BigBasket groceries', date: '2026-11-25', amountPaise: 214500,
    kind: 'expense', category: 'Groceries', merchant: 'BigBasket', verified: true,
    merchantId: 'bigbasket', merchantAssociationStatus: 'confirmed',
  },
];

/** Presentation fixtures, not additional financial transactions. */
export const merchantPresentationExamples: MerchantPresentationExample[] = [
  {id: 'rapido-confirmed', actualRecipient: 'Rapido', merchantId: 'rapido', category: 'transportation', associationStatus: 'confirmed'},
  {id: 'rapido-pending-captain', actualRecipient: 'R. Kumar', merchantId: 'rapido', category: 'transportation', associationStatus: 'pending', transactionId: 'txn-rapido-upi'},
  {id: 'rapido-rejected-captain', actualRecipient: 'R. Kumar', merchantId: 'rapido', category: 'transportation', associationStatus: 'rejected'},
];

export const budgets: Budget[] = [{id: 'budget-groceries', name: 'Groceries', limitPaise: 800000, spentPaise: 214500}];
export const subscriptions: Subscription[] = [{id: 'subscription-airtel', name: 'Airtel prepaid', merchant: 'Airtel', merchantId: 'airtel', amountPaise: 59900, frequency: 'monthly', status: 'active', nextRenewal: '2026-12-01'}];
export const insights: Insight[] = [{id: 'insight-rapido', title: 'Verify a Rapido payment', body: 'A direct UPI payment may match a recent ride.', severity: 'warning', relatedTransactionId: 'txn-rapido-upi'}];

/** Canonical summary derived only from recorded transactions. Pending association status does not remove a payment. */
export const summary = selectFinancialSummary(transactions);

/** Read-only repository views derive related records from the canonical arrays without duplicating transactions. */
export const financialRepository = {
  transactions,
  budgets,
  subscriptions,
  merchants,
  verificationFixtures: merchantPresentationExamples,
  insights,
  groceryTransactions: transactions.filter(transaction => transaction.category === 'Groceries'),
  transportationTransactions: transactions.filter(transaction => transaction.category === 'Transportation'),
} as const;

assertValidFinancialRepository({...financialRepository, merchantIds: new Set(merchants.map(merchant => merchant.id))});
