import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppEmptyState } from '../../components/feedback/AppFeedback';
import { BudgetProgressCard } from '../../components/financial/BudgetProgressCard';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useBudgetsGoalsScreen } from '../../hooks/budgets/useBudgetsGoalsScreen';
import { spacing } from '../../theme/tokens';

export function BudgetsGoalsScreen() {
  const screen = useBudgetsGoalsScreen();
  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="Budgets & goals" />
        <AppSection title="Configured budgets" variant="heading3">
          {screen.budgets.length === 0 ? (
            <AppEmptyState
              title="No configured budgets"
              message="Budget monitoring appears when a budget is available."
            />
          ) : (
            screen.budgets.map(budget => (
              <BudgetProgressCard
                key={budget.id}
                limitPaise={budget.limitPaise}
                progressPercent={budget.progressPercent}
                remainingPaise={budget.remainingPaise}
                spentPaise={budget.spentPaise}
                status={budget.status}
                title={budget.name}
              />
            ))
          )}
        </AppSection>
        <AppSection title="Financial goals" variant="heading3">
          {screen.hasGoals ? null : (
            <AppEmptyState
              title="No financial goals"
              message="This prototype repository does not include financial goal fixtures."
            />
          )}
        </AppSection>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg },
});
