import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {
  ArrowLeftRight,
  ChartNoAxesCombined,
  House,
  Settings,
  Sparkles,
} from 'lucide-react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import Svg, {Defs, LinearGradient, Rect, Stop} from 'react-native-svg';
import {AppText} from '../components/ui/AppPrimitives';
import {useCustomTabBar} from '../hooks/navigation/useCustomTabBar';
import {useTheme} from '../theme/ThemeProvider';
import {
  navigationLayout,
  type NavigationBorderAppearance,
  type Palette,
} from '../theme/tokens';

const icons = {
  Home: House,
  Transactions: ArrowLeftRight,
  Analytics: ChartNoAxesCombined,
  Intelligence: Sparkles,
  Settings,
};

const compactLabels: Record<string, string> = {
  Transactions: 'Trans.',
  Intelligence: 'Insights',
};

type TabRoute = BottomTabBarProps['state']['routes'][number];

export function CustomTabBar({state, navigation}: BottomTabBarProps) {
  const {palette} = useTheme();
  const tab = useCustomTabBar({state, navigation});

  return (
    <View
      onLayout={tab.onCapsuleLayout}
      style={[
        styles.bar,
        {
          backgroundColor: palette.surface,
          bottom: tab.bottomOffset,
        },
      ]}>
      {state.routes.map((route, index) => (
        <Tab
          key={route.key}
          active={tab.active}
          index={index}
          onLongPress={() => tab.onTabLongPress(route)}
          onPress={() => tab.press(route)}
          palette={palette}
          reduced={Boolean(tab.reducedMotion)}
          route={route}
          selected={state.index === index}
        />
      ))}
      <GradientBorder
        appearance={palette.navigationBorder}
        gradientId={tab.gradientId}
        height={tab.capsuleSize.height}
        width={tab.capsuleSize.width}
      />
    </View>
  );
}

function Tab({
  route,
  index,
  selected,
  active,
  reduced,
  palette,
  onPress,
  onLongPress,
}: {
  route: TabRoute;
  index: number;
  selected: boolean;
  active: {value: number};
  reduced: boolean;
  palette: Palette;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const Icon = icons[route.name as keyof typeof icons];
  const animation = useAnimatedStyle(() => ({
    flex: withTiming(selected ? 1.7 : 1, {duration: reduced ? 0 : 240}),
    backgroundColor: interpolateColor(
      active.value,
      [index - 1, index, index + 1],
      [palette.surface, palette.activePill, palette.surface],
    ),
    transform: [{scale: withTiming(selected ? 1 : 0.96, {duration: reduced ? 0 : 180})}],
  }));

  return (
    <Animated.View style={[styles.tab, animation]}>
      <Pressable
        accessibilityLabel={route.name}
        accessibilityRole="tab"
        accessibilityState={{selected}}
        onLongPress={onLongPress}
        onPress={onPress}
        style={styles.press}>
        <Icon
          color={selected ? palette.primary : palette.inactiveIcon}
          size={navigationLayout.iconSize}
        />
        {selected ? (
          <AppText
            adjustsFontSizeToFit
            numberOfLines={1}
            style={[styles.label, {color: palette.primary}]}
            variant="label">
            {compactLabels[route.name] ?? route.name}
          </AppText>
        ) : null}
      </Pressable>
    </Animated.View>
  );
}

function GradientBorder({
  appearance,
  gradientId,
  height,
  width,
}: {
  appearance: NavigationBorderAppearance;
  gradientId: string;
  height: number;
  width: number;
}) {
  if (width <= appearance.borderWidth || height <= appearance.borderWidth) {
    return null;
  }

  const strokeInset = appearance.borderWidth / 2;
  const rectX = strokeInset;
  const rectY = strokeInset;
  const rectWidth = width - appearance.borderWidth;
  const rectHeight = height - appearance.borderWidth;
  const rectRadius = navigationLayout.radius - strokeInset;

  return (
    <View
      accessible={false}
      pointerEvents="none"
      style={styles.gradientBorder}>
      <Svg
        accessibilityElementsHidden
        height={height}
        width={width}>
        <Defs>
          <LinearGradient
            id={gradientId}
            x1={`${appearance.start.x * 100}%`}
            x2={`${appearance.end.x * 100}%`}
            y1={`${appearance.start.y * 100}%`}
            y2={`${appearance.end.y * 100}%`}>
            {appearance.stops.map(stop => (
              <Stop
                key={`${stop.offset}-${stop.color}`}
                offset={stop.offset}
                stopColor={stop.color}
              />
            ))}
          </LinearGradient>
        </Defs>
        <Rect
          fill="none"
          height={rectHeight}
          rx={rectRadius}
          ry={rectRadius}
          stroke={`url(#${gradientId})`}
          strokeWidth={appearance.borderWidth}
          width={rectWidth}
          x={rectX}
          y={rectY}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: navigationLayout.outerMargin,
    right: navigationLayout.outerMargin,
    height: navigationLayout.height,
    flexDirection: 'row',
    borderRadius: navigationLayout.radius,
    padding: navigationLayout.verticalPadding,
    elevation: 0,
    overflow: 'hidden',
    shadowOpacity: 0,
  },
  gradientBorder: {
    ...StyleSheet.absoluteFill,
  },
  tab: {
    borderRadius: navigationLayout.radius,
    minWidth: navigationLayout.interactiveSize,
    overflow: 'hidden',
  },
  press: {
    minHeight: navigationLayout.interactiveSize,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 6,
  },
  label: {
    maxWidth: 58,
  },
});
