import MainLayout from "../layouts/MainLayout"
import AdminLayout from "../layouts/AdminLayout"
import ProtectedRoute from "../components/ProtectedRoute"
import { BrowserRouter, Routes , Route, Navigate } from 'react-router-dom'
import Home from "../pages/Home"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Products from "../pages/Products"
import ProductDetail from "../pages/ProductDetail"
import Cart from "../pages/Cart"
import Checkout from "../pages/Checkout"
import Account from "../pages/Account"
import Orders from "../pages/Orders"
import Dashboard from "../pages/admin/Dashboard"
import AdminProducts from "../pages/admin/Products"
import AdminOrders from "../pages/admin/Orders"
import Coupons from "../pages/admin/Coupons"
import Returns from "../pages/admin/Returns"
import Warranty from "../pages/admin/Warranty"
import Content from "../pages/admin/Content"
import Analytics from "../pages/admin/Analytics"

const AllRouters = () => {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/"  element={<MainLayout/>}>
          <Route index element={<Home/>} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="account" element={<Account />} />
          <Route path="orders" element={<Orders />} />
        </Route>
        <Route
          path="/admin"
          element={
            <ProtectedRoute requireAdmin={true}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="coupons" element={<Coupons />} />
          <Route path="returns" element={<Returns />} />
          <Route path="warranty" element={<Warranty />} />
          <Route path="content" element={<Content />} />
          <Route path="analytics" element={<Analytics />} />
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
        </Route>
      </Routes>    
    </BrowserRouter>
)}

export default AllRouters