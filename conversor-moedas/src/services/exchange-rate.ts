type ExchangeRateResponse = {
  base: string;
  date: string;
  rates: Record<string, number>;
};

export async function getExchangeRate(
  fromCurrency: string,
  toCurrency: string
): Promise<{ rate: number; date: string }> {
  const response = await fetch(
    `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
  );

  if (!response.ok) {
    throw new Error('Não foi possível consultar a cotação.');
  }

  const data = (await response.json()) as ExchangeRateResponse;
  const rate = data.rates[toCurrency];

  if (!rate) {
    throw new Error('Moeda não disponível.');
  }

  return { rate, date: data.date };
}

export function convertCurrency(amount: number, rate: number): number {
  return amount * rate;
}
