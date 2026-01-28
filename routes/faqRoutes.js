const express = require("express");
const router = express.Router();
const Faq = require("../models/faq");

// Add FAQ
router.post("/", async (req, res) => {
    try {
        const faq = new Faq(req.body);
        await faq.save();
        res.json({ message: "FAQ added successfully" });
    } catch (err) {
        res.status(500).json(err);
    }
});

// Get all FAQs
router.get("/", async (req, res) => {
    const faqs = await Faq.find().sort({ createdAt: -1 });
    res.json(faqs);
});

module.exports = router;
