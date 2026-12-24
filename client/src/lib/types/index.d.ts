type Currency = {
    id: string;
    name: string;
    shortcut: string;
}

type CurrencyLiveRate = {
    id: string;
    currencyId: string;
    date: string;
    rate: number;
}

type CurrencyRateHistory = {
    id: string;
    currencyId: string;
    date: string;
    rate: number;    
}