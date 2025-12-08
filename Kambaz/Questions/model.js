import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    _id: { type: String },
    quizId: { type: String, required: true },
    type: {
      type: String,
      enum: ["multiple-choice", "true-false"],
      required: true,
    },
    title: String,
    question: String,
    points: Number,

    //options are objects, not strings
    options: [
      {
        text: String,
        correct: { type: Boolean, default: false },
      },
    ],

    // true/false
    correctAnswer: Boolean,
  },
  { collection: "questions" }
);

export default mongoose.model("Question", questionSchema);
