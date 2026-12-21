import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    mobile: String,
    passwordHash: { type: String, required: true },
    tier: { type: String, enum: ['Atelier Member', 'Privé Circle'], default: 'Atelier Member' },
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    addresses: [
      {
        label: String,
        houseNo: String,
        street: String,
        city: String,
        state: String,
        pinCode: String,
        isDefault: Boolean,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
