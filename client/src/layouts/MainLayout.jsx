import { Box, Button, ButtonGroup, Typography, IconButton, Badge } from "@mui/joy";
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ShoppingCart, Person, Logout } from "@mui/icons-material";
import { logout } from "../store/AuthSlice";
import logo from "../assets/images/logo.png";

const MainLayout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Box
        className="main-layout"
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 3fr 1fr',
          p: 2,
          height: 50,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 1,
            gap: 1,
            cursor: 'pointer',
          }}
          onClick={() => navigate('/')}
        >
          <img
            src={logo}
            alt="Logo"
            style={{ height: 30, borderRadius: '5px' }}
          />
          <Typography sx={{ color: 'text.primary' }}>VIS</Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            bgcolor: 'primary.shade',
            borderRadius: 50,
          }}
        >
          <ButtonGroup variant="plain" spacing={1} color="primary" size="sm">
            <Button href="/">Home</Button>
            <Button href="/products">Products</Button>
            <Button href="/about">About</Button>
            <Button href="/contact">Contact</Button>
          </ButtonGroup>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingRight: 1,
            gap: 1,
          }}
        >
          <IconButton
            variant="outlined"
            color="primary"
            onClick={() => navigate('/cart')}
          >
            <Badge badgeContent={cartItemCount} color="danger">
              <ShoppingCart />
            </Badge>
          </IconButton>
          {user ? (
            <>
              <Button
                variant="outlined"
                color="primary"
                size="sm"
                startDecorator={<Person />}
                onClick={() => navigate('/account')}
              >
                {user.name || user.email}
              </Button>
              <Button variant="outlined" color="primary" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <Button variant="solid" color="primary" size="sm" href="/login">
              Login
            </Button>
          )}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', width: '100%', height: '100%' }}>
        <Outlet />
      </Box>
    </>
  );
};

export default MainLayout;