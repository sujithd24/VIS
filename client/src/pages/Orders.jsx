import { useState } from 'react';
import {
  Box,
  Card,
  Typography,
  Chip,
  Button,
  Select,
  Option,
  Input,
} from '@mui/joy';
import { Search, Visibility } from '@mui/icons-material';
import { useSelector } from 'react-redux';

const Orders = () => {
  const { user } = useSelector((state) => state.auth);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock orders data - in production, fetch from API
  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'delivered',
      items: [
        { name: 'Premium Memory Foam Mattress', quantity: 1, price: 899.99 },
      ],
      total: 899.99,
      shippingAddress: '123 Main St, City, State 12345',
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      status: 'shipped',
      items: [
        { name: 'Orthopedic Pillow', quantity: 2, price: 49.99 },
      ],
      total: 99.98,
      shippingAddress: '123 Main St, City, State 12345',
    },
    {
      id: 'ORD-003',
      date: '2024-01-05',
      status: 'pending',
      items: [
        { name: 'Hybrid Mattress', quantity: 1, price: 1099.99 },
        { name: 'Memory Foam Pillow', quantity: 1, price: 39.99 },
      ],
      total: 1139.98,
      shippingAddress: '123 Main St, City, State 12345',
    },
  ];

  const statusColors = {
    pending: 'warning',
    shipped: 'info',
    delivered: 'success',
    cancelled: 'danger',
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
      <Typography level="h1" sx={{ mb: 3 }}>
        My Orders
      </Typography>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          mb: 3,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <Input
          placeholder="Search orders..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          startDecorator={<Search />}
          sx={{ flex: 1, minWidth: 200 }}
        />
        <Select
          value={statusFilter}
          onChange={(e, value) => setStatusFilter(value)}
          sx={{ minWidth: 150 }}
        >
          <Option value="all">All Status</Option>
          <Option value="pending">Pending</Option>
          <Option value="shipped">Shipped</Option>
          <Option value="delivered">Delivered</Option>
          <Option value="cancelled">Cancelled</Option>
        </Select>
      </Box>

      {filteredOrders.length === 0 ? (
        <Card sx={{ p: 4, textAlign: 'center' }}>
          <Typography level="body-lg" sx={{ color: 'text.secondary' }}>
            No orders found
          </Typography>
        </Card>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {filteredOrders.map((order) => (
            <Card key={order.id} sx={{ p: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  mb: 2,
                  flexWrap: 'wrap',
                  gap: 2,
                }}
              >
                <Box>
                  <Typography level="title-md" sx={{ mb: 1 }}>
                    Order #{order.id}
                  </Typography>
                  <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                    Placed on {order.date}
                  </Typography>
                </Box>
                <Chip color={statusColors[order.status]} variant="soft">
                  {order.status}
                </Chip>
              </Box>

              <Box sx={{ mb: 2 }}>
                {order.items.map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      mb: 1,
                    }}
                  >
                    <Typography level="body-md">
                      {item.name} x{item.quantity}
                    </Typography>
                    <Typography level="body-md">
                      ${(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  pt: 2,
                  borderTop: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Box>
                  <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                    Shipping to: {order.shippingAddress}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Typography level="title-lg">
                    Total: ${order.total.toFixed(2)}
                  </Typography>
                  <Button variant="outlined" size="sm" startDecorator={<Visibility />}>
                    View Details
                  </Button>
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Orders;

