import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  _id: { type: String, required: true },          // uuid
  type: { type: String, required: true },         // "MCQ", "TF", "FIB"
  title: String,
  points: Number,
  question: String,
  options: [String],                               // for MCQ
  correctAnswers: [String],                        // MCQ, FIB
  correctAnswer: String,                           // TF
}, { _id: false });

const quizSchema = new mongoose.Schema({
  _id: { type: String, required: true },           // uuid
  course: { type: String, required: true },        // RS101 etc.
  
  title: String,
  description: String,
  points: Number,

  availableDate: Date,
  dueDate: Date,
  untilDate: Date,

  published: { type: Boolean, default: false },
  shuffleAnswers: { type: Boolean, default: false },
  timeLimitEnabled: { type: Boolean, default: false },
  timeLimit: Number,

  questions: [questionSchema]
}, { collection: "quizzes" });

export default quizSchema;
