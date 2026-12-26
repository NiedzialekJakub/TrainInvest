import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import agent from "../api/agent";

export const useCurrencies = () => {
    const {data: currencies, isPending} = useQuery({
    queryKey: ['currencies'],
    queryFn: async () => {
      const response = await agent.get<Currency[]>('/currencies')
      return response.data;
    }
  })

  return {currencies, isPending}
}