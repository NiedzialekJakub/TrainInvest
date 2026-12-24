import { Grid} from "@mui/material";
import CurrenciesList from "./CurrenciesList";

type Props = {
    currencies: Currency[]
    currenciesLiverates: CurrencyLiveRate[]
    currenciesRatesHistory: CurrencyRateHistory[]
}

export default function CurrenciesDashboard({currencies, currenciesLiverates, currenciesRatesHistory}: Props) {
  return (
    <Grid container>
        <Grid size={12}>
            <CurrenciesList 
            currencies={currencies} 
            currenciesLiveRates={currenciesLiverates} 
            currenciesRatesHistory={currenciesRatesHistory}
            />
        </Grid>
    </Grid>
  )
}
