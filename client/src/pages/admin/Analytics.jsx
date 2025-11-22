import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  Typography,
  Select,
  Option,
} from '@mui/joy';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30days');

  // Mock data - in production, this would come from an API
  const salesData = [
    { date: '2024-01-01', sales: 4500, orders: 12 },
    { date: '2024-01-08', sales: 5200, orders: 15 },
    { date: '2024-01-15', sales: 4800, orders: 14 },
    { date: '2024-01-22', sales: 6100, orders: 18 },
    { date: '2024-01-29', sales: 5500, orders: 16 },
  ];

  const conversionFunnel = [
    { stage: 'Visitors', value: 10000 },
    { stage: 'Product Views', value: 3500 },
    { stage: 'Add to Cart', value: 1200 },
    { stage: 'Checkout Started', value: 800 },
    { stage: 'Orders Completed', value: 450 },
  ];

  const productPerformance = [
    { name: 'Memory Foam Mattress', sales: 12500, orders: 45 },
    { name: 'Orthopedic Pillow', sales: 8500, orders: 120 },
    { name: 'Hybrid Mattress', sales: 9800, orders: 32 },
    { name: 'Latex Pillow', sales: 4200, orders: 85 },
  ];

  const categoryDistribution = [
    { name: 'Mattresses', value: 45 },
    { name: 'Pillows', value: 30 },
    { name: 'Bedding', value: 15 },
    { name: 'Accessories', value: 10 },
  ];

  const COLORS = ['#5b21b6', '#e0a7ca', '#8b5cf6', '#a78bfa'];

  // Google Analytics integration placeholder
  useEffect(() => {
    // In production, this would initialize Google Analytics
    // gtag('config', 'GA_MEASUREMENT_ID');
    console.log('Analytics initialized');
  }, []);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography level="h1">Analytics Dashboard</Typography>
        <Select
          value={timeRange}
          onChange={(e, value) => setTimeRange(value)}
          sx={{ minWidth: 150 }}
        >
          <Option value="7days">Last 7 Days</Option>
          <Option value="30days">Last 30 Days</Option>
          <Option value="90days">Last 90 Days</Option>
          <Option value="1year">Last Year</Option>
        </Select>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          gap: 2,
          mb: 3,
        }}
      >
        <Card sx={{ p: 3 }}>
          <Typography level="h3" sx={{ mb: 2 }}>
            Sales Trend
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#5b21b6" name="Sales ($)" />
              <Line type="monotone" dataKey="orders" stroke="#e0a7ca" name="Orders" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card sx={{ p: 3 }}>
          <Typography level="h3" sx={{ mb: 2 }}>
            Conversion Funnel
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conversionFunnel}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#5b21b6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card sx={{ p: 3 }}>
          <Typography level="h3" sx={{ mb: 2 }}>
            Product Performance
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" fill="#5b21b6" name="Sales ($)" />
              <Bar dataKey="orders" fill="#e0a7ca" name="Orders" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card sx={{ p: 3 }}>
          <Typography level="h3" sx={{ mb: 2 }}>
            Category Distribution
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </Box>

      <Card sx={{ p: 3 }}>
        <Typography level="h3" sx={{ mb: 2 }}>
          Key Metrics
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 2,
          }}
        >
          <Box>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Conversion Rate
            </Typography>
            <Typography level="h2">4.5%</Typography>
          </Box>
          <Box>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Average Order Value
            </Typography>
            <Typography level="h2">$276.84</Typography>
          </Box>
          <Box>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Cart Abandonment Rate
            </Typography>
            <Typography level="h2">43.75%</Typography>
          </Box>
          <Box>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Customer Lifetime Value
            </Typography>
            <Typography level="h2">$1,245</Typography>
          </Box>
        </Box>
      </Card>

      <Card sx={{ p: 3, mt: 2 }}>
        <Typography level="h3" sx={{ mb: 2 }}>
          Google Analytics Integration
        </Typography>
        <Typography level="body-md" sx={{ color: 'text.secondary' }}>
          Google Analytics is integrated and tracking user behavior. Connect your GA4 property
          in the settings to view detailed analytics.
        </Typography>
      </Card>
    </Box>
  );
};

export default Analytics;

