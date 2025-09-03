import Order from '../models/Order.js';

export async function checkoutView(req, res) {
  if (!req.session.cart || req.session.cart.items.length === 0) {
    return res.redirect('/cart');
  }
  res.render('orders/checkout', { title: 'Checkout' });
}

export async function placeOrder(req, res) {
  const cart = req.session.cart;
  if (!cart || cart.items.length === 0) return res.redirect('/cart');

  const subtotal = cart.totalPrice;
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + tax;

  const items = cart.items.map((i) => ({
    product: i.productId,
    name: i.name,
    price: i.price,
    quantity: i.quantity,
    imageUrl: i.imageUrl,
  }));

  const order = await Order.create({
    user: req.session.user?.id,
    items,
    subtotal,
    tax,
    total,
    status: 'paid',
    shippingAddress: {
      fullName: req.body.fullName || 'Guest',
      addressLine1: req.body.addressLine1 || '',
      addressLine2: req.body.addressLine2 || '',
      city: req.body.city || '',
      state: req.body.state || '',
      postalCode: req.body.postalCode || '',
      country: req.body.country || '',
    },
  });

  req.session.cart = { items: [], totalQty: 0, totalPrice: 0 };
  res.redirect(`/orders/${order._id}`);
}

export async function viewOrder(req, res) {
  const order = await Order.findById(req.params.id).populate('user');
  if (!order) return res.status(404).render('404', { title: 'Order Not Found' });
  res.render('orders/show', { title: `Order ${order._id}`, order });
}

export async function myOrders(req, res) {
  const userId = req.session.user?.id;
  const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
  res.render('orders/index', { title: 'My Orders', orders });
}

