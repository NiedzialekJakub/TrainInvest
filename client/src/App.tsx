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
    <div>
      <h3 className="app" style={{ color: 'red'}}>Train Invest</h3>
      <ul>
        {currencies.map((currency) => (
          <li key={currency.id}>{currency.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
