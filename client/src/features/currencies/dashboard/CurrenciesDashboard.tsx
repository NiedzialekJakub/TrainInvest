import { Grid} from "@mui/material";
import CurrenciesList from "./CurrenciesList";

type Props = {
    currencies: Currency[]
    currenciesLiverates: CurrencyLiveRate[]
}

export default function CurrenciesDashboard({currencies, currenciesLiverates}: Props) {
  return (
    <Grid container>
        <Grid size={12}>
            <CurrenciesList currencies={currencies} currenciesLiveRates={currenciesLiverates}/>
        </Grid>
    </Grid>
  )
}
