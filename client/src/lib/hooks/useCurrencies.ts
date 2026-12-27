import { useQuery } from "@tanstack/react-query";
import agent from "../api/agent";

export const useCurrencies = (id?: string) => {
    const {data: currencies} = useQuery({
    queryKey: ['currencies'],
    queryFn: async () => {
      const response = await agent.get<Currency[]>('/currencies')
      return response.data;
    }
  })

  const {data: currency} = useQuery({
    queryKey: ['currency', id],
    queryFn: async () => {
      const response = await agent.get<Currency>(`/currencies/${id}`);
      return response.data;
    },
    enabled: !!id
  })

  return {currencies, currency}
}

export const useLiveCurrencies = () => {
  const {data: currenciesLiveRates = []} = useQuery({
    queryKey: ['currenciesLiveRates'],
    queryFn: async () => {
      const response = await agent.get<CurrencyLiveRate[]>('/currencieslive')
      return response.data;
    }
  })

  return {currenciesLiveRates};
}

export const useHistoryCurrencies = (id?: string) => {
  const {data: currenciesRatesHistory = []} = useQuery({
    queryKey: ['currenciesRatesHistory'],
    queryFn: async () => {
      const response = await agent.get<CurrencyRateHistory[]>('/currencieshistory')
      return response.data;
    }
  })

  const {data: currencyRatesHistory = []} = useQuery({
    queryKey: ['currencyRatesHistory', id],
    queryFn: async () => {
      const response = await agent.get<CurrencyRateHistory[]>(`/currencieshistory/${id}`);
      return response.data;
    },
    enabled: !!id
  })

  return {currenciesRatesHistory, currencyRatesHistory};
}