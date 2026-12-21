import express from 'express';
import mongoose from 'mongoose';
import Order from '../models/Order.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const orderCode = `VLR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  if (mongoose.connection.readyState !== 1) {
    return res.status(201).json({
      simulated: true,
      orderCode,
      status: 'Confirmed',
      payload: req.body,
    });
  }
  const order = await Order.create({ ...req.body, orderCode });
  res.status(201).json({ data: order });
});

router.get('/:orderCode', async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.json({ orderCode: req.params.orderCode, status: 'Dispatched', simulated: true });
  }
  const order = await Order.findOne({ orderCode: req.params.orderCode });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json({ data: order });
});

export default router;
