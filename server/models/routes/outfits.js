const express = require('express');
const router = express.Router();
const Outfit = require('../Outfit');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Get all outfits
router.get("/", async (req, res) => {
    try {
        const outfits = await Outfit.find();
        res.json(outfits);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add a new outfit (admin only)
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const outfit = new Outfit(req.body);
        await outfit.save();
        res.status(201).json(outfit);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get a single outfit by ID
router.get("/:id", async (req, res) => {
    try {
        const outfit = await Outfit.findById(req.params.id);
        if (!outfit) {
            return res.status(404).json({ message: "Outfit not found" });
        }
        res.json(outfit);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;