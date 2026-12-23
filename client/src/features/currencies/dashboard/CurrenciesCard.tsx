import { Button, Card, CardActions, CardContent, CardMedia, Typography } from "@mui/material"

type Props = {
    currency: Currency
    currencyLiveRate?: CurrencyLiveRate
}

export default function CurrenciesCard({currency, currencyLiveRate}: Props) {
  return (
    <Card sx={{borderRadius: 3, background: '#e2e8f071'}}>
        <CardContent sx={{color: 'white'}}>
            <Typography variant="h5">{currency.name}</Typography>
            <Typography variant="subtitle1">{currency.shortcut}</Typography>
            <Typography variant="body2">{currencyLiveRate?.rate}</Typography>
            <Typography variant="body2">Rate from: {currencyLiveRate?.date}</Typography>
            <CardMedia component="img" src={`/images/${currency.shortcut}.jpg`}/>
        </CardContent>
        <CardActions sx={{display: 'flex', justifyContent: 'space-between', pb: 2}}>
            <Button size="medium" sx={{background: '#ae2168', color: 'white'}}>Show Details</Button>
        </CardActions>
    </Card>
  )
}
