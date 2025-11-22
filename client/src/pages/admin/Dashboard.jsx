import { Box, Card, Typography } from '@mui/joy';
import {
  ShoppingCart,
  Inventory,
  AttachMoney,
  TrendingUp,
} from '@mui/icons-material';

const StatCard = ({ icon: Icon, title, value, color = 'primary' }) => (
  <Card sx={{ p: 3 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box
        sx={{
          p: 2,
          borderRadius: 'md',
          bgcolor: `${color}.softBg`,
          color: `${color}.softColor`,
        }}
      >
        <Icon />
      </Box>
      <Box>
        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
          {title}
        </Typography>
        <Typography level="h2">{value}</Typography>
      </Box>
    </Box>
  </Card>
);

const Dashboard = () => {
  // Mock data - in production, this would come from an API
  const stats = {
    totalOrders: 1247,
    totalProducts: 48,
    totalRevenue: '$124,580',
    growth: '+12.5%',
  };

  return (
    <Box>
      <Typography level="h1" sx={{ mb: 4 }}>
        Dashboard Overview
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
          gap: 2,
          mb: 4,
        }}
      >
        <StatCard
          icon={ShoppingCart}
          title="Total Orders"
          value={stats.totalOrders}
          color="primary"
        />
        <StatCard
          icon={Inventory}
          title="Total Products"
          value={stats.totalProducts}
          color="success"
        />
        <StatCard
          icon={AttachMoney}
          title="Total Revenue"
          value={stats.totalRevenue}
          color="warning"
        />
        <StatCard
          icon={TrendingUp}
          title="Growth"
          value={stats.growth}
          color="info"
        />
      </Box>

      <Card sx={{ p: 3 }}>
        <Typography level="h3" sx={{ mb: 2 }}>
          Recent Activity
        </Typography>
        <Typography level="body-md" sx={{ color: 'text.secondary' }}>
          Recent orders, product updates, and system activities will appear here.
        </Typography>
      </Card>
    </Box>
  );
};

export default Dashboard;

