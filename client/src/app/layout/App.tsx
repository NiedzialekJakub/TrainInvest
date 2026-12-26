import { Box, Container, CssBaseline, Typography} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react"
import NavBar from "./NavBar";
import CurrenciesDashboard from "../../features/currencies/dashboard/CurrenciesDashboard";
import { useCurrencies } from "../../lib/types/hooks/useCurrencies";

function App() {

  const {currencies, isPending} = useCurrencies();
  const [currenciesLiveRates, setCurrenciesLiveRates] = useState<CurrencyLiveRate[]>([]);
  const [currenciesRatesHistory, setCurrenciesRatesHistory] = useState<CurrencyRateHistory[]>([]);

  useEffect(() => {
    axios.get<CurrencyLiveRate[]>('https://localhost:5001/api/currencieslive')
      .then(response => setCurrenciesLiveRates(response.data))
      .catch(error => console.error('Error fetching live rates: ', error));
  }, []);

  useEffect(() => {
    axios.get<CurrencyRateHistory[]>('https://localhost:5001/api/currencieshistory')
      .then(response => setCurrenciesRatesHistory(response.data))
      .catch(error => console.error('Error fetching rates history: ', error));
  }, []);

  return (
    <Box sx={{bgcolor: '#18181b'}}>
    <CssBaseline/>
      <NavBar/>
      <Container maxWidth='xl' sx={{mt: 3, ml: 2, mr: 1}}>
        {!currencies || isPending ? (
          <Typography>Loading...</Typography> ) : (
            <CurrenciesDashboard 
              currencies={currencies} 
              currenciesLiverates={currenciesLiveRates} 
              currenciesRatesHistory={currenciesRatesHistory}
            />
          )}
        
      </Container>
    </Box>
  )
}

export default App
