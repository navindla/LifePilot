import React, {useId} from 'react';
import {StyleSheet, View, type StyleProp, type ViewStyle} from 'react-native';
import Svg, {Defs, LinearGradient, Rect, Stop} from 'react-native-svg';
import type {GradientPoint, GradientStop} from '../../theme/tokens';
type AppGradientProps={stops:readonly GradientStop[];start:GradientPoint;end:GradientPoint;fallback:string;borderRadius?:number;style?:StyleProp<ViewStyle>};
export function AppGradient({stops,start,end,fallback,borderRadius=0,style}:AppGradientProps){const id=`lifepilot-gradient-${useId().replace(/:/g,'')}`;return <View accessible={false} pointerEvents="none" style={[styles.container,{backgroundColor:fallback,borderRadius},style]}><Svg width="100%" height="100%" preserveAspectRatio="none" accessibilityElementsHidden><Defs><LinearGradient id={id} x1={`${start.x*100}%`} y1={`${start.y*100}%`} x2={`${end.x*100}%`} y2={`${end.y*100}%`}>{stops.map(stop=><Stop key={`${stop.offset}-${stop.color}`} offset={stop.offset} stopColor={stop.color}/>)}</LinearGradient></Defs><Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`}/></Svg></View>}
const styles=StyleSheet.create({container:{...StyleSheet.absoluteFill,overflow:'hidden'}});
