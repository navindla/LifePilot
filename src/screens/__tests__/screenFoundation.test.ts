import type {MainTabParamList, RootStackParamList} from '../../navigation/types';

describe('P1.5A screen foundations', () => {
  it('preserves the five screen foundation routes in the typed navigator contracts', () => {
    const rootRoutes: (keyof RootStackParamList)[] = ['Splash', 'BiometricLogin', 'InitialSetup'];
    const tabRoutes: (keyof MainTabParamList)[] = ['Home', 'Transactions'];
    expect(rootRoutes).toEqual(['Splash', 'BiometricLogin', 'InitialSetup']);
    expect(tabRoutes).toEqual(['Home', 'Transactions']);
  });
});
