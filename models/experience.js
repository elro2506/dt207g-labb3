import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema({
    company: { type: String, required: true },
    jobtitle: { type: String, required: true },
    location: { type: String, required: true },
    startdate: { type: String, required: true },
    enddate: { type: String },
});

export default mongoose.model("experience", experienceSchema);