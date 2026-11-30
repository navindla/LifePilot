import React from 'react';
import {Pressable} from 'react-native';
import type {LucideIcon} from 'lucide-react-native';
import {useTheme} from '../../theme/ThemeProvider';
import {radius, spacing} from '../../theme/tokens';
import {AppIcon} from '../ui/AppIcon';
import {AppText} from '../ui/AppPrimitives';

type CategoryChipProps = {
  label: string;
  icon?: LucideIcon;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
};

export function CategoryChip({
  label,
  icon,
  selected = false,
  disabled = false,
  onPress,
}: CategoryChipProps) {
  const {palette} = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{selected, disabled}}
      disabled={disabled}
      onPress={onPress}
      style={{
        minHeight: 48,
        opacity: disabled ? 0.5 : 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        paddingHorizontal: spacing.md,
        borderRadius: radius.pill,
        backgroundColor: selected ? palette.activePill : palette.surface,
      }}>
      {icon ? (
        <AppIcon
          icon={icon}
          label={label}
          size={18}
          color={selected ? palette.primary : palette.inactiveIcon}
        />
      ) : null}
      <AppText variant="label">{label}</AppText>
    </Pressable>
  );
}
