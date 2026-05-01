import express from "express";
import experience from "../models/experience.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const data = await experience.find();
        res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
                    }
});

router.post("/", async (req, res) => {
    try {
        console.log("BODY:", req.body);

        const newExperience = new experience(req.body);
        const saved = await newExperience.save();

        res.status(201).json({
            message: "Post tillagd",
            id: saved._id
        });
    } catch (err) {
        console.log("Error:", err);
        res.status(400).json({ error: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await experience.findByIdAndDelete(req.params.id);

        res.json({ message: "Post raderad" });
    } catch (err) {
console.log("ERROR:", err);
res.status(500).json({ error: err.message });
    }
});

export default router;