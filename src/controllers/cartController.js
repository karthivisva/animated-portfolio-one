import Product from '../models/Product.js';

function ensureCart(req) {
  if (!req.session.cart) {
    req.session.cart = { items: [], totalQty: 0, totalPrice: 0 };
  }
}

export async function viewCart(req, res) {
  ensureCart(req);
  res.render('cart/index', { title: 'Your Cart', cart: req.session.cart });
}

export async function addToCart(req, res) {
  ensureCart(req);
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).render('404', { title: 'Product Not Found' });
  const existing = req.session.cart.items.find((i) => i.productId === String(product._id));
  const quantity = Number(req.body.quantity || 1);
  if (existing) {
    existing.quantity += quantity;
  } else {
    req.session.cart.items.push({
      productId: String(product._id),
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity,
    });
  }
  req.session.cart.totalQty += quantity;
  req.session.cart.totalPrice += product.price * quantity;
  res.redirect('/cart');
}

export async function removeFromCart(req, res) {
  ensureCart(req);
  const { id } = req.params; // productId
  const idx = req.session.cart.items.findIndex((i) => i.productId === id);
  if (idx >= 0) {
    const item = req.session.cart.items[idx];
    req.session.cart.totalQty -= item.quantity;
    req.session.cart.totalPrice -= item.price * item.quantity;
    req.session.cart.items.splice(idx, 1);
  }
  res.redirect('/cart');
}

export async function clearCart(req, res) {
  req.session.cart = { items: [], totalQty: 0, totalPrice: 0 };
  res.redirect('/cart');
}

