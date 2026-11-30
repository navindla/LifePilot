/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import {ThemeProvider} from './src/theme/ThemeProvider';
import {RootNavigator} from './src/navigation/RootNavigator';

export default function App() {
  return <GestureHandlerRootView style={{flex: 1}}><SafeAreaProvider><ThemeProvider><BottomSheetModalProvider><RootNavigator /></BottomSheetModalProvider></ThemeProvider></SafeAreaProvider></GestureHandlerRootView>;
}
