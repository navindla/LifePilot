import type { BudgetStatus } from '../../components/financial/BudgetProgressCard';
import { financialRepository } from '../../mocks/financialData';
import {
  selectBudgetRemainingPaise,
  selectBudgetUtilizationPercent,
} from '../../utils/financialSelectors';

function getBudgetStatus(
  limitPaise: number,
  progressPercent: number,
): BudgetStatus {
  if (limitPaise <= 0) {
    return 'not-configured';
  }
  if (progressPercent > 100) {
    return 'over-budget';
  }
  if (progressPercent === 100) {
    return 'reached';
  }
  if (progressPercent >= 80) {
    return 'approaching-limit';
  }
  return 'within-budget';
}

export function useBudgetsGoalsScreen() {
  return {
    budgets: financialRepository.budgets.map(budget => {
      const progressPercent = selectBudgetUtilizationPercent(budget);
      return {
        ...budget,
        progressPercent,
        remainingPaise: selectBudgetRemainingPaise(budget),
        status: getBudgetStatus(budget.limitPaise, progressPercent),
      };
    }),
    hasGoals: false,
  };
}
