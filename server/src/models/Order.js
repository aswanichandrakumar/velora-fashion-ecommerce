import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    orderCode: { type: String, required: true, unique: true },
    customer: {
      fullName: { type: String, required: true },
      email: { type: String, required: true },
      mobile: { type: String, required: true },
    },
    shippingAddress: {
      houseNo: String,
      street: String,
      city: String,
      state: String,
      pinCode: String,
    },
    paymentMethod: {
      type: String,
      enum: ['UPI', 'Credit/Debit Card', 'Cash on Delivery'],
      required: true,
    },
    items: [
      {
        productId: String,
        sku: String,
        name: String,
        size: String,
        color: String,
        quantity: Number,
        price: Number,
      },
    ],
    subtotal: Number,
    discount: Number,
    couponCode: String,
    deliveryCharge: Number,
    total: Number,
    status: {
      type: String,
      enum: ['Confirmed', 'Atelier QC', 'Dispatched', 'Out for Delivery', 'Delivered'],
      default: 'Confirmed',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
