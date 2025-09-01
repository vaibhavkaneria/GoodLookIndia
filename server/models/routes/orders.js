const express = require('express');
const router = express.Router();
const Order = require('../Order');
const authMiddleware = require('../middleware/authMiddleware');

// Place a new order (authenticated)
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { outfit, rentalPeriod, totalPrice } = req.body;
        const order = new Order({
            user: req.user.userId,
            outfit,
            rentalPeriod,
            totalPrice,
            paymentStatus: 'pending'
        });
        await order.save();
        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get current user's orders
router.get('/my', authMiddleware, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.userId }).populate('outfit');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;