import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {CheckCircle2, Clock3} from 'lucide-react-native';
import {AppBadge, AppButton, AppText} from '../components/ui/AppPrimitives';
import {AppIcon} from '../components/ui/AppIcon';
import {AppHeader} from '../components/layout/AppHeader';
import {AppSection} from '../components/layout/AppSection';
import {BalanceCard} from '../components/financial/BalanceCard';
import {IncomeCard} from '../components/financial/IncomeCard';
import {ExpenseCard} from '../components/financial/ExpenseCard';
import {TransactionItem} from '../components/financial/TransactionItem';
import {VerificationCard} from '../components/financial/VerificationCard';
import {BudgetProgressCard} from '../components/financial/BudgetProgressCard';
import {IntelligenceCard} from '../components/financial/IntelligenceCard';
import {SubscriptionCard} from '../components/financial/SubscriptionCard';
import {MerchantAvatar} from '../components/financial/MerchantAvatar';
import {AmountText} from '../components/financial/AmountText';
import {spacing} from '../theme/tokens';
import {useDesignPreviewScreen} from '../hooks/dev/useDesignPreviewScreen';

export function DesignPreviewScreen() {
  const preview = useDesignPreviewScreen();
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <AppHeader title="LifePilot design preview" />
      <AppSection title="Theme">
        <View style={styles.row}>{preview.themeControls.map(control => <AppButton key={control.label} label={control.label} onPress={control.onPress} />)}</View>
      </AppSection>
      <BalanceCard title="Monthly surplus" subtitle="Preview only" paise={preview.surplus} visible={preview.visible} onToggleVisibility={preview.toggleVisible} />
      <View style={styles.row}><IncomeCard paise={preview.income} period="November" /><ExpenseCard paise={preview.expense} period="November" /></View>
      <AppSection title="Transaction"><TransactionItem recipient={preview.transaction.merchant} category={preview.transaction.category} dateTime={preview.transaction.date} paymentMethod="UPI" amountPaise={preview.transaction.amountPaise} kind="expense" verification="pending" /></AppSection>
      <VerificationCard amountPaise={preview.transaction.amountPaise} recipient={preview.transaction.merchant} suggestedMerchant="Rapido" reason="Possible direct captain payment" suggestedCategory="Transportation" status="pending" />
      <BudgetProgressCard title={preview.budget.name} spentPaise={preview.budget.spentPaise} limitPaise={preview.budget.limitPaise} remainingPaise={preview.budgetRemaining} progressPercent={preview.budgetProgressPercent} status="within-budget" />
      <IntelligenceCard title={preview.insight.title} description={preview.insight.body} category="transportation" />
      <SubscriptionCard name="Airtel" merchantName="Airtel" merchantId="airtel" merchantVerified amountPaise={59900} frequency="monthly" nextRenewal="1 Dec" status="active" />

      <AppSection title="Typography showcase">
        {preview.typographySamples.map(sample => <View key={sample.variant} style={styles.sample}><AppText variant="label">{sample.variant}</AppText><AppText variant="subtext">{`${sample.metrics.fontFamily} · ${sample.metrics.fontSize}sp · ${sample.metrics.lineHeight}sp`}</AppText><AppText variant={sample.variant}>{sample.example}</AppText></View>)}
        <AppSection title={preview.heading3Sample.title} variant="heading3"><AppText variant="subtext">{`${preview.heading3Sample.metrics.fontFamily} · ${preview.heading3Sample.metrics.fontSize}sp · ${preview.heading3Sample.metrics.lineHeight}sp`}</AppText></AppSection>
        <View style={styles.sample}><AppText variant="label">button</AppText><AppText variant="subtext">{`${preview.buttonSample.metrics.fontFamily} · ${preview.buttonSample.metrics.fontSize}sp · ${preview.buttonSample.metrics.lineHeight}sp`}</AppText><AppButton label={preview.buttonSample.label} onPress={preview.onPreviewPress} /></View>
        <View style={styles.sample}><AppText variant="label">Dot Matrix</AppText><AppText variant="subtext">{`${preview.dotMatrixSample.fontFamily} · ${preview.dotMatrixSample.size}sp · ${preview.dotMatrixSample.lineHeight}`}</AppText><AmountText paise={preview.dotMatrixSample.paise} typography="dotMatrix" /></View>
      </AppSection>

      <AppSection title="Typography edge cases">
        <AppText variant="heading1">{preview.edgeCases.longHeading}</AppText>
        <AppText variant="cardTitle">{preview.edgeCases.longMerchant}</AppText>
        <AppText variant="bodyLarge">{preview.edgeCases.description}</AppText>
        <AppSection title={preview.edgeCases.longSectionHeading} variant="heading3"><AppText variant="subtext">Long bordered labels retain wrapping.</AppText></AppSection>
        <View style={styles.sample}>
          <AppText variant="label">Regular amount · Inter-Regular</AppText><AmountText paise={preview.edgeCases.regularAmountPaise} style={preview.regularAmountStyle} />
          <AppText variant="label">Emphasized amount · Inter-SemiBold</AppText><AmountText paise={preview.edgeCases.emphasizedAmountPaise} />
          <AppText variant="label">Negative amount</AppText><AmountText paise={preview.edgeCases.negativeAmountPaise} tone="negative" />
          <AppText variant="label">Large amount</AppText><AmountText paise={preview.edgeCases.largeAmountPaise} />
          <AppText variant="label">Hidden amount</AppText><AmountText paise={preview.edgeCases.hiddenAmountPaise} visible={false} />
        </View>
        <View style={styles.row}><AppBadge label="Pending verification" icon={<AppIcon icon={Clock3} label="" size={16} />} /><AppBadge label="Active" icon={<AppIcon icon={CheckCircle2} label="" size={16} />} /></View>
      </AppSection>

      <AppSection title="Merchant logos"><View style={styles.logoGrid}>{preview.merchants.map(merchant => <MerchantAvatar key={merchant.id} merchantId={merchant.id} name={merchant.displayName} category={merchant.category} />)}</View></AppSection>
      <AppText variant="subtext">{`Theme: ${preview.mode}`}</AppText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({content: {padding: spacing.lg, gap: spacing.xxl}, row: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm}, sample: {gap: spacing.xs}, logoGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md}});
