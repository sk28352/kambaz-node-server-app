import Question from "./model.js";

export const findQuestionsForQuiz = (quizId) =>
  Question.find({ quizId });

export const createQuestion = (question) =>
  Question.create(question);

export const updateQuestion = (questionId, updates) =>
  Question.updateOne({ _id: questionId }, { $set: updates });

export const deleteQuestion = (questionId) =>
  Question.deleteOne({ _id: questionId });
