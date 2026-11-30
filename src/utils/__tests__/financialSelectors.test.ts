import {
  budgets,
  subscriptions,
  transactions,
} from '../../mocks/financialData';
import {
  selectActiveSubscriptions,
  selectBudgetRemainingPaise,
  selectBudgetUtilizationPercent,
  selectBudgetVisualProgress,
  selectConfirmedMerchantExpenseTotals,
  selectEstimatedMonthlySubscriptionExpenditure,
  selectExpenseTotalsByCategory,
  selectFinancialSummary,
  selectGroceryExpenseTotal,
  selectPendingVerificationCount,
  selectRecentTransactions,
  selectTransactionCount,
  selectTransactionById,
  selectTransactionsByMerchant,
  selectTransactionsInDateRange,
  selectTransportationExpenseTotal,
  selectVerificationFixtureByTransactionId,
  sortTransactionsByDate,
} from '../financialSelectors';

describe('financial selectors', () => {
  it('derives canonical totals without duplicate subscription or fixture counting', () => {
    expect(selectFinancialSummary(transactions)).toEqual({
      income: 8500000,
      expense: 232900,
      surplus: 8267100,
    });
    expect(selectTransactionCount(transactions)).toBe(3);
  });

  it('handles empty datasets and returns immutable sorted results', () => {
    expect(selectFinancialSummary([])).toEqual({
      income: 0,
      expense: 0,
      surplus: 0,
    });
    expect(selectRecentTransactions([])).toEqual([]);
    const source = [...transactions];
    const sorted = sortTransactionsByDate(source);
    expect(source).toEqual(transactions);
    expect(sorted.map(transaction => transaction.id)).toEqual([
      'txn-rapido-upi',
      'txn-groceries',
      'txn-salary',
    ]);
  });

  it('uses inclusive date boundaries and deterministic ID ordering for matching timestamps', () => {
    expect(
      selectTransactionsInDateRange(transactions, {
        start: '2026-11-25',
        end: '2026-11-27',
      }).map(transaction => transaction.id),
    ).toEqual(['txn-rapido-upi', 'txn-groceries']);
    expect(
      sortTransactionsByDate([
        { ...transactions[0], id: 'b' },
        { ...transactions[0], id: 'a' },
      ]).map(transaction => transaction.id),
    ).toEqual(['a', 'b']);
  });

  it('aggregates recorded expenses while keeping unverified merchant associations separate', () => {
    expect(selectExpenseTotalsByCategory(transactions)).toEqual({
      Transportation: 18400,
      Groceries: 214500,
    });
    expect(selectGroceryExpenseTotal(transactions)).toBe(214500);
    expect(selectTransportationExpenseTotal(transactions)).toBe(18400);
    expect(selectPendingVerificationCount(transactions)).toBe(1);
    expect(selectTransactionsByMerchant(transactions, 'rapido')).toEqual([]);
    expect(
      selectTransactionsByMerchant(transactions, 'bigbasket').map(
        transaction => transaction.id,
      ),
    ).toEqual(['txn-groceries']);
    expect(selectConfirmedMerchantExpenseTotals(transactions)).toEqual({
      bigbasket: 214500,
    });
  });

  it('resolves canonical details and verification fixtures without manufacturing records', () => {
    expect(
      selectTransactionById(transactions, 'txn-rapido-upi')?.merchant,
    ).toBe('R. Kumar');
    expect(selectTransactionById(transactions, 'missing')).toBeUndefined();
    expect(
      selectVerificationFixtureByTransactionId(
        [
          {
            id: 'fixture',
            actualRecipient: 'R. Kumar',
            merchantId: 'rapido',
            category: 'transportation',
            associationStatus: 'pending',
            transactionId: 'txn-rapido-upi',
          },
        ],
        'txn-rapido-upi',
      )?.associationStatus,
    ).toBe('pending');
    expect(
      selectVerificationFixtureByTransactionId([], 'txn-rapido-upi'),
    ).toBeUndefined();
  });

  it('handles zero and over-budget values without clamping actual utilization', () => {
    expect(selectBudgetRemainingPaise({ limitPaise: 0, spentPaise: 0 })).toBe(
      0,
    );
    expect(
      selectBudgetUtilizationPercent({ limitPaise: 0, spentPaise: 0 }),
    ).toBe(0);
    expect(
      selectBudgetUtilizationPercent({
        limitPaise: 800000,
        spentPaise: 900000,
      }),
    ).toBe(112.5);
    expect(
      selectBudgetVisualProgress({ limitPaise: 800000, spentPaise: 900000 }),
    ).toBe(100);
    expect(selectBudgetRemainingPaise(budgets[0])).toBe(585500);
  });

  it('estimates active recurrence separately from transaction expenditure', () => {
    expect(
      selectActiveSubscriptions(subscriptions).map(
        subscription => subscription.id,
      ),
    ).toEqual(['subscription-airtel']);
    expect(selectEstimatedMonthlySubscriptionExpenditure(subscriptions)).toBe(
      59900,
    );
    expect(
      selectEstimatedMonthlySubscriptionExpenditure([
        { ...subscriptions[0], status: 'paused' },
      ]),
    ).toBe(0);
  });
});
