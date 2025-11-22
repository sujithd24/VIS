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
import { Search, Visibility, Edit } from '@mui/icons-material';

const Warranty = () => {
  const [claims, setClaims] = useState([
    {
      id: 'WAR-001',
      orderId: 'ORD-001',
      customer: 'John Doe',
      product: 'Premium Memory Foam Mattress',
      issue: 'Sagging after 6 months',
      status: 'pending',
      submittedDate: '2024-01-15',
      warrantyType: 'Standard (5 years)',
    },
    {
      id: 'WAR-002',
      orderId: 'ORD-002',
      customer: 'Jane Smith',
      product: 'Orthopedic Pillow',
      issue: 'Zipper broken',
      status: 'approved',
      submittedDate: '2024-01-14',
      warrantyType: 'Standard (2 years)',
    },
    {
      id: 'WAR-003',
      orderId: 'ORD-003',
      customer: 'Bob Johnson',
      product: 'Memory Foam Mattress',
      issue: 'Cover tearing',
      status: 'rejected',
      submittedDate: '2024-01-13',
      warrantyType: 'Standard (5 years)',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [openModal, setOpenModal] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [resolution, setResolution] = useState('');

  const statusColors = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger',
    resolved: 'info',
  };

  const handleStatusUpdate = (claimId, newStatus) => {
    setClaims(
      claims.map((claim) =>
        claim.id === claimId ? { ...claim, status: newStatus } : claim
      )
    );
  };

  const handleViewDetails = (claim) => {
    setSelectedClaim(claim);
    setResolution('');
    setOpenModal(true);
  };

  const handleResolveClaim = () => {
    if (selectedClaim) {
      handleStatusUpdate(selectedClaim.id, 'resolved');
      setOpenModal(false);
    }
  };

  const filteredClaims = claims.filter((claim) => {
    const matchesSearch =
      claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || claim.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Box>
      <Typography level="h1" sx={{ mb: 3 }}>
        Warranty Claims Management
      </Typography>

      <Card>
        <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Input
            placeholder="Search warranty claims..."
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
            <Option value="resolved">Resolved</Option>
          </Select>
        </Box>
        <Sheet sx={{ overflow: 'auto' }}>
          <Table sx={{ '& tr > *': { textAlign: 'left' } }}>
            <thead>
              <tr>
                <th>Claim ID</th>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Issue</th>
                <th>Warranty Type</th>
                <th>Status</th>
                <th>Submitted Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClaims.map((claim) => (
                <tr key={claim.id}>
                  <td>{claim.id}</td>
                  <td>{claim.orderId}</td>
                  <td>{claim.customer}</td>
                  <td>{claim.product}</td>
                  <td>{claim.issue}</td>
                  <td>{claim.warrantyType}</td>
                  <td>
                    <Chip color={statusColors[claim.status]} variant="soft">
                      {claim.status}
                    </Chip>
                  </td>
                  <td>{claim.submittedDate}</td>
                  <td>
                    <IconButton
                      variant="soft"
                      color="primary"
                      size="sm"
                      onClick={() => handleViewDetails(claim)}
                    >
                      <Visibility />
                    </IconButton>
                    <Select
                      value={claim.status}
                      onChange={(e, value) => handleStatusUpdate(claim.id, value)}
                      size="sm"
                      sx={{ minWidth: 120, ml: 1 }}
                    >
                      <Option value="pending">Pending</Option>
                      <Option value="approved">Approved</Option>
                      <Option value="rejected">Rejected</Option>
                      <Option value="resolved">Resolved</Option>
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
            Warranty Claim Details
          </Typography>
          {selectedClaim && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Claim ID
                </Typography>
                <Typography level="body-md">{selectedClaim.id}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Order ID
                </Typography>
                <Typography level="body-md">{selectedClaim.orderId}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Customer
                </Typography>
                <Typography level="body-md">{selectedClaim.customer}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Product
                </Typography>
                <Typography level="body-md">{selectedClaim.product}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Issue Description
                </Typography>
                <Typography level="body-md">{selectedClaim.issue}</Typography>
              </Box>
              <Box>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  Warranty Type
                </Typography>
                <Typography level="body-md">{selectedClaim.warrantyType}</Typography>
              </Box>
              <FormControl>
                <FormLabel>Resolution Notes</FormLabel>
                <Textarea
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  minRows={3}
                  placeholder="Add resolution notes..."
                />
              </FormControl>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                <Button variant="outlined" onClick={() => setOpenModal(false)}>
                  Close
                </Button>
                {selectedClaim.status === 'approved' && (
                  <Button variant="solid" onClick={handleResolveClaim}>
                    Mark as Resolved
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

export default Warranty;

