import type {MerchantCategory} from './merchant';

export type TransactionKind = 'income' | 'expense' | 'transfer';
export type MerchantAssociationStatus = 'pending' | 'confirmed' | 'rejected';
export type FinancialCategory =
  | 'Income'
  | 'Groceries'
  | 'Transportation'
  | 'Utilities'
  | 'Shopping'
  | 'Food'
  | 'Subscriptions'
  | 'Other';

export type Transaction = {
  id: string;
  title: string;
  date: string;
  amountPaise: number;
  kind: TransactionKind;
  category: FinancialCategory;
  merchant: string;
  verified: boolean;
  /** A logo-backed identity only when the association is confirmed. */
  merchantId?: string;
  suggestedMerchantId?: string;
  merchantAssociationStatus?: MerchantAssociationStatus;
};

export type Budget = {
  id: string;
  name: string;
  limitPaise: number;
  spentPaise: number;
};

export type SubscriptionFrequency = 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'custom';
export type SubscriptionStatus = 'active' | 'paused' | 'cancelled';
export type Subscription = {
  id: string;
  name: string;
  merchant: string;
  merchantId?: string;
  amountPaise: number;
  frequency: SubscriptionFrequency;
  status: SubscriptionStatus;
  nextRenewal?: string;
};

export type Insight = {
  id: string;
  title: string;
  body: string;
  severity: 'info' | 'warning' | 'success';
  relatedTransactionId?: string;
};

export type MerchantPresentationExample = {
  id: string;
  actualRecipient: string;
  merchantId: string;
  category: MerchantCategory;
  associationStatus: MerchantAssociationStatus;
  transactionId?: string;
};
