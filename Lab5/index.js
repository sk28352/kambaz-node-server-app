import PathParameters from "./PathParameters.js";
import QueryParameters from "./QueryParameters.js";
import BodyParameters from "./BodyParameters.js";
import WorkingWithArrays from "./WorkingWithArrays.js";
import Assignment from "./WorkingWithObjects.js";

export default function Lab5(app) {
  app.get("/lab5/welcome", (req, res) => {
    res.send("Welcome to Lab 5");
  });

  // import the arithmetic routes
  PathParameters(app);
  QueryParameters(app);
  BodyParameters(app);
  WorkingWithArrays(app); 
  
  Assignment(app);
}
