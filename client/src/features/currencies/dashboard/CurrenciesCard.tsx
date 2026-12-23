import { Button, Card, CardActions, CardContent, Typography } from "@mui/material"

type Props = {
    currency: Currency
    currencyLiveRate?: CurrencyLiveRate
}

export default function CurrenciesCard({currency, currencyLiveRate}: Props) {
  return (
    <Card sx={{borderRadius: 3}}>
        <CardContent>
            <Typography variant="h5">{currency.name}</Typography>
            <Typography variant="subtitle1">{currency.shortcut}</Typography>
            <Typography variant="body2">{currencyLiveRate?.rate}</Typography>
            <Typography variant="body2">Rate from: {currencyLiveRate?.date}</Typography>
        </CardContent>
        <CardActions sx={{display: 'flex', justifyContent: 'space-between', pb: 2}}>
            <Button size="medium" variant="contained">Show Details</Button>
        </CardActions>
    </Card>
  )
}
