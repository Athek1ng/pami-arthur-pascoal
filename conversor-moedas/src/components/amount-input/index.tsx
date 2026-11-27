import { Text, TextInput, View } from 'react-native';

import { colors } from '../../constants/colors';
import { styles } from './styles';

type AmountInputProps = {
  value: string;
  symbol: string;
  onChangeText: (value: string) => void;
};

export function AmountInput({
  value,
  symbol,
  onChangeText,
}: AmountInputProps) {
  return (
    <View style={styles.amountRow}>
      <Text style={styles.symbol}>{symbol}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType="decimal-pad"
        placeholder="0,00"
        placeholderTextColor={colors.textMuted}
        style={styles.input}
      />
    </View>
  );
}
