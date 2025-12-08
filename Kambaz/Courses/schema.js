import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },        // Course ID (e.g., RS101)
    name: { type: String, required: true },
    number: String,
    startDate: Date,
    endDate: Date,
    department: String,
    credits: Number,
    description: String,
    author: String        // optional (you had authors in a few)
  },
  { collection: "courses" }
);

export default courseSchema;
