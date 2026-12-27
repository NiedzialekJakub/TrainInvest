import { Box, Typography } from '@mui/material'
import { useParams } from 'react-router'
import {useCurrencies, useHistoryCurrencies } from '../../../lib/hooks/useCurrencies';

export default function CurrenciesDetails() {

    const {id} = useParams();
    const {currencyRatesHistory} = useHistoryCurrencies(id);
    const {currency} = useCurrencies(id);

    return (
        <Box>
            {currencyRatesHistory?.map(currencyRateHistory => {
                return <Typography key={currencyRateHistory.id}>name: {currency?.name} date: {currencyRateHistory.date} {currencyRateHistory.rate}</Typography>
            })}
        </Box>
        
    )
}
