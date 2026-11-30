import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { CustomTabBar } from './CustomTabBar';
import type { MainTabParamList, RootStackParamList } from './types';
import { DesignPreviewScreen } from '../dev/DesignPreviewScreen';
import { SplashScreen } from '../screens/splash/SplashScreen';
import { BiometricLoginScreen } from '../screens/auth/BiometricLoginScreen';
import { InitialSetupScreen } from '../screens/setup/InitialSetupScreen';
import { HomeScreen } from '../screens/home/HomeScreen';
import { TransactionsScreen } from '../screens/transactions/TransactionsScreen';
import { TransactionDetailsScreen } from '../screens/transactions/TransactionDetailsScreen';
import { TransactionVerificationScreen } from '../screens/transactions/TransactionVerificationScreen';
import { GroceryIntelligenceScreen } from '../screens/grocery/GroceryIntelligenceScreen';
import { TransportationIntelligenceScreen } from '../screens/transportation/TransportationIntelligenceScreen';
import { SalaryIncomeScreen } from '../screens/income/SalaryIncomeScreen';
import { SubscriptionsBillsScreen } from '../screens/subscriptions/SubscriptionsBillsScreen';
import { FinancialAnalyticsScreen } from '../screens/analytics/FinancialAnalyticsScreen';
import { BudgetsGoalsScreen } from '../screens/budgets/BudgetsGoalsScreen';
import { LifePilotIntelligenceScreen } from '../screens/intelligence/LifePilotIntelligenceScreen';
import { SettingsSecurityScreen } from '../screens/settings/SettingsSecurityScreen';
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();
function renderCustomTabBar(props: BottomTabBarProps) {
  return <CustomTabBar {...props} />;
}
function MainTabNavigator() {
  return (
    <Tabs.Navigator
      tabBar={renderCustomTabBar}
      screenOptions={{
        headerShown: false,
        sceneStyle: {
          paddingBottom: 0, // insets.bottom+navigationLayout.contentClearance
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        component={__DEV__ ? DesignPreviewScreen : HomeScreen}
      />
      <Tabs.Screen name="Transactions" component={TransactionsScreen} />
      <Tabs.Screen name="Analytics" component={FinancialAnalyticsScreen} />
      <Tabs.Screen
        name="Intelligence"
        component={LifePilotIntelligenceScreen}
      />
      <Tabs.Screen name="Settings" component={SettingsSecurityScreen} />
    </Tabs.Navigator>
  );
}
export function RootNavigator() {
  const { palette, hydrated } = useTheme();
  if (!hydrated)
    return (
      <View style={[styles.flex, { backgroundColor: palette.background }]} />
    );
  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: palette.background,
          card: palette.surface,
          text: palette.text,
          primary: palette.primary,
          border: palette.border,
          notification: palette.primary,
        },
      }}
    >
      <Stack.Navigator
        initialRouteName="Main"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Main" component={MainTabNavigator} />
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="BiometricLogin" component={BiometricLoginScreen} />
        <Stack.Screen name="InitialSetup" component={InitialSetupScreen} />
        <Stack.Screen
          name="TransactionDetails"
          component={TransactionDetailsScreen}
        />
        <Stack.Screen
          name="TransactionVerification"
          component={TransactionVerificationScreen}
        />
        <Stack.Screen
          name="GroceryIntelligence"
          component={GroceryIntelligenceScreen}
        />
        <Stack.Screen
          name="TransportationIntelligence"
          component={TransportationIntelligenceScreen}
        />
        <Stack.Screen name="SalaryIncome" component={SalaryIncomeScreen} />
        <Stack.Screen
          name="SubscriptionsBills"
          component={SubscriptionsBillsScreen}
        />
        <Stack.Screen
          name="FinancialAnalytics"
          component={FinancialAnalyticsScreen}
        />
        <Stack.Screen name="BudgetsGoals" component={BudgetsGoalsScreen} />
        <Stack.Screen
          name="LifePilotIntelligence"
          component={LifePilotIntelligenceScreen}
        />
        <Stack.Screen
          name="SettingsSecurity"
          component={SettingsSecurityScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
const styles = StyleSheet.create({
  flex: { flex: 1 },
});
