import { v4 as uuidv4 } from "uuid";
import quizModel from "./quizModel.js";

export default function QuizzesDao() {

  const createQuiz = async (courseId) => {
    const newQuiz = {
      _id: uuidv4(),
      course: courseId,
      title: "New Quiz",
      description: "",
      points: 0,
      published: false,
      questions: []
    };
    return quizModel.create(newQuiz);
  };

  const findQuizzesForCourse = (courseId) =>
    quizModel.find({ course: courseId }).sort({ availableDate: 1 });

  const findQuizById = (quizId) =>
    quizModel.findById(quizId);

  const updateQuiz = (quizId, updates) =>
    quizModel.updateOne({ _id: quizId }, { $set: updates });

  const deleteQuiz = (quizId) =>
    quizModel.deleteOne({ _id: quizId });

  return {
    createQuiz,
    findQuizzesForCourse,
    findQuizById,
    updateQuiz,
    deleteQuiz,
  };
}
