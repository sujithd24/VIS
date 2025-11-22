import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Table,
  Typography,
  Input,
  IconButton,
  Select,
  Option,
  Chip,
  Sheet,
} from '@mui/joy';
import { Search, Edit } from '@mui/icons-material';

const Orders = () => {
  const [orders, setOrders] = useState([
    {
      id: 'ORD-001',
      customer: 'John Doe',
      email: 'john@example.com',
      items: 2,
      total: 949.98,
      status: 'pending',
      date: '2024-01-15',
    },
    {
      id: 'ORD-002',
      customer: 'Jane Smith',
      email: 'jane@example.com',
      items: 1,
      total: 49.99,
      status: 'shipped',
      date: '2024-01-14',
    },
    {
      id: 'ORD-003',
      customer: 'Bob Johnson',
      email: 'bob@example.com',
      items: 3,
      total: 1899.97,
      status: 'delivered',
      date: '2024-01-13',
    },
    {
      id: 'ORD-004',
      customer: 'Alice Brown',
      email: 'alice@example.com',
      items: 1,
      total: 899.99,
      status: 'cancelled',
      date: '2024-01-12',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const statusColors = {
    pending: 'warning',
    shipped: 'info',
    delivered: 'success',
    cancelled: 'danger',
  };

  const handleStatusUpdate = (orderId, newStatus) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Box>
      <Typography level="h1" sx={{ mb: 3 }}>
        Orders Management
      </Typography>

      <Card>
        <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', gap: 2, flexWrap: 'wrap' }}>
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
        <Sheet sx={{ overflow: 'auto' }}>
          <Table sx={{ '& tr > *': { textAlign: 'left' } }}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.email}</td>
                  <td>{order.items}</td>
                  <td>${order.total.toFixed(2)}</td>
                  <td>
                    <Chip color={statusColors[order.status]} variant="soft">
                      {order.status}
                    </Chip>
                  </td>
                  <td>{order.date}</td>
                  <td>
                    <Select
                      value={order.status}
                      onChange={(e, value) => handleStatusUpdate(order.id, value)}
                      size="sm"
                      sx={{ minWidth: 120 }}
                    >
                      <Option value="pending">Pending</Option>
                      <Option value="shipped">Shipped</Option>
                      <Option value="delivered">Delivered</Option>
                      <Option value="cancelled">Cancelled</Option>
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Sheet>
      </Card>
    </Box>
  );
};

export default Orders;

