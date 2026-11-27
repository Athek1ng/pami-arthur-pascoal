import { StyleSheet } from 'react-native';

import { colors } from '../../constants/colors';

export const styles = StyleSheet.create({
  button: {
    height: 54,
    borderRadius: 27,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#EFFFD2',
    shadowColor: '#4E921F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.24,
    shadowRadius: 8,
  },
  text: {
    color: '#315D16',
    fontFamily: 'Trebuchet MS',
    fontSize: 16,
    fontWeight: '700',
  },
  primary: {
    backgroundColor: '#A8DF65',
  },
  secondary: {
    backgroundColor: '#E9F8FF',
  },
  disabled: {
    backgroundColor: colors.cardLight,
  },
});
