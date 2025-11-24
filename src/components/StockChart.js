import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import useChartStore from '../store/chartStore';
import { Box, CircularProgress, Typography } from '@mui/material';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const StockChart = () => {
  const { data, loading, error } = useChartStore();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center" sx={{ mt: 4 }}>
        Error: {error}
      </Typography>
    );
  }

  if (!data) {
    return (
      <Box sx={{ mt: 4, height: 400, border: '1px dashed grey', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography>Enter a stock symbol to see the chart.</Typography>
      </Box>
    );
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: data.datasets[0].label,
      },
    },
  };

  return <Line options={options} data={data} />;
};

export default StockChart;
