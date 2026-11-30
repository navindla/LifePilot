import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/types';

type SetupOption = 'preview-data' | 'manual-review';

export function useInitialSetupScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [selectedOption, setSelectedOption] = useState<SetupOption>('preview-data');
  return {
    selectedOption,
    options: [
      {id: 'preview-data' as const, label: 'Explore prototype data', onPress: () => setSelectedOption('preview-data')},
      {id: 'manual-review' as const, label: 'Review setup later', onPress: () => setSelectedOption('manual-review')},
    ],
    onContinue: () => navigation.navigate('Main'),
  };
}
