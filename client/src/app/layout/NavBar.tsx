import { Box, AppBar, Toolbar, Typography, Container, MenuList, MenuItem } from "@mui/material";
import { NavLink } from "react-router";

export default function NavBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundImage: 'linear-gradient(135deg, #731845, #ae2168 69%, #ec4899 89%)'}}>
        <Container maxWidth='xl'>
            <Toolbar sx={{display: 'flex', justifyContent: 'space-between'}}>
                <MenuList sx={{display: 'flex', padding: 0, gap: 50}}>
                    <MenuItem component={NavLink} to='/' sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                        <Typography variant="h4" sx={{fontWeight: 'bold'}}>Home</Typography>
                    </MenuItem>
                    <MenuItem component={NavLink} to='/currencies' sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                        <Typography variant="h4" sx={{fontWeight: 'bold'}}>Currencies</Typography>
                    </MenuItem>
                    <MenuItem component={NavLink} to='/wallet' sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                        <Typography variant="h4" sx={{fontWeight: 'bold'}}>Wallet</Typography>
                    </MenuItem>
                </MenuList>
            </Toolbar>
        </Container>
      </AppBar>
    </Box>

  )
}
