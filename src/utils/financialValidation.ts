import type {Budget, Insight, MerchantPresentationExample, Subscription, Transaction} from '../types/financial';

const transactionKinds = new Set(['income', 'expense', 'transfer']);
const associationStatuses = new Set(['pending', 'confirmed', 'rejected']);
const subscriptionFrequencies = new Set(['weekly', 'monthly', 'quarterly', 'yearly', 'custom']);
const subscriptionStatuses = new Set(['active', 'paused', 'cancelled']);
const categories = new Set(['Income', 'Groceries', 'Transportation', 'Utilities', 'Shopping', 'Food', 'Subscriptions', 'Other']);

export class FinancialDataValidationError extends Error {}

export function assertValidPaise(value: number, label: string): void {
  if (!Number.isSafeInteger(value)) {
    throw new FinancialDataValidationError(`${label} must be a finite, safe integer paise value`);
  }
}

function assertUniqueIds(records: readonly {id: string}[], label: string): void {
  const ids = new Set<string>();
  for (const record of records) {
    if (!record.id || ids.has(record.id)) {
      throw new FinancialDataValidationError(`${label} identifiers must be unique and non-empty`);
    }
    ids.add(record.id);
  }
}

function assertTimestamp(value: string, label: string): void {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) {
    throw new FinancialDataValidationError(`${label} must be a valid ISO date or timestamp`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const calendarDate = new Date(Date.UTC(year, month - 1, day));
  if (calendarDate.getUTCFullYear() !== year || calendarDate.getUTCMonth() !== month - 1 || calendarDate.getUTCDate() !== day) {
    throw new FinancialDataValidationError(`${label} must have a valid calendar date`);
  }
}

export type FinancialRepositoryValidationInput = {
  transactions: readonly Transaction[];
  budgets: readonly Budget[];
  subscriptions: readonly Subscription[];
  insights: readonly Insight[];
  verificationFixtures: readonly MerchantPresentationExample[];
  merchantIds: ReadonlySet<string>;
};

export function assertValidFinancialRepository(input: FinancialRepositoryValidationInput): void {
  assertUniqueIds(input.transactions, 'Transaction');
  assertUniqueIds(input.budgets, 'Budget');
  assertUniqueIds(input.subscriptions, 'Subscription');
  assertUniqueIds(input.insights, 'Insight');
  assertUniqueIds(input.verificationFixtures, 'Verification fixture');
  const transactionIds = new Set(input.transactions.map(transaction => transaction.id));

  for (const transaction of input.transactions) {
    assertValidPaise(transaction.amountPaise, `Transaction ${transaction.id} amount`);
    assertTimestamp(transaction.date, `Transaction ${transaction.id} date`);
    if (!transactionKinds.has(transaction.kind) || !categories.has(transaction.category)) {
      throw new FinancialDataValidationError(`Transaction ${transaction.id} has an invalid kind or category`);
    }
    if (transaction.merchantAssociationStatus && !associationStatuses.has(transaction.merchantAssociationStatus)) {
      throw new FinancialDataValidationError(`Transaction ${transaction.id} has an invalid association status`);
    }
    for (const merchantId of [transaction.merchantId, transaction.suggestedMerchantId]) {
      if (merchantId && !input.merchantIds.has(merchantId)) {
        throw new FinancialDataValidationError(`Transaction ${transaction.id} references an unknown merchant`);
      }
    }
    if (transaction.merchantId && (!transaction.verified || transaction.merchantAssociationStatus !== 'confirmed')) {
      throw new FinancialDataValidationError(`Transaction ${transaction.id} has an unconfirmed merchant identity`);
    }
  }

  for (const budget of input.budgets) {
    assertValidPaise(budget.limitPaise, `Budget ${budget.id} limit`);
    assertValidPaise(budget.spentPaise, `Budget ${budget.id} spent`);
    if (budget.limitPaise < 0 || budget.spentPaise < 0) {
      throw new FinancialDataValidationError(`Budget ${budget.id} cannot have negative values`);
    }
  }
  for (const subscription of input.subscriptions) {
    assertValidPaise(subscription.amountPaise, `Subscription ${subscription.id} amount`);
    if (subscription.amountPaise < 0 || !subscriptionFrequencies.has(subscription.frequency) || !subscriptionStatuses.has(subscription.status)) {
      throw new FinancialDataValidationError(`Subscription ${subscription.id} has invalid values`);
    }
    if (subscription.merchantId && !input.merchantIds.has(subscription.merchantId)) {
      throw new FinancialDataValidationError(`Subscription ${subscription.id} references an unknown merchant`);
    }
  }
  for (const insight of input.insights) {
    if (insight.relatedTransactionId && !transactionIds.has(insight.relatedTransactionId)) {
      throw new FinancialDataValidationError(`Insight ${insight.id} references an unknown transaction`);
    }
  }
  for (const fixture of input.verificationFixtures) {
    if (!input.merchantIds.has(fixture.merchantId) || !associationStatuses.has(fixture.associationStatus)) {
      throw new FinancialDataValidationError(`Verification fixture ${fixture.id} is invalid`);
    }
    if (fixture.transactionId && !transactionIds.has(fixture.transactionId)) {
      throw new FinancialDataValidationError(`Verification fixture ${fixture.id} references an unknown transaction`);
    }
  }
}
