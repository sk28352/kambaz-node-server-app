import CoursesDao from "./dao.js";
import EnrollmentsDao from "../Enrollments/dao.js";

export default function CourseRoutes(app) {
  const dao = CoursesDao();
  const enrollmentsDao = EnrollmentsDao();

  // CREATE COURSE + AUTO ENROLL
  app.post("/api/users/current/courses", async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const newCourse = await dao.createCourse(req.body);
    await enrollmentsDao.enrollUserInCourse(currentUser._id, newCourse._id);
    res.json(newCourse);
  });

  // GET ALL COURSES
  app.get("/api/courses", async (req, res) => {
    const courses = await dao.findAllCourses();
    res.json(courses);
  });

  // GET COURSES FOR USER
  app.get("/api/users/:userId/courses", async (req, res) => {
    let { userId } = req.params;

    if (userId === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      userId = currentUser._id;
    }

    const courses = await dao.findCoursesForEnrolledUser(userId);
    res.json(courses);
  });

  // UPDATE COURSE
  app.put("/api/courses/:courseId", async (req, res) => {
    const result = await dao.updateCourse(req.params.courseId, req.body);
    res.json(result);
  });

  // DELETE COURSE
  app.delete("/api/courses/:courseId", async (req, res) => {
    const result = await dao.deleteCourse(req.params.courseId);
    res.json(result);
  });
}
