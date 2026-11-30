import React from 'react';
import {Pressable, View} from 'react-native';
import type {LucideIcon} from 'lucide-react-native';
import {AlertTriangle, CheckCircle2, CircleX, WalletCards} from 'lucide-react-native';
import {useTheme} from '../../theme/ThemeProvider';
import {AppIcon} from '../ui/AppIcon';
import {AppBadge, AppCard, AppText} from '../ui/AppPrimitives';
import {AmountText} from './AmountText';
import {getBudgetProgressPresentation} from './budgetProgress';

export type BudgetStatus =
  | 'within-budget'
  | 'approaching-limit'
  | 'reached'
  | 'over-budget'
  | 'not-configured';

type BudgetProgressCardProps = {
  title: string;
  icon?: LucideIcon;
  period?: string;
  spentPaise: number;
  limitPaise: number;
  remainingPaise: number;
  progressPercent: number;
  status: BudgetStatus;
  onPress?: () => void;
};

export function BudgetProgressCard({
  title,
  icon = WalletCards,
  period,
  spentPaise,
  limitPaise,
  remainingPaise,
  progressPercent,
  status,
  onPress,
}: BudgetProgressCardProps) {
  const {palette} = useTheme();
  const {displayPercent, visualPercent} = getBudgetProgressPresentation(progressPercent);
  const presentation =
    status === 'over-budget'
      ? {label: 'Over budget', color: palette.expense, icon: CircleX}
      : status === 'reached'
        ? {label: 'Budget reached', color: palette.warning, icon: AlertTriangle}
        : status === 'approaching-limit'
          ? {label: 'Approaching limit', color: palette.warning, icon: AlertTriangle}
          : status === 'not-configured'
            ? {label: 'No budget configured', color: palette.transfer, icon: WalletCards}
            : {label: 'Within budget', color: palette.income, icon: CheckCircle2};
  const remainingLabel =
    status === 'over-budget' ? 'Exceeded by' : 'Remaining';

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${title}. ${presentation.label}. ${displayPercent}% used.`}
      onPress={onPress}>
      <AppCard style={{gap: 12}}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
          <AppIcon icon={icon} label={title} color={palette.primary} />
          <View style={{flex: 1}}>
            <AppText variant="cardTitle">{title}</AppText>
            {period ? <AppText variant="subtext">{period}</AppText> : null}
          </View>
          <AppBadge label={presentation.label} icon={<AppIcon icon={presentation.icon} label="" size={16} color={presentation.color} />} />
        </View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', gap: 12}}>
          <View>
            <AppText variant="label">Spent</AppText>
            <AmountText paise={spentPaise} tone="negative" />
          </View>
          <View style={{alignItems: 'flex-end'}}>
            <AppText variant="label">Budget</AppText>
            <AmountText paise={limitPaise} />
          </View>
        </View>
        <View accessibilityLabel={`${displayPercent}% of budget used`} style={{height: 8, borderRadius: 999, backgroundColor: palette.border, overflow: 'hidden'}}>
          <View style={{width: `${visualPercent}%`, height: '100%', backgroundColor: presentation.color}} />
        </View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', gap: 12}}>
          <AppText variant="label">{`${displayPercent}% used`}</AppText>
          <AppText variant="label">{remainingLabel}</AppText>
          <AmountText paise={remainingPaise} tone={status === 'over-budget' ? 'negative' : 'neutral'} />
        </View>
      </AppCard>
    </Pressable>
  );
}
