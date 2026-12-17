import { List, ListItem, ListItemText } from "@mui/material";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react"

function App() {

  const [currencies, setCurrencies] = useState<Currencies[]>([]);

  useEffect(() => {
    fetch('https://localhost:5001/api/currencies')
      .then(response => response.json())
      .then(data => setCurrencies(data))
      .catch(error => console.error('Error fetching currencies:', error));
  }, []);

  return (
    <>
      <Typography variant="h3">Train Invest</Typography>
      <List>
        {currencies.map(currency => (
          <ListItem key={currency.id}>
            <ListItemText>{currency.name}</ListItemText>
          </ListItem>
        ))}
      </List>
    </>
  )
}

export default App
