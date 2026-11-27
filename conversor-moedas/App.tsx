import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { AmountInput } from './src/components/amount-input';
import { Button } from './src/components/button';
import { CurrencyButton } from './src/components/currency-button';
import { ResultCard } from './src/components/result-card';
import { currencies } from './src/constants/currencies';
import {
  convertCurrency,
  getExchangeRate,
} from './src/services/exchange-rate';
import { styles } from './src/app.styles';

export default function App() {
  const [amount, setAmount] = useState('1000');
  const [fromCurrency, setFromCurrency] = useState('BRL');
  const [toCurrency, setToCurrency] = useState('USD');
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [date, setDate] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const selectedFrom = useMemo(
    () => currencies.find((currency) => currency.code === fromCurrency),
    [fromCurrency]
  );

  const handleConvert = async () => {
    const numericAmount = Number(amount.replace(',', '.'));

    if (!amount.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Digite um valor válido maior que zero.');
      setResult(null);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await getExchangeRate(fromCurrency, toCurrency);
      setExchangeRate(data.rate);
      setDate(data.date);
      setResult(convertCurrency(numericAmount, data.rate));
    } catch (conversionError) {
      const message =
        conversionError instanceof Error
          ? conversionError.message
          : 'Não foi possível fazer a conversão.';
      setError(message);
      setResult(null);
      setExchangeRate(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setExchangeRate(null);
    setResult(null);
    setError('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.bubbleOne} />
      <View style={styles.bubbleTwo} />
      <StatusBar style="light" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Conversor de moedas</Text>
          <Text style={styles.subtitle}>
            Converta valores entre diferentes moedas
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.titleBar}>
            <Text style={styles.windowTitle}>Conversor Aero</Text>
            <View style={styles.windowControls}>
              <View style={styles.windowControl}>
                <Text style={styles.windowControlText}>_</Text>
              </View>
              <View style={styles.windowControl}>
                <Text style={styles.windowControlText}>X</Text>
              </View>
            </View>
          </View>

          <Text style={styles.label}>Valor</Text>
          <View style={styles.inputWrapper}>
            <AmountInput
              value={amount}
              symbol={selectedFrom?.symbol ?? ''}
              onChangeText={setAmount}
            />
          </View>

          <Text style={styles.label}>De</Text>
          <View style={styles.currencyGrid}>
            {currencies.map((currency) => (
              <CurrencyButton
                key={currency.code}
                currency={currency}
                selected={fromCurrency === currency.code}
                onPress={() => {
                  setFromCurrency(currency.code);
                  setResult(null);
                  setExchangeRate(null);
                  setError('');
                }}
              />
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={handleSwap}
            style={styles.swapButton}
          >
            <Text style={styles.swapText}>Trocar moedas</Text>
          </TouchableOpacity>

          <Text style={styles.label}>Para</Text>
          <View style={styles.currencyGrid}>
            {currencies.map((currency) => (
              <CurrencyButton
                key={currency.code}
                currency={currency}
                selected={toCurrency === currency.code}
                onPress={() => {
                  setToCurrency(currency.code);
                  setResult(null);
                  setExchangeRate(null);
                  setError('');
                }}
              />
            ))}
          </View>

          <View style={styles.resultWrapper}>
            <Button
              label="Converter"
              variant="primary"
              onPress={handleConvert}
              disabled={!amount.trim() || loading}
              loading={loading}
            />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <View style={styles.resultWrapper}>
            <ResultCard
              result={result}
              exchangeRate={exchangeRate}
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
              currencies={currencies}
              date={date}
            />
          </View>
        </View>

        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              'Sobre',
              'Aplicativo criado com React Native e Expo.'
            )
          }
          style={styles.aboutButton}
        >
          <Text style={styles.aboutText}>Sobre o projeto</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
