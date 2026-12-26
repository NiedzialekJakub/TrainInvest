import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useCurrencies = () => {
    const {data: currencies, isPending} = useQuery({
    queryKey: ['currencies'],
    queryFn: async () => {
      const response = await axios.get<Currency[]>('https://localhost:5001/api/currencies');
      return response.data;
    }
  })

  return {currencies, isPending}
}