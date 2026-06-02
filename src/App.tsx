import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import CheckoutShipping from './pages/CheckoutShipping'
import CheckoutPayment from './pages/CheckoutPayment'
import CheckoutConfirmation from './pages/CheckoutConfirmation'
import Auth from './pages/Auth'
import AccountOverview from './pages/AccountOverview'
import AccountOrders from './pages/AccountOrders'
import AccountWishlist from './pages/AccountWishlist'
import AccountSettings from './pages/AccountSettings'
import Contact from './pages/Contact'
import Search from './pages/Search'
import Heritage from './pages/Heritage'
import SizeGuide from './pages/SizeGuide'
import Wishlist from './pages/Wishlist'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout/shipping" element={<CheckoutShipping />} />
          <Route path="/checkout/payment" element={<CheckoutPayment />} />
          <Route path="/checkout/confirmation" element={<CheckoutConfirmation />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/account" element={<AccountOverview />} />
          <Route path="/account/orders" element={<AccountOrders />} />
          <Route path="/account/wishlist" element={<AccountWishlist />} />
          <Route path="/account/settings" element={<AccountSettings />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<Search />} />
          <Route path="/heritage" element={<Heritage />} />
          <Route path="/size-guide" element={<SizeGuide />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
