import {useCallback} from 'react';
import {useReducedMotion,useSharedValue,withSpring,withTiming} from 'react-native-reanimated';
import {animation} from '../../theme/tokens';
export function useAnimatedPressable(disabled:boolean){const scale=useSharedValue(1);const reduced=useReducedMotion();const onPressIn=useCallback(()=>{if(!disabled)scale.value=reduced?1:withTiming(animation.pressScale,{duration:animation.press});},[disabled,reduced,scale]);const onPressOut=useCallback(()=>{scale.value=withSpring(1);},[scale]);return {scale,onPressIn,onPressOut};}
