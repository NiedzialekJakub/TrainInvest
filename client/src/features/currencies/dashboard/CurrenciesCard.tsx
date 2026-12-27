import { Box, Button, Card, CardActions, CardContent, CardMedia, Typography } from "@mui/material"
import { Link } from "react-router"

type Props = {
    currency: Currency
    currencyLiveRate?: CurrencyLiveRate
    currenciesRatesHistory: CurrencyRateHistory[]
}

export default function CurrenciesCard({currency, currencyLiveRate, currenciesRatesHistory}: Props) {
    const formattedRate = currencyLiveRate?.rate !== undefined ? Number(currencyLiveRate.rate).toFixed(4) : "-";
    const formattedDate = currencyLiveRate?.date ? new Date(currencyLiveRate.date).toLocaleString("pl-PL") : "-";
    const lastExchangeRateFromHistory = currenciesRatesHistory.at(-1);
    const difference = currencyLiveRate?.rate !== undefined && lastExchangeRateFromHistory?.rate !== undefined 
        ? (currencyLiveRate?.rate - lastExchangeRateFromHistory?.rate) / lastExchangeRateFromHistory?.rate * 100 : undefined;
    const formattedDifference = difference?.toLocaleString('pl-PL', {
        maximumFractionDigits: 6,
        signDisplay: 'exceptZero'
    });

    const differenceColor = difference === undefined || difference === 0 ? 'text.secondary'
        : difference > 0 ? 'success.main' : 'error.main'

    return (
        <Card sx={{
            width: 400,
            borderRadius: 10, 
            background: '#e2e8f027', 
            display: 'flex', 
            justifyContent: "space-between",
            alignItems: "stretch",
            gap: 2,
            color: "white",
            border: "1px solid rgba(238, 6, 141, 0.95)",
            borderWidth: 4
            }}>
                <Box sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    flex: 1,
                    minWidth: 0,
                    ml: 3
                    }}>
                    <CardContent >
                        <Typography noWrap variant="h5"sx={{fontWeight: 'bold', fontSize: '1.25rem'}}>{currency.name}</Typography>
                        <Typography variant="subtitle1"sx={{fontWeight: 'bold'}}>{currency.shortcut}</Typography>
                        <Typography variant="body2" sx={{fontWeight: 'bold'}}>Rate: {formattedRate}</Typography>
                        <Typography variant="body2" sx={{fontWeight: 'bold'}}>Rate from: {formattedDate}</Typography>
                        <Typography variant="body2" sx={{color: differenceColor, fontWeight: 'bold', fontSize: '1.25rem'}}>{formattedDifference}%</Typography>
                    </CardContent>

                    <CardActions sx={{display: 'flex', justifyContent: 'space-between', pb: 2}}>
                        <Button
                        component={Link} to={`/currencies/${currency.id}`}
                        size="medium" 
                        sx={{
                            background: '#ae2168', 
                            color: 'white', 
                            border: "1px solid #18181b", 
                            borderWidth: 3, 
                            borderRadius: 7, 
                            fontWeight: 'bold'}}>
                            Show Details
                            </Button>
                    </CardActions>
                </Box>

                <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    width: 104,
                    mr: 3
                }}>
                    <CardMedia 
                    component="img" 
                    height="80" 
                    sx={{objectFit: "fill", border: "1px solid rgba(238, 6, 141, 0.95)", borderWidth: 3, borderRadius: 7}} 
                    src={`/images/${currency.shortcut}.jpg`}
                    />
                </Box>

        </Card>
  )
}
