import { Group } from "@mui/icons-material";
import { Box, AppBar, Toolbar, Typography, Button, Container } from "@mui/material";

export default function NavBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundImage: 'linear-gradient(135deg, #182a73, #218aae 69%, #20a7aac 89%)'}}>
        <Container maxWidth='xl'>
            <Toolbar sx={{display: 'flex', justifyContent: 'space-between'}}>
                <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                    <Group fontSize="large" />
                    <Typography variant="h4" component='div' sx={{fontWeight: 'bold'}}>
                        Train Invest
                    </Typography>
                </Box>
                
                <Box sx={{display: 'flex', gap: 2}}>
                    <Button sx={{fontSize: '1.2rem', color: 'white', fontWeight: 'bold'}}>
                        Currencies
                    </Button>
                    <Button sx={{fontSize: '1.2rem', color: 'white', fontWeight: 'bold'}}>
                        About
                    </Button>
                    <Button sx={{fontSize: '1.2rem', color: 'white', fontWeight: 'bold'}}>
                        Contact
                    </Button>
                </Box>
                <Button size="large" variant="contained" color="warning">Wallet</Button>
            </Toolbar>
        </Container>
      </AppBar>
    </Box>

  )
}
