import { createBrowserRouter } from "react-router";
import App from "../layout/App";
import HomePage from "../../features/home/HomePage";
import CurrenciesDashboard from "../../features/currencies/dashboard/CurrenciesDashboard";
import CurrenciesDetails from "../../features/currencies/details/CurrenciesDetails";
import Wallet from "../../features/wallet/Wallet";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children: [
            {path: '', element: <HomePage/>},
            {path: 'currencies', element: <CurrenciesDashboard/>},
            {path: 'currenciesDetails', element: <CurrenciesDetails/>},
            {path: 'wallet', element: <Wallet/>}
        ]
    }
])