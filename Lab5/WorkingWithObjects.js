let assignment = {
  id: 1,
  title: "NodeJS Assignment",
  description: "Create a Node server",
  due: "2021-09-09",
  completed: false,
};

export default function Assignment(app) {
  app.get("/lab5/assignment", (req, res) => {
    res.json(assignment);
  });

  app.get("/lab5/assignment/title/:title", (req, res) => {
    const { title } = req.params;
    assignment.title = title;
    res.json(assignment);
  });
}
