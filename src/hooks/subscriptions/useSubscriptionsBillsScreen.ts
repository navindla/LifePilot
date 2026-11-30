import { financialRepository } from '../../mocks/financialData';
import {
  selectActiveSubscriptions,
  selectEstimatedMonthlySubscriptionExpenditure,
} from '../../utils/financialSelectors';

export function useSubscriptionsBillsScreen() {
  const subscriptions = financialRepository.subscriptions;

  return {
    estimatedMonthlyPaise:
      selectEstimatedMonthlySubscriptionExpenditure(subscriptions),
    activeCount: selectActiveSubscriptions(subscriptions).length,
    activeSubscriptions: subscriptions.filter(
      subscription => subscription.status === 'active',
    ),
    pausedSubscriptions: subscriptions.filter(
      subscription => subscription.status === 'paused',
    ),
    cancelledSubscriptions: subscriptions.filter(
      subscription => subscription.status === 'cancelled',
    ),
  };
}
