import { Box, Container, CssBaseline, Typography} from "@mui/material";
import NavBar from "./NavBar";
import CurrenciesDashboard from "../../features/currencies/dashboard/CurrenciesDashboard";
import { useCurrencies, useHistoryCurrencies, useLiveCurrencies } from "../../lib/hooks/useCurrencies";

function App() {

  const {currencies, isPending, isError} = useCurrencies();
  const {currenciesLiveRates} = useLiveCurrencies();
  const {currenciesRatesHistory} = useHistoryCurrencies();

  return (
    <Box sx={{bgcolor: '#18181b'}}>
    <CssBaseline/>
      <NavBar/>
      <Container maxWidth='xl' sx={{mt: 3, ml: 2, mr: 1}}>
            {isPending ? (
              <Typography>Loading...</Typography>
            ) : isError || !currencies ? (
              <Typography color="error">Error during downloading currencies</Typography>
            ) : (
            <CurrenciesDashboard 
              currencies={currencies} 
              currenciesLiveRates={currenciesLiveRates} 
              currenciesRatesHistory={currenciesRatesHistory}
            />
          )}
        
      </Container>
    </Box>
  )
}

export default App
