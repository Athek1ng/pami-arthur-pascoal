import { StyleSheet } from 'react-native';

import { colors } from '../../constants/colors';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.78)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    padding: 16,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
  },
  amount: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '800',
    marginVertical: 4,
  },
  rate: {
    color: '#0057A8',
    fontSize: 14,
    fontWeight: '700',
  },
  date: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 6,
  },
});
