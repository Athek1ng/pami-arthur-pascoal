import { StyleSheet } from 'react-native';

import { colors } from '../../constants/colors';

export const styles = StyleSheet.create({
  amountRow: {
    height: 64,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderWidth: 2,
    borderColor: '#BCEEFF',
    shadowColor: '#377F9E',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  symbol: {
    color: '#168BC1',
    fontSize: 20,
    fontWeight: '800',
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'Trebuchet MS',
  },
});
