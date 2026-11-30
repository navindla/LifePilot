import React from 'react';
import {View} from 'react-native';
import {CheckCircle2, CircleX, Clock3} from 'lucide-react-native';
import {useTheme} from '../../theme/ThemeProvider';
import {AppIcon} from '../ui/AppIcon';
import {AppBadge, AppButton, AppCard, AppText} from '../ui/AppPrimitives';
import {AmountText} from './AmountText';
import {MerchantAvatar} from './MerchantAvatar';
import {canDisplayVerifiedMerchant} from './merchantPresentation';

export type VerificationStatus = 'pending' | 'confirmed' | 'rejected';

type VerificationCardProps = {
  amountPaise: number;
  recipient: string;
  verifiedMerchantId?: string;
  suggestedMerchant?: string;
  reason: string;
  suggestedCategory: string;
  status: VerificationStatus;
  onVerify?: () => void;
  onReject?: () => void;
};

export function VerificationCard({
  amountPaise,
  recipient,
  verifiedMerchantId,
  suggestedMerchant,
  reason,
  suggestedCategory,
  status,
  onVerify,
  onReject,
}: VerificationCardProps) {
  const {palette} = useTheme();
  const isConfirmed = canDisplayVerifiedMerchant(
    Boolean(verifiedMerchantId),
    status,
  );
  const statusPresentation =
    status === 'confirmed'
      ? {label: 'Confirmed', color: palette.income, icon: CheckCircle2}
      : status === 'rejected'
        ? {label: 'Rejected', color: palette.expense, icon: CircleX}
        : {label: 'Pending verification', color: palette.warning, icon: Clock3};

  return (
    <AppCard style={{gap: 12}}>
      <View style={{flexDirection: 'row', gap: 12, alignItems: 'center'}}>
        <MerchantAvatar
          merchantId={isConfirmed ? verifiedMerchantId : undefined}
          name={recipient}
          category="transportation"
          allowNameResolution={isConfirmed}
        />
        <View style={{flex: 1}}>
          <AppText variant="cardTitle">{recipient}</AppText>
          <AppText variant="bodyMedium">{reason}</AppText>
        </View>
        <AppBadge label={statusPresentation.label} icon={<AppIcon icon={statusPresentation.icon} label="" size={16} color={statusPresentation.color} />} />
      </View>
      <AmountText paise={amountPaise} tone="negative" />
      <AppText variant="bodySmall">{`Suggested category: ${suggestedCategory}`}</AppText>
      {suggestedMerchant && !isConfirmed ? (
        <AppText variant="subtext">{`Suggested association: ${suggestedMerchant} — ${status}`}</AppText>
      ) : null}
      {isConfirmed ? <AppText variant="subtext">Confirmed merchant association</AppText> : null}
      {status === 'pending' ? (
        <View style={{flexDirection: 'row', gap: 8}}>
          {onVerify ? <AppButton label="Verify" onPress={onVerify} style={{flex: 1}} /> : null}
          {onReject ? <AppButton label="Reject" onPress={onReject} style={{flex: 1}} /> : null}
        </View>
      ) : null}
    </AppCard>
  );
}
