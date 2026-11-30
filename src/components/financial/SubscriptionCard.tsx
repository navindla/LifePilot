import React from 'react';
import {Pressable, View} from 'react-native';
import {ChevronRight, CheckCircle2, CirclePause, CircleX} from 'lucide-react-native';
import type {MerchantCategory} from '../../types/merchant';
import {useTheme} from '../../theme/ThemeProvider';
import {AppIcon} from '../ui/AppIcon';
import {AppBadge, AppCard, AppText} from '../ui/AppPrimitives';
import {AmountText} from './AmountText';
import {MerchantAvatar} from './MerchantAvatar';

export type BillingFrequency = 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'custom';
export type SubscriptionStatus = 'active' | 'paused' | 'cancelled';

type SubscriptionCardProps = {
  name: string;
  merchantId?: string;
  merchantName: string;
  merchantCategory?: MerchantCategory;
  merchantVerified?: boolean;
  amountPaise: number;
  frequency: BillingFrequency;
  nextRenewal?: string;
  status: SubscriptionStatus;
  category?: string;
  showChevron?: boolean;
  onPress?: () => void;
};

export function SubscriptionCard({
  name,
  merchantId,
  merchantName,
  merchantCategory = 'subscriptions',
  merchantVerified = false,
  amountPaise,
  frequency,
  nextRenewal,
  status,
  category,
  showChevron = false,
  onPress,
}: SubscriptionCardProps) {
  const {palette} = useTheme();
  const presentation =
    status === 'active'
      ? {label: 'Active', color: palette.income, icon: CheckCircle2}
      : status === 'paused'
        ? {label: 'Paused', color: palette.warning, icon: CirclePause}
        : {label: 'Cancelled', color: palette.expense, icon: CircleX};

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${name}, ${presentation.label}, ${frequency}`}
      onPress={onPress}>
      <AppCard style={{gap: 12}}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 12}}>
          <MerchantAvatar
            merchantId={merchantVerified ? merchantId : undefined}
            name={merchantName}
            category={merchantCategory}
            allowNameResolution={merchantVerified}
          />
          <View style={{flex: 1, minWidth: 0}}>
            <AppText variant="cardTitle">{name}</AppText>
            <AppText variant="subtext">{category ?? frequency}</AppText>
          </View>
          <AppBadge label={presentation.label} icon={<AppIcon icon={presentation.icon} label="" size={16} color={presentation.color} />} />
          {showChevron ? (
            <AppIcon icon={ChevronRight} label="View subscription details" color={palette.inactiveIcon} />
          ) : null}
        </View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', gap: 12}}>
          <View>
            <AppText variant="label">{frequency}</AppText>
            <AmountText paise={amountPaise} tone="negative" />
          </View>
          {nextRenewal ? (
            <View style={{alignItems: 'flex-end'}}>
              <AppText variant="label">Next renewal</AppText>
              <AppText variant="subtext">{nextRenewal}</AppText>
            </View>
          ) : null}
        </View>
      </AppCard>
    </Pressable>
  );
}
