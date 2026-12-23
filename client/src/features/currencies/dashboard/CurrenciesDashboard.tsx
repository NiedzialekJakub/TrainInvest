import { Grid, List, ListItem, ListItemText } from "@mui/material";

type Props = {
    currencies: Currencies[]
}

export default function CurrenciesDashboard({currencies}: Props) {
  return (
    <Grid container>
        <Grid size={9}>
            <List>
            {currencies.map(currency => (
                <ListItem key={currency.id}>
                <ListItemText>{currency.name}</ListItemText>
                </ListItem>
            ))}
            </List>
        </Grid>
    </Grid>
  )
}
