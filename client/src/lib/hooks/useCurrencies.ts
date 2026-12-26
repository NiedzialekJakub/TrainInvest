import { useQuery } from "@tanstack/react-query";
import agent from "../api/agent";

export const useCurrencies = () => {
    const {data: currencies, isPending, isError} = useQuery({
    queryKey: ['currencies'],
    queryFn: async () => {
      const response = await agent.get<Currency[]>('/currencies')
      return response.data;
    }
  })

  return {currencies, isPending, isError}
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

export const useHistoryCurrencies = () => {
  const {data: currenciesRatesHistory = []} = useQuery({
    queryKey: ['currenciesRatesHistory'],
    queryFn: async () => {
      const response = await agent.get<CurrencyRateHistory[]>('/currencieshistory')
      return response.data;
    }
  })

  return {currenciesRatesHistory};
}