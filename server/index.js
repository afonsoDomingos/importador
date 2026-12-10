import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from 'dns';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { ProductModel, OrderModel, RfqModel, ChatModel } from './models.js';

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

// Orders
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await OrderModel.find().sort({ createdAt: -1 }).lean();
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

// RFQs
app.get('/api/rfqs', async (req, res) => {
  try {
    const rfqs = await RfqModel.find().sort({ createdAt: -1 }).lean();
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
  .then(() => {
    console.log('MongoDB conectado com sucesso ao banco importadoradb!');
    app.listen(PORT, () => {
      console.log(`API Solutions Importadora rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar ao MongoDB:', err.message);
    process.exit(1);
  });
