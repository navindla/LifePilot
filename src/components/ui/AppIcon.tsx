import React from 'react';
import type {LucideIcon} from 'lucide-react-native';
import {useTheme} from '../../theme/ThemeProvider';
export function AppIcon({icon:Icon,label,size=22,color}:{icon:LucideIcon;label:string;size?:number;color?:string}){const {palette}=useTheme();return <Icon accessibilityLabel={label||undefined} accessible={Boolean(label)} color={color??palette.text} size={size}/>;}
