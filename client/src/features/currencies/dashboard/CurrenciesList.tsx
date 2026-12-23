import { Box } from "@mui/material"
import CurrenciesCard from "./CurrenciesCard"

type Props = {
    currencies: Currency[]
    currenciesLiveRates: CurrencyLiveRate[]
}

export default function CurrenciesList({currencies, currenciesLiveRates}: Props) {
  return (
    <Box sx={{display: 'flex', flexDirection: 'column', gap: 3}}>
        {currencies.map(currency =>(
            <CurrenciesCard 
                key={currency.id} 
                currency={currency}
                currencyLiveRate={currenciesLiveRates.find(r => r.currencyId == currency.id)} 
            />
        ))}
    </Box>
  )
}
