import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppEmptyState } from '../../components/feedback/AppFeedback';
import { IntelligenceCard } from '../../components/financial/IntelligenceCard';
import { VerificationCard } from '../../components/financial/VerificationCard';
import { AppHeader } from '../../components/layout/AppHeader';
import { AppScreen } from '../../components/layout/AppScreen';
import { AppSection } from '../../components/layout/AppSection';
import { useLifePilotIntelligenceScreen } from '../../hooks/intelligence/useLifePilotIntelligenceScreen';
import { spacing } from '../../theme/tokens';

export function LifePilotIntelligenceScreen() {
  const screen = useLifePilotIntelligenceScreen();
  return (
    <AppScreen scrollable>
      <View style={styles.content}>
        <AppHeader title="LifePilot intelligence" />
        <AppSection title="Prototype observations" variant="heading3">
          {screen.insights.length === 0 ? (
            <AppEmptyState
              title="No intelligence fixtures"
              message="Mock observations appear when the repository provides them."
            />
          ) : (
            screen.insights.map(insight => (
              <IntelligenceCard
                key={insight.id}
                actionLabel={insight.onOpen ? 'View transaction' : undefined}
                category={
                  insight.relatedTransaction?.category === 'Transportation'
                    ? 'transportation'
                    : 'spending-patterns'
                }
                description={insight.body}
                onAction={insight.onOpen}
                statusLabel="Prototype insight"
                title={insight.title}
              />
            ))
          )}
        </AppSection>
        <AppSection title="Verification opportunities" variant="heading3">
          {screen.verificationOpportunities.length === 0 ? (
            <AppEmptyState
              title="No pending associations"
              message="Pending merchant associations appear here for review."
            />
          ) : (
            screen.verificationOpportunities.map(opportunity => (
              <VerificationCard
                key={opportunity.fixture.id}
                amountPaise={opportunity.transaction.amountPaise}
                onVerify={opportunity.onReview}
                reason="A suggested merchant association requires confirmation."
                recipient={opportunity.transaction.merchant}
                status="pending"
                suggestedCategory={opportunity.fixture.category}
                suggestedMerchant={opportunity.fixture.merchantId}
              />
            ))
          )}
        </AppSection>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg },
});
