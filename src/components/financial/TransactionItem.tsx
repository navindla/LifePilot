import React from 'react';
import {Pressable, View} from 'react-native';
import {ChevronRight} from 'lucide-react-native';
import {useTheme} from '../../theme/ThemeProvider';
import {AppBadge, AppText} from '../ui/AppPrimitives';
import {AppIcon} from '../ui/AppIcon';
import {AmountText, type AmountTone} from './AmountText';
import {MerchantAvatar} from './MerchantAvatar';
import {canDisplayVerifiedMerchant} from './merchantPresentation';

export type TransactionItemProps = {
  recipient: string;
  merchantId?: string;
  merchantVerified?: boolean;
  category: string;
  dateTime: string;
  paymentMethod: string;
  amountPaise: number;
  kind: 'income' | 'expense' | 'transfer';
  verification: 'pending' | 'confirmed' | 'rejected';
  showChevron?: boolean;
  onPress?: () => void;
};

export function TransactionItem({
  recipient,
  merchantId,
  merchantVerified = false,
  category,
  dateTime,
  paymentMethod,
  amountPaise,
  kind,
  verification,
  showChevron = false,
  onPress,
}: TransactionItemProps) {
  const {palette} = useTheme();
  const tone: AmountTone =
    kind === 'income' ? 'positive' : kind === 'expense' ? 'negative' : 'neutral';
  const hasVerifiedMerchant = canDisplayVerifiedMerchant(
    merchantVerified,
    verification,
  );
  const verifiedMerchantId = hasVerifiedMerchant ? merchantId : undefined;

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${recipient}, ${kind}, ${verification}`}
      onPress={onPress}
      style={{
        minHeight: 64,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}>
      <MerchantAvatar
        merchantId={verifiedMerchantId}
        name={recipient}
        category="other"
        allowNameResolution={hasVerifiedMerchant}
      />
      <View style={{flex: 1, minWidth: 0}}>
        <AppText variant="cardTitle">{recipient}</AppText>
        <AppText variant="bodySmall">{`${category} · ${paymentMethod}`}</AppText>
        <AppText variant="subtext">{dateTime}</AppText>
      </View>
      <View style={{alignItems: 'flex-end', gap: 4}}>
        <AmountText paise={amountPaise} tone={tone} />
        <AppBadge label={verification} />
      </View>
      {showChevron ? (
        <AppIcon icon={ChevronRight} label="View transaction details" color={palette.inactiveIcon} />
      ) : null}
    </Pressable>
  );
}
