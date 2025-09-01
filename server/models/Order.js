const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
    user: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    outfit: {type: mongoose.Schema.Types.ObjectId, ref: 'Outfit', required: true},
    rentalPeriod: {type: Number, required: true},
    totalPrice: {type: Number, required: true},
    paymentStatus: {type: String, enum: ['pending', 'paid', 'failed'], default: 'pending'},
    createdAt: {type: Date, default: Date.now},
});

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
