import { Container, CssBaseline} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react"
import NavBar from "./NavBar";
import CurrenciesDashboard from "../../features/currencies/dashboard/CurrenciesDashboard";

function App() {

  const [currencies, setCurrencies] = useState<Currencies[]>([]);

  useEffect(() => {
    axios.get<Currencies[]>('https://localhost:5001/api/currencies')
      .then(response => setCurrencies(response.data))
      .catch(error => console.error('Error fetching currencies:', error));
  }, []);

  return (
    <>
    <CssBaseline/>
      <NavBar/>
      <Container maxWidth='xl' sx={{mt: 3}}>
        <CurrenciesDashboard currencies={currencies}/>
      </Container>
    </>
  )
}

export default App
