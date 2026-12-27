import { Grid} from "@mui/material";
import CurrenciesList from "./CurrenciesList";

type Props = {
    currencies: Currency[]
    currenciesLiveRates: CurrencyLiveRate[]
    currenciesRatesHistory: CurrencyRateHistory[]
}

export default function CurrenciesDashboard({currencies, currenciesLiveRates, currenciesRatesHistory}: Props) {
  return (
    <Grid container>
        <Grid size={12}>
            <CurrenciesList 
            currencies={currencies} 
            currenciesLiveRates={currenciesLiveRates} 
            currenciesRatesHistory={currenciesRatesHistory}
            />
        </Grid>
    </Grid>
  )
}
