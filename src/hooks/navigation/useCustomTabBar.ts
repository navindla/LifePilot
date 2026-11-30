import {useCallback, useEffect, useId, useState} from 'react';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import type {LayoutChangeEvent} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useReducedMotion, useSharedValue, withTiming} from 'react-native-reanimated';
import {interactionService} from '../../services/interactionService';
import {navigationLayout} from '../../theme/tokens';

type CapsuleSize = {width: number; height: number};

export function useCustomTabBar({
  state,
  navigation,
}: Pick<BottomTabBarProps, 'state' | 'navigation'>) {
  const insets = useSafeAreaInsets();
  const activeIndex = useSharedValue(state.index);
  const reducedMotion = useReducedMotion();
  const [capsuleSize, setCapsuleSize] = useState<CapsuleSize>({width: 0, height: 0});
  const gradientId = `lifepilot-navigation-border-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    activeIndex.value = withTiming(state.index, {duration: reducedMotion ? 0 : 240});
  }, [activeIndex, reducedMotion, state.index]);

  const onCapsuleLayout = useCallback((event: LayoutChangeEvent) => {
    const {height, width} = event.nativeEvent.layout;
    setCapsuleSize(current => current.width === width && current.height === height ? current : {width, height});
  }, []);

  const onTabPress = (route: typeof state.routes[number]) => {
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });
    if (!event.defaultPrevented) {
      interactionService.trigger('selection');
      navigation.navigate(route.name);
    }
  };

  const onTabLongPress = (route: typeof state.routes[number]) => {
    navigation.emit({type: 'tabLongPress', target: route.key});
  };

  return {
    active: activeIndex,
    bottomOffset: insets.bottom + navigationLayout.bottomClearance,
    capsuleSize,
    gradientId,
    onCapsuleLayout,
    onTabLongPress,
    press: onTabPress,
    reducedMotion,
  };
}
