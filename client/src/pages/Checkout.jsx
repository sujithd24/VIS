import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  Typography,
  Button,
  Input,
  FormControl,
  FormLabel,
  Divider,
  Radio,
  RadioGroup,
} from '@mui/joy';
import { ArrowBack } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../store/CartSlice';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would process the order
    alert('Order placed successfully!');
    dispatch(clearCart());
    navigate('/orders');
  };

  if (items.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography level="h2" sx={{ mb: 2 }}>
          Your cart is empty
        </Typography>
        <Button onClick={() => navigate('/products')}>Browse Products</Button>
      </Box>
    );
  }

  const shipping = total >= 100 ? 0 : 9.99;
  const finalTotal = total + shipping;

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
      <Button
        variant="outlined"
        startDecorator={<ArrowBack />}
        onClick={() => navigate('/cart')}
        sx={{ mb: 3 }}
      >
        Back to Cart
      </Button>

      <Typography level="h1" sx={{ mb: 3 }}>
        Checkout
      </Typography>

      <form onSubmit={handleSubmit}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
            gap: 3,
          }}
        >
          <Box>
            <Card sx={{ p: 3, mb: 3 }}>
              <Typography level="h3" sx={{ mb: 2 }}>
                Shipping Information
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <FormControl>
                  <FormLabel>First Name</FormLabel>
                  <Input
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    required
                  />
                </FormControl>
                <FormControl>
                  <FormLabel>Last Name</FormLabel>
                  <Input
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    required
                  />
                </FormControl>
              </Box>
              <FormControl sx={{ mb: 2 }}>
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                />
              </FormControl>
              <FormControl sx={{ mb: 2 }}>
                <FormLabel>Phone</FormLabel>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                />
              </FormControl>
              <FormControl sx={{ mb: 2 }}>
                <FormLabel>Address</FormLabel>
                <Input
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  required
                />
              </FormControl>
              <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <FormControl sx={{ flex: 1 }}>
                  <FormLabel>City</FormLabel>
                  <Input
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    required
                  />
                </FormControl>
                <FormControl sx={{ flex: 1 }}>
                  <FormLabel>State</FormLabel>
                  <Input
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    required
                  />
                </FormControl>
                <FormControl sx={{ width: 120 }}>
                  <FormLabel>Zip Code</FormLabel>
                  <Input
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    required
                  />
                </FormControl>
              </Box>
            </Card>

            <Card sx={{ p: 3 }}>
              <Typography level="h3" sx={{ mb: 2 }}>
                Payment Method
              </Typography>
              <FormControl sx={{ mb: 3 }}>
                <RadioGroup
                  value={formData.paymentMethod}
                  onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                >
                  <Radio value="card" label="Credit/Debit Card" />
                  <Radio value="paypal" label="PayPal" />
                  <Radio value="cod" label="Cash on Delivery" />
                </RadioGroup>
              </FormControl>

              {formData.paymentMethod === 'card' && (
                <>
                  <FormControl sx={{ mb: 2 }}>
                    <FormLabel>Card Number</FormLabel>
                    <Input
                      value={formData.cardNumber}
                      onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      required
                    />
                  </FormControl>
                  <FormControl sx={{ mb: 2 }}>
                    <FormLabel>Cardholder Name</FormLabel>
                    <Input
                      value={formData.cardName}
                      onChange={(e) => handleInputChange('cardName', e.target.value)}
                      required
                    />
                  </FormControl>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <FormControl sx={{ flex: 1 }}>
                      <FormLabel>Expiry Date</FormLabel>
                      <Input
                        value={formData.expiryDate}
                        onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                        placeholder="MM/YY"
                        required
                      />
                    </FormControl>
                    <FormControl sx={{ width: 120 }}>
                      <FormLabel>CVV</FormLabel>
                      <Input
                        type="password"
                        value={formData.cvv}
                        onChange={(e) => handleInputChange('cvv', e.target.value)}
                        required
                      />
                    </FormControl>
                  </Box>
                </>
              )}
            </Card>
          </Box>

          <Box>
            <Card sx={{ p: 3, position: 'sticky', top: 20 }}>
              <Typography level="h3" sx={{ mb: 2 }}>
                Order Summary
              </Typography>
              <Divider sx={{ my: 2 }} />
              {items.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 1,
                  }}
                >
                  <Typography level="body-sm">
                    {item.name} x{item.quantity}
                  </Typography>
                  <Typography level="body-sm">
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              ))}
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography level="body-md">Subtotal:</Typography>
                <Typography level="body-md">${total.toFixed(2)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography level="body-md">Shipping:</Typography>
                <Typography level="body-md">
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography level="title-lg">Total:</Typography>
                <Typography level="title-lg">${finalTotal.toFixed(2)}</Typography>
              </Box>
              <Button type="submit" fullWidth size="lg">
                Place Order
              </Button>
            </Card>
          </Box>
        </Box>
      </form>
    </Box>
  );
};

export default Checkout;

