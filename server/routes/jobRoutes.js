const { protect, adminOnly } = require("../middleware/authMiddleware");
const express = require("express");
const Job = require("../models/Job");

const router = express.Router();

router.post("/create", protect, adminOnly, async (req, res) => {
    try {
        const job = await Job.create(req.body);

        res.status(201).json({
            message: "Job created successfully",
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.get("/all", async (req, res) => {
    try {
        const jobs = await Job.find();

        res.json(jobs);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;