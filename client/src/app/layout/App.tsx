import { Box, Container, CssBaseline} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react"
import NavBar from "./NavBar";
import CurrenciesDashboard from "../../features/currencies/dashboard/CurrenciesDashboard";

function App() {

  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [currenciesLiveRates, setCurrenciesLiveRates] = useState<CurrencyLiveRate[]>([]);
  const [currenciesRatesHistory, setCurrenciesRatesHistory] = useState<CurrencyRateHistory[]>([]);

  useEffect(() => {
    axios.get<Currency[]>('https://localhost:5001/api/currencies')
      .then(response => setCurrencies(response.data))
      .catch(error => console.error('Error fetching currencies:', error));
  }, []);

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
        <CurrenciesDashboard 
        currencies={currencies} 
        currenciesLiverates={currenciesLiveRates} 
        currenciesRatesHistory={currenciesRatesHistory}
        />
      </Container>
    </Box>
  )
}

export default App
