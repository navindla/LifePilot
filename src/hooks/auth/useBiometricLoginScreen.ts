import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/types';

export function useBiometricLoginScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const onAuthenticate = () => {
    setIsLoading(true);
    setError(undefined);
    setIsLoading(false);
    navigation.navigate('InitialSetup');
  };

  return {
    isLoading,
    error,
    status: 'Prototype-only biometric authentication',
    onAuthenticate,
  };
}
