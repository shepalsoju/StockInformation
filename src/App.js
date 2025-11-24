import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Container, TextField, Box } from '@mui/material';
import StockChart from './components/StockChart';
import useChartStore from './store/chartStore';

function App() {
  const [symbol, setSymbol] = useState('IBM');
  const fetchData = useChartStore((state) => state.fetchData);
  const storeSymbol = useChartStore((state) => state.symbol);

  useEffect(() => {
    // Fetch initial data for the default symbol
    fetchData(storeSymbol);
  }, [fetchData, storeSymbol]);

  const handleSymbolChange = (event) => {
    setSymbol(event.target.value);
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      fetchData(symbol.toUpperCase());
    }
  };

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            Stock Chart App
          </Typography>
        </Toolbar>
      </AppBar>
      <Container>
        <Box sx={{ my: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Search for a stock
          </Typography>
          <TextField
            id="stock-search"
            label="Stock Symbol (e.g., AAPL, GOOG)"
            variant="outlined"
            value={symbol}
            onChange={handleSymbolChange}
            onKeyPress={handleKeyPress}
            fullWidth
          />
          <StockChart />
        </Box>
      </Container>
    </div>
  );
}

export default App;
