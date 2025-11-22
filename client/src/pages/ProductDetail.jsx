import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  Typography,
  Button,
  Input,
  Chip,
  Divider,
} from '@mui/joy';
import { ShoppingCart, ArrowBack } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/CartSlice';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);

  // Mock product data - in production, fetch from API
  const products = {
    1: {
      id: 1,
      name: 'Premium Memory Foam Mattress',
      category: 'Mattresses',
      price: 899.99,
      stock: 45,
      sku: 'MAT-001',
      description:
        'Experience the ultimate in comfort with our Premium Memory Foam Mattress. This mattress features a cooling gel layer that helps regulate temperature throughout the night, ensuring you stay cool and comfortable.',
      features: [
        'Cooling gel memory foam',
        '10-year warranty',
        '100-night trial',
        'Certified organic materials',
        'Motion isolation technology',
      ],
      image: 'https://via.placeholder.com/600x600?text=Mattress',
    },
    2: {
      id: 2,
      name: 'Orthopedic Pillow',
      category: 'Pillows',
      price: 49.99,
      stock: 120,
      sku: 'PIL-001',
      description:
        'Our Orthopedic Pillow is designed to provide optimal support for your head and neck, promoting proper spinal alignment and reducing pressure points.',
      features: [
        'Ergonomic design',
        'Hypoallergenic',
        'Machine washable',
        '2-year warranty',
        'Multiple firmness options',
      ],
      image: 'https://via.placeholder.com/600x600?text=Pillow',
    },
  };

  const product = products[id];

  if (!product) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography level="h2">Product not found</Typography>
        <Button sx={{ mt: 2 }} onClick={() => navigate('/products')}>
          Back to Products
        </Button>
      </Box>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
      <Button
        variant="outlined"
        startDecorator={<ArrowBack />}
        onClick={() => navigate('/products')}
        sx={{ mb: 3 }}
      >
        Back to Products
      </Button>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 4,
        }}
      >
        <Box>
          <Box
            sx={{
              width: '100%',
              aspectRatio: '1',
              borderRadius: 'md',
              overflow: 'hidden',
              bgcolor: 'background.level1',
              mb: 2,
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </Box>
        </Box>

        <Box>
          <Chip color="primary" variant="soft" sx={{ mb: 2 }}>
            {product.category}
          </Chip>
          <Typography level="h1" sx={{ mb: 2 }}>
            {product.name}
          </Typography>
          <Typography level="h2" sx={{ mb: 3, color: 'primary.500' }}>
            ${product.price.toFixed(2)}
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography level="body-lg" sx={{ mb: 3 }}>
            {product.description}
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Typography level="title-md" sx={{ mb: 2 }}>
              Features:
            </Typography>
            <Box component="ul" sx={{ pl: 2 }}>
              {product.features.map((feature, index) => (
                <Typography
                  key={index}
                  component="li"
                  level="body-md"
                  sx={{ mb: 1 }}
                >
                  {feature}
                </Typography>
              ))}
            </Box>
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography level="body-sm" sx={{ mb: 1, color: 'text.secondary' }}>
              SKU: {product.sku}
            </Typography>
            <Chip
              color={product.stock > 0 ? 'success' : 'danger'}
              variant="soft"
            >
              {product.stock > 0
                ? `${product.stock} in stock`
                : 'Out of stock'}
            </Chip>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
            <Typography level="body-md">Quantity:</Typography>
            <Input
              type="number"
              value={quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 1;
                setQuantity(Math.max(1, Math.min(val, product.stock)));
              }}
              sx={{ width: 100 }}
              slotProps={{
                input: {
                  min: 1,
                  max: product.stock,
                },
              }}
            />
          </Box>

          <Button
            fullWidth
            size="lg"
            startDecorator={<ShoppingCart />}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            sx={{ mb: 2 }}
          >
            Add to Cart
          </Button>

          <Box sx={{ mt: 3, p: 2, bgcolor: 'background.level1', borderRadius: 'md' }}>
            <Typography level="body-sm" sx={{ mb: 1, fontWeight: 'lg' }}>
              Free Shipping
            </Typography>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Free shipping on orders over $100
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductDetail;

