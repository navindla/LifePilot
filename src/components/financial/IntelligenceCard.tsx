import React from 'react';
import {View} from 'react-native';
import type {LucideIcon} from 'lucide-react-native';
import {Lightbulb} from 'lucide-react-native';
import {useTheme} from '../../theme/ThemeProvider';
import {AppIcon} from '../ui/AppIcon';
import {AppBadge, AppButton, AppCard, AppText} from '../ui/AppPrimitives';
import {AmountText} from './AmountText';
import {MerchantAvatar} from './MerchantAvatar';

export type InsightCategory =
  | 'transportation'
  | 'groceries'
  | 'subscriptions'
  | 'spending-patterns'
  | 'budget-alerts'
  | 'savings-opportunities';

type IntelligenceCardProps = {
  title: string;
  description: string;
  category: InsightCategory;
  icon?: LucideIcon;
  estimatedSavingsPaise?: number;
  statusLabel?: string;
  actionLabel?: string;
  onAction?: () => void;
  merchantId?: string;
  merchantName?: string;
  merchantVerified?: boolean;
};

export function IntelligenceCard({
  title,
  description,
  category,
  icon = Lightbulb,
  estimatedSavingsPaise,
  statusLabel,
  actionLabel,
  onAction,
  merchantId,
  merchantName,
  merchantVerified = false,
}: IntelligenceCardProps) {
  const {palette} = useTheme();
  const categoryLabel = category.replace(/-/g, ' ');

  return (
    <AppCard style={{gap: 12}}>
      <View style={{flexDirection: 'row', alignItems: 'flex-start', gap: 12}}>
        {merchantName ? (
          <MerchantAvatar
            merchantId={merchantVerified ? merchantId : undefined}
            name={merchantName}
            allowNameResolution={merchantVerified}
          />
        ) : (
          <AppIcon icon={icon} label={categoryLabel} color={palette.intelligence} />
        )}
        <View style={{flex: 1}}>
          <AppText variant="cardTitle">{title}</AppText>
          <AppText variant="bodyMedium">{description}</AppText>
        </View>
      </View>
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
        <AppIcon icon={icon} label={categoryLabel} color={palette.intelligence} size={18} />
        <AppBadge label={statusLabel ?? categoryLabel} />
      </View>
      {estimatedSavingsPaise !== undefined ? (
        <View accessibilityLabel="Estimated savings">
          <AppText variant="label">Estimated savings</AppText>
          <AmountText paise={estimatedSavingsPaise} tone="positive" />
        </View>
      ) : null}
      {actionLabel && onAction ? <AppButton label={actionLabel} onPress={onAction} /> : null}
    </AppCard>
  );
}
