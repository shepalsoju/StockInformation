import { create } from 'zustand';
import axios from 'axios';

const useChartStore = create((set) => ({
  symbol: 'IBM',
  data: null,
  loading: false,
  error: null,
  setSymbol: (symbol) => set({ symbol }),
  fetchData: async (symbol) => {
    set({ loading: true, error: null });
    try {
      // IMPORTANT: Replace 'YOUR_API_KEY' with your own Alpha Vantage API key.
      const apiKey = 'YOUR_API_KEY';
      const response = await axios.get(
        `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${apiKey}`
      );

      const timeSeries = response.data['Time Series (Daily)'];
      if (!timeSeries) {
        throw new Error('No time series data found for the given symbol.');
      }

      const chartData = {
        labels: Object.keys(timeSeries).reverse(),
        datasets: [
          {
            label: `${symbol} Stock Price`,
            data: Object.values(timeSeries).map(d => d['4. close']).reverse(),
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1,
          },
        ],
      };

      set({ data: chartData, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false, data: null });
    }
  },
}));

export default useChartStore;
