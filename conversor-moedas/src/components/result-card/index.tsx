import { Text, View } from 'react-native';

import type { Currency } from '../../constants/currencies';
import { styles } from './styles';

type ResultCardProps = {
  result: number | null;
  exchangeRate: number | null;
  fromCurrency: string;
  toCurrency: string;
  currencies: Currency[];
  date: string;
};

export function ResultCard({
  result,
  exchangeRate,
  fromCurrency,
  toCurrency,
  currencies,
  date,
}: ResultCardProps) {
  if (result === null || exchangeRate === null) {
    return null;
  }

  const toSymbol =
    currencies.find((currency) => currency.code === toCurrency)?.symbol ?? '';

  const formattedResult = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(result);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Resultado</Text>
      <Text style={styles.amount}>
        {toSymbol} {formattedResult}
      </Text>
      <Text style={styles.rate}>
        Taxa de câmbio: 1 {fromCurrency} = {exchangeRate.toFixed(4)}{' '}
        {toCurrency}
      </Text>
      {date ? <Text style={styles.date}>Cotação de {date}</Text> : null}
    </View>
  );
}
