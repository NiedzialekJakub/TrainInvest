import { Box } from "@mui/material"
import CurrenciesCard from "./CurrenciesCard"
import { useCurrencies, useHistoryCurrencies, useLiveCurrencies } from "../../../lib/hooks/useCurrencies"

export default function CurrenciesList() {

    const {currencies} = useCurrencies();
    const {currenciesLiveRates} = useLiveCurrencies();
    const {currenciesRatesHistory} = useHistoryCurrencies();

    return (
        <Box sx={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', columnGap: 18, rowGap: 3}}>
            {currencies?.map(currency =>(
                <CurrenciesCard 
                    key={currency.id} 
                    currency={currency}
                    currencyLiveRate={currenciesLiveRates.find(r => r.currencyId == currency.id)}
                    currenciesRatesHistory={currenciesRatesHistory.filter(c => c.currencyId == currency.id)}
                />
            ))}
        </Box>
    )
}
