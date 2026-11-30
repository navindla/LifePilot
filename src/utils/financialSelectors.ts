import type {
  Budget,
  MerchantPresentationExample,
  Subscription,
  Transaction,
} from '../types/financial';

export type FinancialSummary = {
  income: number;
  expense: number;
  surplus: number;
};
export type DateRange = { start: string; end: string };

function assertSafePaise(value: number, label: string): void {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`${label} must be a safe integer paise value`);
  }
}

function assertSafeTotal(value: number): number {
  assertSafePaise(value, 'Calculated total');
  return value;
}

function timestamp(value: string): number {
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) {
    throw new RangeError(`Invalid transaction timestamp: ${value}`);
  }
  return parsed;
}

/** Recorded expenses include pending and rejected merchant associations; those statuses do not negate a payment. */
export function selectFinancialSummary(
  transactions: readonly Transaction[],
): FinancialSummary {
  const totals = transactions.reduce(
    (value, transaction) => {
      assertSafePaise(
        transaction.amountPaise,
        `Transaction ${transaction.id} amount`,
      );
      if (transaction.kind === 'income') {
        value.income += transaction.amountPaise;
      }
      if (transaction.kind === 'expense') {
        value.expense += transaction.amountPaise;
      }
      return value;
    },
    { income: 0, expense: 0 },
  );
  const income = assertSafeTotal(totals.income);
  const expense = assertSafeTotal(totals.expense);
  return { income, expense, surplus: assertSafeTotal(income - expense) };
}

export function selectTransactionCount(
  transactions: readonly Transaction[],
): number {
  return transactions.length;
}

export function selectTransactionById(
  transactions: readonly Transaction[],
  transactionId: string | undefined,
): Transaction | undefined {
  return transactions.find(transaction => transaction.id === transactionId);
}

export function selectVerificationFixtureByTransactionId(
  fixtures: readonly MerchantPresentationExample[],
  transactionId: string | undefined,
): MerchantPresentationExample | undefined {
  return fixtures.find(fixture => fixture.transactionId === transactionId);
}

export function sortTransactionsByDate(
  transactions: readonly Transaction[],
): Transaction[] {
  return [...transactions].sort((left, right) => {
    const dateDifference = timestamp(right.date) - timestamp(left.date);
    return dateDifference || left.id.localeCompare(right.id);
  });
}

export function selectRecentTransactions(
  transactions: readonly Transaction[],
  limit = 5,
): Transaction[] {
  return sortTransactionsByDate(transactions).slice(0, Math.max(0, limit));
}

/** Inclusive UTC boundaries: timestamps equal to start or end are included. */
export function selectTransactionsInDateRange(
  transactions: readonly Transaction[],
  range: DateRange,
): Transaction[] {
  const start = timestamp(range.start);
  const end = timestamp(range.end);
  if (start > end) {
    return [];
  }
  return transactions.filter(transaction => {
    const value = timestamp(transaction.date);
    return value >= start && value <= end;
  });
}

export function selectTransactionsByCategory(
  transactions: readonly Transaction[],
  category: string,
): Transaction[] {
  return transactions.filter(transaction => transaction.category === category);
}

/** Only confirmed, explicit merchant IDs are considered actual merchant identity. */
export function selectTransactionsByMerchant(
  transactions: readonly Transaction[],
  merchantId: string,
): Transaction[] {
  return transactions.filter(
    transaction =>
      transaction.merchantId === merchantId &&
      transaction.merchantAssociationStatus === 'confirmed',
  );
}

export function selectExpenseTotalsByCategory(
  transactions: readonly Transaction[],
): Readonly<Record<string, number>> {
  const totals: Record<string, number> = {};
  for (const transaction of transactions) {
    if (transaction.kind !== 'expense') {
      continue;
    }
    assertSafePaise(
      transaction.amountPaise,
      `Transaction ${transaction.id} amount`,
    );
    totals[transaction.category] = assertSafeTotal(
      (totals[transaction.category] ?? 0) + transaction.amountPaise,
    );
  }
  return totals;
}

/** Aggregates only explicit, confirmed merchant identities; suggestions never receive merchant spend. */
export function selectConfirmedMerchantExpenseTotals(
  transactions: readonly Transaction[],
): Readonly<Record<string, number>> {
  const totals: Record<string, number> = {};
  for (const transaction of transactions) {
    if (
      transaction.kind !== 'expense' ||
      !transaction.merchantId ||
      transaction.merchantAssociationStatus !== 'confirmed'
    ) {
      continue;
    }
    assertSafePaise(
      transaction.amountPaise,
      `Transaction ${transaction.id} amount`,
    );
    totals[transaction.merchantId] = assertSafeTotal(
      (totals[transaction.merchantId] ?? 0) + transaction.amountPaise,
    );
  }
  return totals;
}

export function selectExpenseTotalForCategory(
  transactions: readonly Transaction[],
  category: string,
): number {
  return selectExpenseTotalsByCategory(transactions)[category] ?? 0;
}

export function selectGroceryExpenseTotal(
  transactions: readonly Transaction[],
): number {
  return selectExpenseTotalForCategory(transactions, 'Groceries');
}

export function selectTransportationExpenseTotal(
  transactions: readonly Transaction[],
): number {
  return selectExpenseTotalForCategory(transactions, 'Transportation');
}

export function selectPendingVerificationCount(
  transactions: readonly Transaction[],
): number {
  return transactions.filter(
    transaction => transaction.merchantAssociationStatus === 'pending',
  ).length;
}

export function selectBudgetRemainingPaise(
  budget: Pick<Budget, 'limitPaise' | 'spentPaise'>,
): number {
  assertSafePaise(budget.limitPaise, 'Budget limit');
  assertSafePaise(budget.spentPaise, 'Budget spent');
  return assertSafeTotal(budget.limitPaise - budget.spentPaise);
}

export function selectBudgetUtilizationPercent(
  budget: Pick<Budget, 'limitPaise' | 'spentPaise'>,
): number {
  assertSafePaise(budget.limitPaise, 'Budget limit');
  assertSafePaise(budget.spentPaise, 'Budget spent');
  return budget.limitPaise === 0
    ? 0
    : (budget.spentPaise / budget.limitPaise) * 100;
}

export function selectBudgetVisualProgress(
  budget: Pick<Budget, 'limitPaise' | 'spentPaise'>,
): number {
  return Math.min(100, Math.max(0, selectBudgetUtilizationPercent(budget)));
}

export function selectActiveSubscriptions(
  subscriptions: readonly Subscription[],
): Subscription[] {
  return subscriptions.filter(subscription => subscription.status === 'active');
}

/** Estimates a monthly cash commitment; it does not create or count transaction expenditure. */
export function selectEstimatedMonthlySubscriptionExpenditure(
  subscriptions: readonly Subscription[],
): number {
  const estimate = selectActiveSubscriptions(subscriptions).reduce(
    (total, subscription) => {
      assertSafePaise(
        subscription.amountPaise,
        `Subscription ${subscription.id} amount`,
      );
      const normalized =
        subscription.frequency === 'weekly'
          ? Math.round((subscription.amountPaise * 52) / 12)
          : subscription.frequency === 'monthly'
          ? subscription.amountPaise
          : subscription.frequency === 'quarterly'
          ? Math.round(subscription.amountPaise / 3)
          : subscription.frequency === 'yearly'
          ? Math.round(subscription.amountPaise / 12)
          : 0;
      return assertSafeTotal(total + normalized);
    },
    0,
  );
  return assertSafeTotal(estimate);
}
