import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import experienceRoutes from "./routes/experienceRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/experience", experienceRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
res.send("Servern funkar");
});

app.listen(process.env.PORT || 5000, () => { //backup när mongo-url inte fungerar
    console.log("Servern funkar på port 5000");
});

