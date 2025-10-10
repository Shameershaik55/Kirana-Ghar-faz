import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './contexts/CartContext'
import { UserProvider } from './contexts/UserContext'
import { ToastProvider } from './contexts/ToastContext'
import { WishlistProvider } from './contexts/WishlistContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import Brands from './pages/Brands'
import Deals from './pages/Deals'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Login from './pages/Login'
import Register from './pages/Register'
import TopPicks from './pages/TopPicks'
import Trending from './pages/Trending'
import SeasonalDeals from './pages/SeasonalDeals'
import AiAssistant from './pages/AiAssistant'
import Reorder from './pages/Reorder'
import StockAlerts from './pages/StockAlerts'
import RetailerRegister from './pages/RetailerRegister'
import RetailerLogin from './pages/RetailerLogin'
import DistributorLogin from './pages/DistributorLogin'
import ProductDetails from './pages/ProductDetails'

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <WishlistProvider>
          <ToastProvider>
            <Router>
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/brands" element={<Brands />} />
                  <Route path="/deals" element={<Deals />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/top-picks" element={<TopPicks />} />
                  <Route path="/trending" element={<Trending />} />
                  <Route path="/seasonal-deals" element={<SeasonalDeals />} />
                  <Route path="/ai-assistant" element={<AiAssistant />} />
                  {/* Added routes for the new pages */}
                  <Route path="/reorder" element={<Reorder />} />
                  <Route path="/stock-alerts" element={<StockAlerts />} />
                  <Route path="/retailer-register" element={<RetailerRegister />} />
                  <Route path="/retailer-login" element={<RetailerLogin />} />
                  <Route path="/distributor-login" element={<DistributorLogin />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                </Routes>
              </Layout>
            </Router>
          </ToastProvider>
        </WishlistProvider>
      </CartProvider>
    </UserProvider>
  )
}
export default App;