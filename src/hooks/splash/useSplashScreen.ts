import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/types';

export function useSplashScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return {
    isInitializing: false,
    status: 'Prototype initialization ready',
    onContinue: () => navigation.navigate('BiometricLogin'),
  };
}
