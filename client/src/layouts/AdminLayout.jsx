import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  Sheet,
  Typography,
  IconButton,
} from '@mui/joy';
import {
  Dashboard,
  Inventory,
  ShoppingCart,
  LocalOffer,
  AssignmentReturn,
  VerifiedUser,
  Description,
  Analytics,
  Logout,
  Menu,
  Close,
} from '@mui/icons-material';
import { logout } from '../store/AuthSlice';
import logo from '../assets/images/logo.png';

const menuItems = [
  { icon: Dashboard, label: 'Dashboard', path: '/admin/dashboard' },
  { icon: Inventory, label: 'Products', path: '/admin/products' },
  { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
  { icon: LocalOffer, label: 'Coupons', path: '/admin/coupons' },
  { icon: AssignmentReturn, label: 'Returns', path: '/admin/returns' },
  { icon: VerifiedUser, label: 'Warranty Claims', path: '/admin/warranty' },
  { icon: Description, label: 'Content Management', path: '/admin/content' },
  { icon: Analytics, label: 'Analytics', path: '/admin/analytics' },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.body' }}>
      {/* Sidebar */}
      <Sheet
        sx={{
          width: sidebarOpen ? 260 : 0,
          transition: 'width 0.3s',
          overflow: 'hidden',
          borderRight: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.surface',
        }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
          <img src={logo} alt="Logo" style={{ height: 32, borderRadius: '5px' }} />
          <Typography level="title-lg">Admin Panel</Typography>
        </Box>
        <List sx={{ p: 1 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <ListItem key={item.path}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  selected={isActive}
                  sx={{
                    borderRadius: 'md',
                    '&.Mui-selected': {
                      bgcolor: 'primary.softBg',
                      color: 'primary.softColor',
                    },
                  }}
                >
                  <Icon sx={{ mr: 1.5 }} />
                  <ListItemContent>
                    <Typography level="body-md">{item.label}</Typography>
                  </ListItemContent>
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
        <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Button
            variant="soft"
            color="danger"
            fullWidth
            startDecorator={<Logout />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Sheet>

      {/* Main Content */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Sheet
          sx={{
            p: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              variant="outlined"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <Close /> : <Menu />}
            </IconButton>
            <Typography level="title-lg">
              {menuItems.find((item) => item.path === location.pathname)?.label || 'Admin'}
            </Typography>
          </Box>
          <Typography level="body-md">Welcome, {user?.name || user?.email}</Typography>
        </Sheet>

        {/* Page Content */}
        <Box sx={{ flex: 1, p: 3, overflow: 'auto' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AdminLayout;

