import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    brand: 'VÉLORA',
    provider: 'Quenoxa Global Technologies',
    status: 'operational',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/auth', authRoutes);

if (process.env.MONGO_URI) {
  connectDB(process.env.MONGO_URI).then(() => {
    app.listen(PORT, () => console.log(`VÉLORA API running on port ${PORT}`));
  });
} else {
  app.listen(PORT, () =>
    console.log(`VÉLORA API running in standalone mode on port ${PORT} (set MONGO_URI to connect MongoDB)`)
  );
}
