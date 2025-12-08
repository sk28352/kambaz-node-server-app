import * as dao from "./dao.js";

export default function QuestionsRoutes(app) {
  app.get("/api/quizzes/:quizId/questions", async (req, res) => {
    const questions = await dao.findQuestionsForQuiz(req.params.quizId);
    res.json(questions);
  });

  app.post("/api/quizzes/:quizId/questions", async (req, res) => {
    const question = {
      ...req.body,
      quizId: req.params.quizId,
    };
    const newQuestion = await dao.createQuestion(question);
    res.json(newQuestion);
  });

  app.put("/api/questions/:questionId", async (req, res) => {
    const status = await dao.updateQuestion(
      req.params.questionId,
      req.body
    );
    res.json(status);
  });

  app.delete("/api/questions/:questionId", async (req, res) => {
    const status = await dao.deleteQuestion(req.params.questionId);
    res.json(status);
  });
}
