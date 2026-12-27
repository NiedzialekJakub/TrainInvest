import { Grid} from "@mui/material";
import CurrenciesList from "./CurrenciesList";

export default function CurrenciesDashboard() {
  return (
    <Grid container>
        <Grid size={12}>
            <CurrenciesList/>
        </Grid>
    </Grid>
  )
}
