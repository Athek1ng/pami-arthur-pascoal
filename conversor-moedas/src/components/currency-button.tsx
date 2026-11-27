import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import { colors } from '../constants/colors';
import type { Currency } from '../constants/currencies';

type CurrencyButtonProps = {
  currency: Currency;
  selected: boolean;
  onPress: () => void;
};

export function CurrencyButton({
  currency,
  selected,
  onPress,
}: CurrencyButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[styles.button, selected && styles.selected]}
    >
      <Text style={[styles.code, selected && styles.selectedText]}>
        {currency.code}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 58,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: '#70D8FF',
    borderColor: '#DFFAFF',
    shadowColor: '#168BC1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 5,
  },
  code: {
    color: colors.text,
    fontFamily: 'Trebuchet MS',
    fontWeight: '700',
  },
  selectedText: {
    color: '#14597A',
  },
});
