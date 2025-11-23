let todos = [
  { id: 1, title: "Task 1", completed: false, description: "" },
  { id: 2, title: "Task 2", completed: true, description: "" },
  { id: 3, title: "Task 3", completed: false, description: "" },
  { id: 4, title: "Task 4", completed: true, description: "" },
];

export default function WorkingWithArrays(app) {
  // GET all todos (with ?completed=true)
  const getTodos = (req, res) => {
    const { completed } = req.query;

    if (completed !== undefined) {
      const completedBool = completed === "true";
      const filtered = todos.filter(t => t.completed === completedBool);
      res.json(filtered);
      return;
    }
    res.json(todos);
  };

  // GET todo by ID
  const getTodoById = (req, res) => {
    const { id } = req.params;
    const todo = todos.find(t => t.id === parseInt(id));
    res.json(todo);
  };

  // GET create (old version)
  const createNewTodo = (req, res) => {
    const newTodo = {
      id: new Date().getTime(),
      title: "New Task",
      completed: false,
      description: ""
    };
    todos.push(newTodo);
    res.json(todos);
  };

  // POST create (correct JSON-body version)
  const postNewTodo = (req, res) => {
    const newTodo = { ...req.body, id: new Date().getTime() };
    todos.push(newTodo);
    res.json(newTodo);
  };

  // DELETE todo (correct version with 404 handling)
  const deleteTodo = (req, res) => {
    const { id } = req.params;
    const index = todos.findIndex(t => t.id === parseInt(id));

    if (index === -1) {
      res.status(404).json({ message: `Unable to delete Todo with ID ${id}` });
      return;
    }

    todos.splice(index, 1);
    res.sendStatus(200);
  };

  // GET delete (old version for earlier labs)
  const removeTodo = (req, res) => {
    const { id } = req.params;
    todos = todos.filter(t => t.id !== parseInt(id));
    res.json(todos);
  };

  // PUT update any fields (with 404 handling)
  const updateTodo = (req, res) => {
    const { id } = req.params;
    const index = todos.findIndex(t => t.id === parseInt(id));

    if (index === -1) {
      res.status(404).json({ message: `Unable to update Todo with ID ${id}` });
      return;
    }

    todos[index] = { ...todos[index], ...req.body };
    res.sendStatus(200);
  };

  // OLD exercises (title, description, completed)
  const updateTodoTitle = (req, res) => {
    const { id, title } = req.params;
    const todo = todos.find(t => t.id === parseInt(id));
    if (todo) todo.title = title;
    res.json(todos);
  };

  const updateDescription = (req, res) => {
    const { id, description } = req.params;
    const todo = todos.find(t => t.id === parseInt(id));
    if (todo) todo.description = description;
    res.json(todos);
  };

  const updateCompleted = (req, res) => {
    const { id, completed } = req.params;
    const todo = todos.find(t => t.id === parseInt(id));
    if (todo) todo.completed = completed === "true";
    res.json(todos);
  };

  // ROUTES (ORDER MATTERS)
  app.get("/lab5/todos", getTodos);
  app.post("/lab5/todos", postNewTodo);

  app.get("/lab5/todos/create", createNewTodo);

  app.delete("/lab5/todos/:id", deleteTodo);
  app.get("/lab5/todos/:id/delete", removeTodo);

  app.put("/lab5/todos/:id", updateTodo);

  app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
  app.get("/lab5/todos/:id/description/:description", updateDescription);
  app.get("/lab5/todos/:id/completed/:completed", updateCompleted);

  app.get("/lab5/todos/:id", getTodoById);
}
