import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    course: String,     // Course ID (RS101, etc.)
    lessons: Array,     // If you use lessons
  },
  { collection: "modules" }
);

export default moduleSchema;
