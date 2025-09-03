import { Router } from 'express';
import { ensureAuthenticated, ensureAdmin } from '../middleware/auth.js';
import {
  getLogin,
  postLogin,
  getRegister,
  postRegister,
  postLogout,
  validateLogin,
  validateRegister,
} from '../controllers/authController.js';
import {
  listProducts,
  getProduct,
  adminList,
  adminCreate,
  adminNew,
  adminEdit,
  adminUpdate,
  adminDelete,
  validateProduct,
} from '../controllers/productController.js';
import { viewCart, addToCart, removeFromCart, clearCart } from '../controllers/cartController.js';
import { checkoutView, placeOrder, viewOrder, myOrders } from '../controllers/orderController.js';

const router = Router();

// Home
router.get('/', listProducts);

// Auth
router.get('/login', getLogin);
router.post('/login', validateLogin, postLogin);
router.get('/register', getRegister);
router.post('/register', validateRegister, postRegister);
router.post('/logout', postLogout);

// Products
router.get('/products', listProducts);
router.get('/products/:id', getProduct);

// Cart
router.get('/cart', viewCart);
router.post('/cart/:id', addToCart);
router.post('/cart/remove/:id', removeFromCart);
router.post('/cart/clear', clearCart);

// Orders
router.get('/checkout', checkoutView);
router.post('/checkout', placeOrder);
router.get('/orders', ensureAuthenticated, myOrders);
router.get('/orders/:id', ensureAuthenticated, viewOrder);

// Admin
router.get('/admin/products', ensureAdmin, adminList);
router.get('/admin/products/new', ensureAdmin, adminNew);
router.post('/admin/products', ensureAdmin, validateProduct, adminCreate);
router.get('/admin/products/:id/edit', ensureAdmin, adminEdit);
router.post('/admin/products/:id', ensureAdmin, validateProduct, adminUpdate);
router.post('/admin/products/:id/delete', ensureAdmin, adminDelete);

export default router;

