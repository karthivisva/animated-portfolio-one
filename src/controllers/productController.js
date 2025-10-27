import { body, validationResult } from 'express-validator';
import Product from '../models/Product.js';

export async function listProducts(req, res) {
  const products = await Product.find({ isActive: true }).sort({ createdAt: -1 });
  res.render('products/index', { title: 'Products', products });
}

export async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).render('404', { title: 'Product Not Found' });
  res.render('products/show', { title: product.name, product });
}

export const validateProduct = [
  body('name').trim().notEmpty(),
  body('price').isFloat({ min: 0 }),
  body('category').trim().notEmpty(),
  body('imageUrl').trim().notEmpty(),
];

export async function adminList(req, res) {
  const products = await Product.find().sort({ createdAt: -1 });
  res.render('admin/products', { title: 'Admin Products', products });
}

export async function adminCreate(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).render('admin/new-product', { title: 'New Product', errors: errors.array() });
  }
  const product = await Product.create(req.body);
  res.redirect(`/admin/products/${product._id}`);
}

export async function adminNew(req, res) {
  res.render('admin/new-product', { title: 'New Product' });
}

export async function adminEdit(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).render('404', { title: 'Product Not Found' });
  res.render('admin/edit-product', { title: 'Edit Product', product });
}

export async function adminUpdate(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const product = await Product.findById(req.params.id);
    return res.status(422).render('admin/edit-product', { title: 'Edit Product', product, errors: errors.array() });
  }
  await Product.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
  res.redirect('/admin/products');
}

export async function adminDelete(req, res) {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/admin/products');
}

