import mongoose from "mongoose";
import quizSchema from "./quizSchema.js";

const quizModel = mongoose.model("Quiz", quizSchema);

export default quizModel;
