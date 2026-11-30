import React, {useState} from 'react';
import {Image, View} from 'react-native';
import {Bike, ShoppingBag, Store} from 'lucide-react-native';
import {useTheme} from '../../theme/ThemeProvider';
import type {MerchantCategory} from '../../types/merchant';
import {resolveMerchant} from '../../utils/merchantResolver';
import {AppText} from '../ui/AppPrimitives';

type MerchantAvatarProps = {
  merchantId?: string;
  name: string;
  category?: MerchantCategory;
  size?: number;
  /** Use false for a recipient with only a suggested brand association. */
  allowNameResolution?: boolean;
};

export function MerchantAvatar({
  merchantId,
  name,
  category = 'other',
  size = 44,
  allowNameResolution = true,
}: MerchantAvatarProps) {
  const {palette} = useTheme();
  const [imageFailed, setImageFailed] = useState(false);
  const merchant = resolveMerchant(
    allowNameResolution
      ? {merchantId, name, category}
      : {merchantId, category},
  );
  const fallbackIcon =
    category === 'transportation' ? (
      <Bike color={palette.text} />
    ) : category === 'shopping' || category === 'groceries' ? (
      <ShoppingBag color={palette.text} />
    ) : (
      <Store color={palette.text} />
    );
  const initial = name.trim().slice(0, 1).toUpperCase();

  return (
    <View
      accessibilityLabel={merchant?.displayName ?? name}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: palette.activePill,
      }}>
      {merchant?.logo && !imageFailed ? (
        <Image
          source={merchant.logo}
          resizeMode="contain"
          onError={() => setImageFailed(true)}
          style={{width: size * 0.7, height: size * 0.7}}
        />
      ) : initial ? (
        <AppText variant="label" style={{color: palette.text}}>{initial}</AppText>
      ) : (
        fallbackIcon
      )}
    </View>
  );
}
