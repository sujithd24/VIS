import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  Typography,
  Button,
  Input,
  IconButton,
  Divider,
} from '@mui/joy';
import { Delete, ShoppingCart, ArrowForward } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../store/CartSlice';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center', maxWidth: 600, mx: 'auto' }}>
        <ShoppingCart sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
        <Typography level="h2" sx={{ mb: 2 }}>
          Your cart is empty
        </Typography>
        <Typography level="body-md" sx={{ mb: 3, color: 'text.secondary' }}>
          Start shopping to add items to your cart
        </Typography>
        <Button onClick={() => navigate('/products')}>Browse Products</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
      <Typography level="h1" sx={{ mb: 3 }}>
        Shopping Cart
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
          gap: 3,
        }}
      >
        <Box>
          {items.map((item) => (
            <Card key={item.id} sx={{ p: 2, mb: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  flexDirection: { xs: 'column', sm: 'row' },
                }}
              >
                <Box
                  sx={{
                    width: { xs: '100%', sm: 120 },
                    height: 120,
                    borderRadius: 'md',
                    overflow: 'hidden',
                    bgcolor: 'background.level1',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={item.image || 'https://via.placeholder.com/120x120'}
                    alt={item.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography level="title-md" sx={{ mb: 1 }}>
                    {item.name}
                  </Typography>
                  <Typography level="body-sm" sx={{ mb: 2, color: 'text.secondary' }}>
                    SKU: {item.sku}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 2,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography level="body-sm">Quantity:</Typography>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) =>
                          handleQuantityChange(item.id, parseInt(e.target.value) || 1)
                        }
                        sx={{ width: 80 }}
                        slotProps={{
                          input: {
                            min: 1,
                          },
                        }}
                      />
                    </Box>
                    <Typography level="h4">
                      ${(item.price * item.quantity).toFixed(2)}
                    </Typography>
                    <IconButton
                      color="danger"
                      variant="soft"
                      onClick={() => handleRemove(item.id)}
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            </Card>
          ))}
          <Button
            variant="outlined"
            color="danger"
            onClick={() => dispatch(clearCart())}
            sx={{ mt: 2 }}
          >
            Clear Cart
          </Button>
        </Box>

        <Box>
          <Card sx={{ p: 3, position: 'sticky', top: 20 }}>
            <Typography level="h3" sx={{ mb: 2 }}>
              Order Summary
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography level="body-md">Subtotal:</Typography>
              <Typography level="body-md">${total.toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography level="body-md">Shipping:</Typography>
              <Typography level="body-md">
                {total >= 100 ? 'Free' : '$9.99'}
              </Typography>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography level="title-lg">Total:</Typography>
              <Typography level="title-lg">
                ${(total + (total >= 100 ? 0 : 9.99)).toFixed(2)}
              </Typography>
            </Box>
            <Button
              fullWidth
              size="lg"
              endDecorator={<ArrowForward />}
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </Button>
            <Button
              fullWidth
              variant="outlined"
              sx={{ mt: 2 }}
              onClick={() => navigate('/products')}
            >
              Continue Shopping
            </Button>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default Cart;

