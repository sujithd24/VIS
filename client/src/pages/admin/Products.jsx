import { useState, useRef } from 'react';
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
  Textarea,
  Sheet,
  Alert,
} from '@mui/joy';
import {
  Add,
  Edit,
  Delete,
  Upload,
  Search,
  Download,
  FileDownload,
} from '@mui/icons-material';
import Papa from 'papaparse';
import { downloadCSVTemplate } from '../../utils/csvTemplate';

const Products = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Premium Memory Foam Mattress',
      category: 'Mattresses',
      price: 899.99,
      stock: 45,
      sku: 'MAT-001',
      description: 'High-quality memory foam mattress',
    },
    {
      id: 2,
      name: 'Orthopedic Pillow',
      category: 'Pillows',
      price: 49.99,
      stock: 120,
      sku: 'PIL-001',
      description: 'Ergonomic orthopedic pillow',
    },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    sku: '',
    description: '',
  });
  const [alert, setAlert] = useState(null);
  const fileInputRef = useRef(null);

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        category: '',
        price: '',
        stock: '',
        sku: '',
        description: '',
      });
    }
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setEditingProduct(null);
    setFormData({
      name: '',
      category: '',
      price: '',
      stock: '',
      sku: '',
      description: '',
    });
  };

  const handleSave = () => {
    if (editingProduct) {
      setProducts(
        products.map((p) => (p.id === editingProduct.id ? { ...formData, id: editingProduct.id } : p))
      );
      setAlert({ type: 'success', message: 'Product updated successfully!' });
    } else {
      const newProduct = {
        ...formData,
        id: products.length + 1,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
      };
      setProducts([...products, newProduct]);
      setAlert({ type: 'success', message: 'Product created successfully!' });
    }
    handleCloseModal();
    setTimeout(() => setAlert(null), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter((p) => p.id !== id));
      setAlert({ type: 'success', message: 'Product deleted successfully!' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  const handleCSVImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const importedProducts = results.data
          .filter((row) => row.name && row.sku)
          .map((row, index) => ({
            id: products.length + index + 1,
            name: row.name,
            category: row.category || 'Uncategorized',
            price: parseFloat(row.price) || 0,
            stock: parseInt(row.stock) || 0,
            sku: row.sku,
            description: row.description || '',
          }));
        setProducts([...products, ...importedProducts]);
        setAlert({ type: 'success', message: `${importedProducts.length} products imported successfully!` });
        setTimeout(() => setAlert(null), 3000);
      },
      error: (error) => {
        setAlert({ type: 'danger', message: 'Error importing CSV: ' + error.message });
        setTimeout(() => setAlert(null), 3000);
      },
    });
  };

  const handleCSVExport = () => {
    const csv = Papa.unparse(products);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      {alert && (
        <Alert color={alert.type} sx={{ mb: 2 }} onClose={() => setAlert(null)}>
          {alert.message}
        </Alert>
      )}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography level="h1">Products Management</Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            startDecorator={<FileDownload />}
            onClick={downloadCSVTemplate}
          >
            Download Template
          </Button>
          <Button
            variant="outlined"
            startDecorator={<Download />}
            onClick={handleCSVExport}
          >
            Export CSV
          </Button>
          <Button
            variant="outlined"
            startDecorator={<Upload />}
            onClick={() => fileInputRef.current?.click()}
          >
            Import CSV
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            style={{ display: 'none' }}
            onChange={handleCSVImport}
          />
          <Button
            variant="solid"
            startDecorator={<Add />}
            onClick={() => handleOpenModal()}
          >
            Add Product
          </Button>
        </Box>
      </Box>

      <Card>
        <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            startDecorator={<Search />}
            sx={{ maxWidth: 400 }}
          />
        </Box>
        <Sheet sx={{ overflow: 'auto' }}>
          <Table sx={{ '& tr > *': { textAlign: 'left' } }}>
            <thead>
              <tr>
                <th>SKU</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.sku}</td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>{product.stock}</td>
                  <td>
                    <IconButton
                      variant="soft"
                      color="primary"
                      size="sm"
                      onClick={() => handleOpenModal(product)}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      variant="soft"
                      color="danger"
                      size="sm"
                      onClick={() => handleDelete(product.id)}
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
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl>
              <FormLabel>Product Name</FormLabel>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </FormControl>
            <FormControl>
              <FormLabel>SKU</FormLabel>
              <Input
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                required
              />
            </FormControl>
            <FormControl>
              <FormLabel>Category</FormLabel>
              <Input
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              />
            </FormControl>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl>
                <FormLabel>Price</FormLabel>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </FormControl>
              <FormControl>
                <FormLabel>Stock</FormLabel>
                <Input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  required
                />
              </FormControl>
            </Box>
            <FormControl>
              <FormLabel>Description</FormLabel>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                minRows={3}
              />
            </FormControl>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
              <Button variant="outlined" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button variant="solid" onClick={handleSave}>
                {editingProduct ? 'Update' : 'Create'}
              </Button>
            </Box>
          </Box>
        </ModalDialog>
      </Modal>
    </Box>
  );
};

export default Products;

