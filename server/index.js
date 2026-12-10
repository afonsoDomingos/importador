import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from 'dns';
import crypto from 'crypto';
import multer from 'multer';
import Stripe from 'stripe';
import { v2 as cloudinary } from 'cloudinary';
import { ProductModel, OrderModel, RfqModel, ChatModel, UserModel } from './models.js';

dns.setServers(['8.8.8.8', '1.1.1.1']);
dotenv.config();

const app = express();
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:4173',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer({ storage: multer.memoryStorage() });
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, key] = stored.split(':');
  const hash = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  return crypto.timingSafeEqual(hash, keyBuf);
}

async function seedDefaultAdmin() {
  const adminEmail = 'admin@importadora.com';
  const existing = await UserModel.findOne({ email: adminEmail });
  if (!existing) {
    await UserModel.create({
      name: 'Administrador Solutions',
      email: adminEmail,
      passwordHash: hashPassword('@Admin123@'),
      role: 'admin',
    });
    console.log('Conta Admin criada no MongoDB: admin@importadora.com');
  }
}

// Auth Routes
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email: String(email).toLowerCase().trim() });
    if (!user || !verifyPassword(String(password), user.passwordHash)) {
      return res.status(401).json({ error: 'Email ou senha inválidos' });
    }
    res.json({
      user: { name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalized = String(email).toLowerCase().trim();
    const exists = await UserModel.findOne({ email: normalized });
    if (exists) {
      return res.status(400).json({ error: 'Este email já está registado' });
    }
    const user = await UserModel.create({
      name: name || 'Importador MZ',
      email: normalized,
      passwordHash: hashPassword(String(password)),
      role: 'buyer',
    });
    res.status(201).json({
      user: { name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Root & Health Check
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Solutions Importadora & Logistics Services API' });
});

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    dbName: mongoose.connection.name,
    cloudinaryCloud: process.env.CLOUDINARY_CLOUD_NAME,
  });
});

// Upload image to Cloudinary
app.post('/api/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhuma imagem enviada' });
    }
    const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    const result = await cloudinary.uploader.upload(base64, {
      folder: 'solutions-importadora',
      resource_type: 'image',
    });
    res.json({ url: result.secure_url, publicId: result.public_id });
  } catch (err) {
    console.error('Cloudinary upload error:', err);
    res.status(500).json({ error: 'Falha ao carregar imagem no Cloudinary' });
  }
});

// Products CRUD
app.get('/api/products', async (req, res) => {
  try {
    const products = await ProductModel.find().sort({ createdAt: -1 }).lean();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = await ProductModel.create({
      ...req.body,
      id: req.body.id || `prod-${Date.now()}`,
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const updated = await ProductModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: req.body },
      { new: true }
    ).lean();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/products/seed', async (req, res) => {
  try {
    const count = await ProductModel.countDocuments();
    if (count === 0 && Array.isArray(req.body.products)) {
      await ProductModel.insertMany(req.body.products);
    }
    const products = await ProductModel.find().sort({ createdAt: -1 }).lean();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    await ProductModel.findOneAndDelete({ id: req.params.id });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Orders
app.get('/api/orders', async (req, res) => {
  try {
    const filter = req.query.email
      ? { userEmail: String(req.query.email).toLowerCase().trim() }
      : {};
    const orders = await OrderModel.find(filter).sort({ createdAt: -1 }).lean();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const order = await OrderModel.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.patch('/api/orders/:id', async (req, res) => {
  try {
    const updated = await OrderModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: req.body },
      { new: true }
    ).lean();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/orders/:id', async (req, res) => {
  try {
    await OrderModel.findOneAndDelete({ id: req.params.id });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Stripe Checkout Session
app.post('/api/payments/stripe/create-checkout-session', async (req, res) => {
  try {
    if (!stripe) {
      return res.status(400).json({
        error: 'STRIPE_SECRET_KEY não configurada no servidor (Render / .env).',
      });
    }
    const { items, freightMzn, userEmail, port, eta, originUrl } = req.body;
    const orderId = `SOL-MZ-${Math.floor(10000 + Math.random() * 89999)}`;
    const MZN_PER_USD = 63.9;

    const lineItems = (items || []).map((item) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: String(item.title).slice(0, 120),
          images: item.image ? [item.image] : [],
        },
        unit_amount: Math.max(50, Math.round((Number(item.unitPriceMzn) / MZN_PER_USD) * 100)),
      },
      quantity: Number(item.qty) || 1,
    }));

    if (Number(freightMzn) > 0) {
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: `Frete & Consolidação (${port || 'Porto de Maputo'})`,
          },
          unit_amount: Math.max(50, Math.round((Number(freightMzn) / MZN_PER_USD) * 100)),
        },
        quantity: 1,
      });
    }

    const baseRedirect = originUrl || process.env.FRONTEND_URL || 'http://localhost:5173';
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: userEmail || undefined,
      line_items: lineItems,
      success_url: `${baseRedirect}/?stripe_status=success&order_id=${orderId}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseRedirect}/?stripe_status=cancelled`,
      metadata: { orderId },
    });

    const totalMzn =
      (items || []).reduce((acc, i) => acc + Number(i.unitPriceMzn) * Number(i.qty), 0) +
      Number(freightMzn || 0);

    await OrderModel.create({
      id: orderId,
      userEmail: userEmail || '',
      date: new Date().toLocaleDateString('pt-MZ'),
      items: (items || []).map((i) => ({
        title: i.title,
        qty: i.qty,
        priceMzn: i.unitPriceMzn,
        image: i.image,
      })),
      totalMzn,
      status: 'Aguardando Pagamento',
      paymentMethod: 'Cartão Visa / Mastercard (Stripe)',
      paymentStatus: 'Aguardando Confirmação',
      stripeSessionId: session.id,
      trackingCode: `SOL-${Math.floor(100000 + Math.random() * 899999)}`,
      port: port || 'Porto de Maputo',
      eta: eta || '28-35 dias',
    });

    res.json({ url: session.url, orderId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/payments/stripe/confirm', async (req, res) => {
  try {
    const { orderId, sessionId } = req.body;
    if (stripe && sessionId) {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.payment_status === 'paid') {
        const updated = await OrderModel.findOneAndUpdate(
          { id: orderId },
          {
            $set: {
              paymentStatus: 'Pago (Stripe)',
              status: 'Em Trânsito Marítimo',
            },
          },
          { new: true }
        ).lean();
        return res.json({ paid: true, order: updated });
      }
    }
    res.json({ paid: false });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// RFQs
app.get('/api/rfqs', async (req, res) => {
  try {
    const filter = req.query.email
      ? { userEmail: String(req.query.email).toLowerCase().trim() }
      : {};
    const rfqs = await RfqModel.find(filter).sort({ createdAt: -1 }).lean();
    res.json(
      rfqs.map((r) => ({
        ...r,
        createdAt: r.createdAtLabel || 'Recente',
      }))
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/rfqs', async (req, res) => {
  try {
    const rfq = await RfqModel.create({
      ...req.body,
      createdAtLabel: req.body.createdAt || 'Agora mesmo',
    });
    res.status(201).json(rfq);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.patch('/api/rfqs/:id', async (req, res) => {
  try {
    const updated = await RfqModel.findOneAndUpdate(
      { id: req.params.id },
      { $set: req.body },
      { new: true }
    ).lean();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/rfqs/:id', async (req, res) => {
  try {
    await RfqModel.findOneAndDelete({ id: req.params.id });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Users CRUD (Admin)
app.get('/api/users', async (req, res) => {
  try {
    const users = await UserModel.find({}, { passwordHash: 0 }).sort({ createdAt: -1 }).lean();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/users/:id', async (req, res) => {
  try {
    const updated = await UserModel.findByIdAndUpdate(
      req.params.id,
      { $set: { role: req.body.role, name: req.body.name } },
      { new: true, projection: { passwordHash: 0 } }
    ).lean();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    await UserModel.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Chats
app.get('/api/chats', async (req, res) => {
  try {
    const chats = await ChatModel.find().sort({ updatedAt: -1 }).lean();
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/chats/:id/messages', async (req, res) => {
  try {
    const { sender, text, time } = req.body;
    const chat = await ChatModel.findOneAndUpdate(
      { id: req.params.id },
      {
        $push: {
          messages: { id: `m-${Date.now()}`, sender, text, time: time || 'Agora' },
        },
        $set: { unread: 0 },
      },
      { new: true, upsert: true }
    );
    res.json(chat);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('MongoDB conectado com sucesso ao banco importadoradb!');
    await seedDefaultAdmin();
    app.listen(PORT, () => {
      console.log(`API Solutions Importadora rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar ao MongoDB:', err.message);
    process.exit(1);
  });
