export function ensureAuthenticated(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.redirect('/login');
}

export function ensureAdmin(req, res, next) {
  if (req.session && req.session.user && req.session.user.isAdmin) return next();
  return res.status(403).render('error', { title: 'Forbidden', status: 403, message: 'Admin access required' });
}

