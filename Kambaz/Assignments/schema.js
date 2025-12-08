import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    title: { type: String, required: true },
    course: { type: String, required: true },   // courseId (e.g., RS101)
    description: String,
    points: Number,
    dueDate: Date,
    availableDate: Date,
    untilDate: Date
  },
  { collection: "assignments" }
);

export default assignmentSchema;
