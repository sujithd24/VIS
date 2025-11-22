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
  Modal,
  ModalDialog,
  ModalClose,
  FormControl,
  FormLabel,
  Textarea,
} from '@mui/joy';
import { Search, Edit, Visibility } from '@mui/icons-material';

const Returns = () => {
  const [returns, setReturns] = useState([
    {
      id: 'RET-001',
      orderId: 'ORD-001',
      customer: 'John Doe',
      product: 'Premium Memory Foam Mattress',
      reason: 'Defective product',
      status: 'pending',
      requestedDate: '2024-01-15',
      amount: 899.99,
    },
    {
      id: 'RET-002',
      orderId: 'ORD-002',
      customer: 'Jane Smith',
      product: 'Orthopedic Pillow',
      reason: 'Not satisfied',
      status: 'approved',
      requestedDate: '2024-01-14',
      amount: 49.99,
    },
    {
      id: 'RET-003',
      orderId: 'ORD-003',
      customer: 'Bob Johnson',
      product: 'Memory Foam Mattress',
      reason: 'Wrong size',
      status: 'rejected',
      requestedDate: '2024-01-13',
      amount: 899.99,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [openModal, setOpenModal] = useState(false);
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [notes, setNotes] = useState('');

  const statusColors = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger',
    processed: 'info',
  };

  const handleStatusUpdate = (returnId, newStatus) => {
    setReturns(
      returns.map((ret) =>
        ret.id === returnId ? { ...ret, status: newStatus } : ret
      )
    );
  };

  const handleViewDetails = (returnItem) => {
    setSelectedReturn(returnItem);
    setNotes('');
    setOpenModal(true);
  };

  const handleProcessReturn = () => {
    if (selectedReturn) {
      handleStatusUpdate(selectedReturn.id, 'processed');
      setOpenModal(false);
    }
  };

  const filteredReturns = returns.filter((returnItem) => {
    const matchesSearch =
      returnItem.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      returnItem.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      returnItem.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || returnItem.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Box>
      <Typography level="h1" sx={{ mb: 3 }}>
        Returns Management
      </Typography>

      <Card>
        <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Input
            placeholder="Search returns..."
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
            <Option value="approved">Approved</Option>
            <Option value="rejected">Rejected</Option>
            <Option value="processed">Processed</Option>
          </Select>
        </Box>
        <Sheet sx={{ overflow: 'auto' }}>
          <Table sx={{ '& tr > *': { textAlign: 'left' } }}>
            <thead>
              <tr>
                <th>Return ID</th>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Reason</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Requested Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReturns.map((returnItem) => (
                <tr key={returnItem.id}>
                  <td>{returnItem.id}</td>
                  <td>{returnItem.orderId}</td>
                  <td>{returnItem.customer}</td>
                  <td>{returnItem.product}</td>
                  <td>{returnItem.reason}</td>
                  <td>${returnItem.amount.toFixed(2)}</td>
                  <td>
                    <Chip color={statusColors[returnItem.status]} variant="soft">
                      {returnItem.status}
                    </Chip>
                  </td>
                  <td>{returnItem.requestedDate}</td>
                  <td>
                    <IconButton
                      variant="soft"
                      color="primary"
                      size="sm"
                      onClick={() => handleViewDetails(returnItem)}
                    >
                      <Visibility />
                    </IconButton>
                    <Select
                      value={returnItem.status}
                      onChange={(e, value) => handleStatusUpdate(returnItem.id, value)}
                      size="sm"
                      sx={{ minWidth: 120, ml: 1 }}
                    >
                      <Option value="pending">Pending</Option>
                      <Option value="approved">Approved</Option>
                      <Option value="rejected">Rejected</Option>
                      <Option value="processed">Processed</Option>
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Sheet>
      </Card>

      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <ModalDialog sx={{ maxWidth: 600 }}>
          <ModalClose />
          <Typography level="h2" sx={{ mb: 2 }}>
            Return Details
          </Typography>
          {selectedReturn && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Return ID
                </Typography>
                <Typography level="body-md">{selectedReturn.id}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Order ID
                </Typography>
                <Typography level="body-md">{selectedReturn.orderId}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Customer
                </Typography>
                <Typography level="body-md">{selectedReturn.customer}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Product
                </Typography>
                <Typography level="body-md">{selectedReturn.product}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Reason
                </Typography>
                <Typography level="body-md">{selectedReturn.reason}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Refund Amount
                </Typography>
                <Typography level="body-md">${selectedReturn.amount.toFixed(2)}</Typography>
              </Box>
              <FormControl>
                <FormLabel>Admin Notes</FormLabel>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  minRows={3}
                  placeholder="Add notes about this return..."
                />
              </FormControl>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                <Button variant="outlined" onClick={() => setOpenModal(false)}>
                  Close
                </Button>
                {selectedReturn.status === 'approved' && (
                  <Button variant="solid" onClick={handleProcessReturn}>
                    Process Return
                  </Button>
                )}
              </Box>
            </Box>
          )}
        </ModalDialog>
      </Modal>
    </Box>
  );
};

export default Returns;

