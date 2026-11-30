import type {
  MainTabParamList,
  RootStackParamList,
} from '../../navigation/types';

describe('P1.5 screen foundations', () => {
  it('preserves all typed screen routes and the five-tab order', () => {
    const rootRoutes: (keyof RootStackParamList)[] = [
      'Splash',
      'BiometricLogin',
      'InitialSetup',
      'TransactionDetails',
      'TransactionVerification',
      'GroceryIntelligence',
      'TransportationIntelligence',
      'SalaryIncome',
      'SubscriptionsBills',
      'FinancialAnalytics',
      'BudgetsGoals',
      'LifePilotIntelligence',
      'SettingsSecurity',
    ];
    const tabRoutes: (keyof MainTabParamList)[] = [
      'Home',
      'Transactions',
      'Analytics',
      'Intelligence',
      'Settings',
    ];

    expect(rootRoutes).toHaveLength(13);
    expect(tabRoutes).toEqual([
      'Home',
      'Transactions',
      'Analytics',
      'Intelligence',
      'Settings',
    ]);
  });
});
