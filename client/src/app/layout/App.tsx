import { Container, CssBaseline, List, ListItem, ListItemText } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react"
import NavBar from "./NavBar";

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
        <List>
          {currencies.map(currency => (
            <ListItem key={currency.id}>
              <ListItemText>{currency.name}</ListItemText>
            </ListItem>
          ))}
        </List>
      </Container>
    </>
  )
}

export default App
