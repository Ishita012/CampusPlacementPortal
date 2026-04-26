const { protect, studentOnly, adminOnly } = require("../middleware/authMiddleware");
const express = require("express");
const Application = require("../models/Application");

const router = express.Router();
router.post("/apply", protect, studentOnly, async (req, res) => {
    try {
        const { studentId, jobId } = req.body;

        const existingApplication = await Application.findOne({
            studentId,
            jobId
        });

        if (existingApplication) {
            return res.status(400).json({
                message: "Already applied"
            });
        }

        const application = await Application.create({
            studentId,
            jobId
        });

        res.status(201).json({
            message: "Application submitted",
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.get("/all", protect, adminOnly, async (req, res) => {
    try {
        const applications = await Application.find()
            .populate("studentId", "name email")
            .populate("jobId", "companyName role package location");

        res.json(applications);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.put("/status/:id", protect, adminOnly, async (req, res) => {
    try {
        const { status } = req.body;

        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        res.json({
            message: "Application status updated",
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.get("/student/:studentId", async (req, res) => {
    try {
        const applications = await Application.find({
            studentId: req.params.studentId
        }).populate("jobId", "companyName role package location");

        res.json(applications);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;