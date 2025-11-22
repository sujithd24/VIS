import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  Typography,
  Input,
  Select,
  Option,
  Button,
  Chip,
  IconButton,
} from '@mui/joy';
import { Search, ShoppingCart } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/CartSlice';

const Products = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const products = [
    {
      id: 1,
      name: 'Premium Memory Foam Mattress',
      category: 'Mattresses',
      price: 899.99,
      stock: 45,
      sku: 'MAT-001',
      description: 'High-quality memory foam mattress with cooling gel layer',
      image: 'https://via.placeholder.com/300x300?text=Mattress',
    },
    {
      id: 2,
      name: 'Orthopedic Pillow',
      category: 'Pillows',
      price: 49.99,
      stock: 120,
      sku: 'PIL-001',
      description: 'Ergonomic orthopedic pillow for better sleep',
      image: 'https://via.placeholder.com/300x300?text=Pillow',
    },
    {
      id: 3,
      name: 'Hybrid Mattress',
      category: 'Mattresses',
      price: 1099.99,
      stock: 30,
      sku: 'MAT-002',
      description: 'Hybrid memory foam and spring mattress',
      image: 'https://via.placeholder.com/300x300?text=Hybrid',
    },
    {
      id: 4,
      name: 'Latex Pillow',
      category: 'Pillows',
      price: 59.99,
      stock: 80,
      sku: 'PIL-002',
      description: 'Natural latex pillow with hypoallergenic properties',
      image: 'https://via.placeholder.com/300x300?text=Latex',
    },
    {
      id: 5,
      name: 'Cooling Gel Mattress',
      category: 'Mattresses',
      price: 799.99,
      stock: 25,
      sku: 'MAT-003',
      description: 'Cooling gel memory foam mattress',
      image: 'https://via.placeholder.com/300x300?text=Cooling',
    },
    {
      id: 6,
      name: 'Memory Foam Pillow',
      category: 'Pillows',
      price: 39.99,
      stock: 150,
      sku: 'PIL-003',
      description: 'Contoured memory foam pillow',
      image: 'https://via.placeholder.com/300x300?text=Memory',
    },
  ];

  const categories = ['all', ...new Set(products.map((p) => p.category))];

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        categoryFilter === 'all' || product.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return a.name.localeCompare(b.name);
    });

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography level="h1" sx={{ mb: 3 }}>
        Our Products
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
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          startDecorator={<Search />}
          sx={{ flex: 1, minWidth: 250 }}
        />
        <Select
          value={categoryFilter}
          onChange={(e, value) => setCategoryFilter(value)}
          sx={{ minWidth: 150 }}
        >
          {categories.map((cat) => (
            <Option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat}
            </Option>
          ))}
        </Select>
        <Select
          value={sortBy}
          onChange={(e, value) => setSortBy(value)}
          sx={{ minWidth: 150 }}
        >
          <Option value="name">Sort by Name</Option>
          <Option value="price-low">Price: Low to High</Option>
          <Option value="price-high">Price: High to Low</Option>
        </Select>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
          gap: 3,
        }}
      >
        {filteredProducts.map((product) => (
          <Card
            key={product.id}
            sx={{
              p: 2,
              cursor: 'pointer',
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 'lg',
              },
            }}
            onClick={() => navigate(`/products/${product.id}`)}
          >
            <Box
              sx={{
                width: '100%',
                height: 200,
                mb: 2,
                borderRadius: 'md',
                overflow: 'hidden',
                bgcolor: 'background.level1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
            <Typography level="title-md" sx={{ mb: 1 }}>
              {product.name}
            </Typography>
            <Typography level="body-sm" sx={{ mb: 2, color: 'text.secondary' }}>
              {product.description}
            </Typography>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
              }}
            >
              <Typography level="h3" sx={{ color: 'primary.500' }}>
                ${product.price.toFixed(2)}
              </Typography>
              <Chip
                color={product.stock > 0 ? 'success' : 'danger'}
                variant="soft"
                size="sm"
              >
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </Chip>
            </Box>
            <Button
              fullWidth
              startDecorator={<ShoppingCart />}
              onClick={(e) => {
                e.stopPropagation();
                if (product.stock > 0) {
                  handleAddToCart(product);
                }
              }}
              disabled={product.stock === 0}
            >
              Add to Cart
            </Button>
          </Card>
        ))}
      </Box>

      {filteredProducts.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography level="body-lg" sx={{ color: 'text.secondary' }}>
            No products found matching your criteria.
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default Products;

