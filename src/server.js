import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import morgan from 'morgan';
import helmet from 'helmet';
import compression from 'compression';
import cors from 'cors';
import csrf from 'csurf';
import cookieParser from 'cookie-parser';
import methodOverride from 'method-override';

import { connectToDatabase, getMongoUri } from './config/db.js';
import ejsMate from 'ejs-mate';
import router from './routes/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Connect to MongoDB
await connectToDatabase();

// Security and middleware
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride('_method'));

// Static files
app.use(express.static(path.join(__dirname, '..', 'public')));

// View engine
app.engine('ejs', ejsMate);
app.set('views', path.join(__dirname, '..', 'views'));
app.set('view engine', 'ejs');

// Sessions
const sessionSecret = process.env.SESSION_SECRET || 'dev_secret_change_me';
const mongoUrl = getMongoUri() || process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce_dev';

app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7,
      secure: false,
      sameSite: 'lax',
    },
    store: MongoStore.create({ mongoUrl, collectionName: 'sessions' }),
  })
);

// CSRF after session
app.use(csrf());

// Expose helpers to views
app.use((req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  res.locals.currentUser = req.session.user || null;
  res.locals.cart = req.session.cart || { items: [], totalQty: 0, totalPrice: 0 };
  next();
});

// Routes
app.use('/', router);

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  const status = err.status || 500;
  res.status(status);
  try {
    res.render('error', { title: 'Error', status, message: err.message || 'Internal Server Error' });
  } catch {
    res.type('text').send(`Error ${status}: ${err.message || 'Internal Server Error'}`);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${PORT}`);
});

