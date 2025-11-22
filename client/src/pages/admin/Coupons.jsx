import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Table,
  Typography,
  Input,
  IconButton,
  Modal,
  ModalDialog,
  ModalClose,
  FormControl,
  FormLabel,
  Select,
  Option,
  Chip,
  Sheet,
  Alert,
} from '@mui/joy';
import { Add, Edit, Delete } from '@mui/icons-material';

const Coupons = () => {
  const [coupons, setCoupons] = useState([
    {
      id: 1,
      code: 'WELCOME10',
      discount: 10,
      type: 'percentage',
      minPurchase: 100,
      maxDiscount: 50,
      validFrom: '2024-01-01',
      validTo: '2024-12-31',
      usageLimit: 1000,
      used: 245,
      status: 'active',
    },
    {
      id: 2,
      code: 'SAVE50',
      discount: 50,
      type: 'fixed',
      minPurchase: 200,
      maxDiscount: null,
      validFrom: '2024-01-01',
      validTo: '2024-06-30',
      usageLimit: 500,
      used: 89,
      status: 'active',
    },
  ]);

  const [openModal, setOpenModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [formData, setFormData] = useState({
    code: '',
    discount: '',
    type: 'percentage',
    minPurchase: '',
    maxDiscount: '',
    validFrom: '',
    validTo: '',
    usageLimit: '',
    status: 'active',
  });
  const [alert, setAlert] = useState(null);

  const handleOpenModal = (coupon = null) => {
    if (coupon) {
      setEditingCoupon(coupon);
      setFormData(coupon);
    } else {
      setEditingCoupon(null);
      setFormData({
        code: '',
        discount: '',
        type: 'percentage',
        minPurchase: '',
        maxDiscount: '',
        validFrom: '',
        validTo: '',
        usageLimit: '',
        status: 'active',
      });
    }
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setEditingCoupon(null);
    setFormData({
      code: '',
      discount: '',
      type: 'percentage',
      minPurchase: '',
      maxDiscount: '',
      validFrom: '',
      validTo: '',
      usageLimit: '',
      status: 'active',
    });
  };

  const handleSave = () => {
    if (editingCoupon) {
      setCoupons(
        coupons.map((c) =>
          c.id === editingCoupon.id
            ? { ...formData, id: editingCoupon.id, used: editingCoupon.used }
            : c
        )
      );
      setAlert({ type: 'success', message: 'Coupon updated successfully!' });
    } else {
      const newCoupon = {
        ...formData,
        id: coupons.length + 1,
        discount: parseFloat(formData.discount),
        minPurchase: parseFloat(formData.minPurchase),
        maxDiscount: formData.maxDiscount ? parseFloat(formData.maxDiscount) : null,
        usageLimit: parseInt(formData.usageLimit),
        used: 0,
      };
      setCoupons([...coupons, newCoupon]);
      setAlert({ type: 'success', message: 'Coupon created successfully!' });
    }
    handleCloseModal();
    setTimeout(() => setAlert(null), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this coupon?')) {
      setCoupons(coupons.filter((c) => c.id !== id));
      setAlert({ type: 'success', message: 'Coupon deleted successfully!' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  return (
    <Box>
      {alert && (
        <Alert color={alert.type} sx={{ mb: 2 }} onClose={() => setAlert(null)}>
          {alert.message}
        </Alert>
      )}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography level="h1">Coupons Management</Typography>
        <Button variant="solid" startDecorator={<Add />} onClick={() => handleOpenModal()}>
          Add Coupon
        </Button>
      </Box>

      <Card>
        <Sheet sx={{ overflow: 'auto' }}>
          <Table sx={{ '& tr > *': { textAlign: 'left' } }}>
            <thead>
              <tr>
                <th>Code</th>
                <th>Discount</th>
                <th>Type</th>
                <th>Min Purchase</th>
                <th>Valid From</th>
                <th>Valid To</th>
                <th>Usage</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((coupon) => (
                <tr key={coupon.id}>
                  <td>
                    <Typography level="body-md" fontWeight="lg">
                      {coupon.code}
                    </Typography>
                  </td>
                  <td>
                    {coupon.type === 'percentage' ? `${coupon.discount}%` : `$${coupon.discount}`}
                  </td>
                  <td>{coupon.type}</td>
                  <td>${coupon.minPurchase}</td>
                  <td>{coupon.validFrom}</td>
                  <td>{coupon.validTo}</td>
                  <td>
                    {coupon.used} / {coupon.usageLimit}
                  </td>
                  <td>
                    <Chip color={coupon.status === 'active' ? 'success' : 'neutral'} variant="soft">
                      {coupon.status}
                    </Chip>
                  </td>
                  <td>
                    <IconButton
                      variant="soft"
                      color="primary"
                      size="sm"
                      onClick={() => handleOpenModal(coupon)}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      variant="soft"
                      color="danger"
                      size="sm"
                      onClick={() => handleDelete(coupon.id)}
                      sx={{ ml: 1 }}
                    >
                      <Delete />
                    </IconButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Sheet>
      </Card>

      <Modal open={openModal} onClose={handleCloseModal}>
        <ModalDialog sx={{ maxWidth: 500 }}>
          <ModalClose />
          <Typography level="h2" sx={{ mb: 2 }}>
            {editingCoupon ? 'Edit Coupon' : 'Add New Coupon'}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl>
              <FormLabel>Coupon Code</FormLabel>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                required
              />
            </FormControl>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl sx={{ flex: 1 }}>
                <FormLabel>Discount Type</FormLabel>
                <Select
                  value={formData.type}
                  onChange={(e, value) => setFormData({ ...formData, type: value })}
                >
                  <Option value="percentage">Percentage</Option>
                  <Option value="fixed">Fixed Amount</Option>
                </Select>
              </FormControl>
              <FormControl sx={{ flex: 1 }}>
                <FormLabel>Discount Value</FormLabel>
                <Input
                  type="number"
                  value={formData.discount}
                  onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                  required
                />
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl sx={{ flex: 1 }}>
                <FormLabel>Min Purchase ($)</FormLabel>
                <Input
                  type="number"
                  value={formData.minPurchase}
                  onChange={(e) => setFormData({ ...formData, minPurchase: e.target.value })}
                  required
                />
              </FormControl>
              <FormControl sx={{ flex: 1 }}>
                <FormLabel>Max Discount ($)</FormLabel>
                <Input
                  type="number"
                  value={formData.maxDiscount}
                  onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
                  placeholder="Optional"
                />
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl sx={{ flex: 1 }}>
                <FormLabel>Valid From</FormLabel>
                <Input
                  type="date"
                  value={formData.validFrom}
                  onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
                  required
                />
              </FormControl>
              <FormControl sx={{ flex: 1 }}>
                <FormLabel>Valid To</FormLabel>
                <Input
                  type="date"
                  value={formData.validTo}
                  onChange={(e) => setFormData({ ...formData, validTo: e.target.value })}
                  required
                />
              </FormControl>
            </Box>
            <FormControl>
              <FormLabel>Usage Limit</FormLabel>
              <Input
                type="number"
                value={formData.usageLimit}
                onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })}
                required
              />
            </FormControl>
            <FormControl>
              <FormLabel>Status</FormLabel>
              <Select
                value={formData.status}
                onChange={(e, value) => setFormData({ ...formData, status: value })}
              >
                <Option value="active">Active</Option>
                <Option value="inactive">Inactive</Option>
              </Select>
            </FormControl>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
              <Button variant="outlined" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button variant="solid" onClick={handleSave}>
                {editingCoupon ? 'Update' : 'Create'}
              </Button>
            </Box>
          </Box>
        </ModalDialog>
      </Modal>
    </Box>
  );
};

export default Coupons;

