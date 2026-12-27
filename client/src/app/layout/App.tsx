import { Box, Container, CssBaseline} from "@mui/material";
import NavBar from "./NavBar";
import CurrenciesDashboard from "../../features/currencies/dashboard/CurrenciesDashboard";
import { Outlet } from "react-router";

function App() {

  return (
    <Box sx={{bgcolor: '#18181b'}}>
    <CssBaseline/>
      <NavBar/>
      <Container maxWidth='xl' sx={{mt: 3, ml: 2, mr: 1}}>
            <Outlet/>
            <CurrenciesDashboard/>
        
      </Container>
    </Box>
  )
}

export default App
